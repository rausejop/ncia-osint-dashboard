#!/usr/bin/env python3
"""Assemble the bilingual data layer for the NCIA OSINT dashboard.

Reads two canonical sources under ``data/``:

* ``_opportunities.json`` -- the 37 procurement opportunities (EN/ES).
* ``_static.json``        -- OSINT, Cooperation Portal, NISP, NAF and config.

and emits:

* ``ncia-data.js``   -- ``window.NCIA_DATA = {...}`` consumed by the SPA
                         (works under the ``file://`` scheme, no fetch needed).
* ``ncia-data.json`` -- the same payload as plain JSON.
* ``*.jsonld``       -- one JSON-LD document per dataset, with EN/ES language
                         maps, for interoperability with Linked-Data consumers.

Target runtime: Python 3.14 (kept compatible with Python 3.12). Standard
library only; no executable is ever launched.
"""

from __future__ import annotations

import json
from pathlib import Path
from typing import Any

DATA_DIR = Path(__file__).resolve().parent.parent / "data"
GENERATED = "2026-06-24"
SOURCE = "https://www.ncia.nato.int/business/procurement/current-opportunities"

LD_CONTEXT: dict[str, Any] = {
    "@vocab": "https://schema.org/",
    "ncia": "https://www.ncia.nato.int/ns#",
    "name": {"@container": "@language"},
    "title": {"@container": "@language"},
    "description": {"@container": "@language"},
    "label": {"@container": "@language"},
    "note": {"@container": "@language"},
}


def load(name: str) -> Any:
    with (DATA_DIR / name).open("r", encoding="utf-8") as handle:
        return json.load(handle)


def load_optional(name: str, default: Any) -> Any:
    path = DATA_DIR / name
    if not path.exists():
        return default
    with path.open("r", encoding="utf-8") as handle:
        return json.load(handle)


def dump_json(name: str, payload: Any) -> None:
    with (DATA_DIR / name).open("w", encoding="utf-8") as handle:
        json.dump(payload, handle, ensure_ascii=False, indent=2)


def build_payload() -> dict[str, Any]:
    opportunities = load("_opportunities.json")
    static = load("_static.json")
    capdev = load("_capdev.json")
    members = load("_members.json")
    acronyms = load_optional("_acronyms.json", {"note": {"en": "", "es": ""}, "primarySources": [], "items": []})
    return {
        "generated": GENERATED,
        "source": SOURCE,
        "opportunities": opportunities,
        "osint": static["osint"],
        "cooperationPortal": static["cooperationPortal"],
        "nisp": static["nisp"],
        "naf": static["naf"],
        "natoBodies": static["natoBodies"],
        "officialTexts": static["officialTexts"],
        "cisAssessment": static["cisAssessment"],
        "natoStructure": static["natoStructure"],
        "natoPurpose": static["natoPurpose"],
        "news": static["news"],
        "forceModel": static["forceModel"],
        "militaryCommand": static["militaryCommand"],
        "capabilityDevelopment": capdev,
        "members": members,
        "acronyms": acronyms,
        "config": static["config"],
    }


def jsonld_graph(graph: list[dict[str, Any]], dataset_id: str) -> dict[str, Any]:
    return {
        "@context": LD_CONTEXT,
        "@id": f"ncia:{dataset_id}",
        "@type": "Dataset",
        "ncia:generated": GENERATED,
        "@graph": graph,
    }


def opportunity_node(item: dict[str, Any]) -> dict[str, Any]:
    return {
        "@id": f"ncia:opportunity/{item['id']}",
        "@type": "ncia:ProcurementOpportunity",
        "identifier": item["reference"],
        "title": item["title"],
        "description": item["description"],
        "ncia:method": item["method"],
        "ncia:estimatedValue": item.get("value") or None,
        "ncia:estimatedValueEUR": item.get("valueNum"),
        "ncia:opportunityRelease": item.get("oppRelease") or None,
        "ncia:plannedSolicitationRelease": item.get("solRelease") or None,
        "ncia:plannedClosingDate": item.get("closing") or None,
        "ncia:plannedContractAward": item.get("award") or None,
        "ncia:category": item.get("category"),
        "url": item.get("pdfUrl"),
        "ncia:localPdf": item.get("pdfLocal"),
    }


def write_jsonld(payload: dict[str, Any]) -> None:
    dump_json(
        "opportunities.jsonld",
        jsonld_graph([opportunity_node(o) for o in payload["opportunities"]], "opportunities"),
    )

    osint_nodes = [
        {
            "@id": f"ncia:osint/{i}",
            "@type": "ncia:DiscoveredDocument",
            "title": it["title"],
            "ncia:category": it.get("category"),
            "url": it["url"],
            "ncia:status": it.get("status"),
        }
        for i, it in enumerate(payload["osint"]["items"])
    ]
    dump_json("osint.jsonld", jsonld_graph(osint_nodes, "osint"))

    coop_nodes = [
        {
            "@id": f"ncia:cooperation/{i}",
            "@type": "DigitalDocument",
            "name": it["name"],
            "version": it.get("version"),
            "dateModified": it.get("modified"),
            "editor": it.get("modifiedBy"),
            "url": it.get("url"),
        }
        for i, it in enumerate(payload["cooperationPortal"]["items"])
    ]
    dump_json("cooperation-portal.jsonld", jsonld_graph(coop_nodes, "cooperation-portal"))

    nisp_nodes: list[dict[str, Any]] = []
    for area in payload["nisp"]["serviceAreas"]:
        for std in area["standards"]:
            nisp_nodes.append(
                {
                    "@id": f"ncia:nisp/{area['id']}/{std['ref']}".replace(" ", "_"),
                    "@type": "ncia:InteroperabilityStandard",
                    "ncia:serviceArea": area["name"],
                    "identifier": std["ref"],
                    "title": std["title"],
                    "ncia:obligation": std["obligation"],
                }
            )
    dump_json("nisp.jsonld", jsonld_graph(nisp_nodes, "nisp"))

    naf = payload["naf"]
    naf_nodes = [
        {
            "@id": f"ncia:naf/component/{c['key']}",
            "@type": "ncia:ArchitectureComponent",
            "name": c["name"],
            "description": c["desc"],
        }
        for c in naf["components"]
    ]
    dump_json("naf.jsonld", jsonld_graph(naf_nodes, "naf"))

    body_nodes = [
        {
            "@id": f"ncia:nato-body/{i}",
            "@type": "GovernmentOrganization",
            "name": b["name"],
            "alternateName": b.get("acronym"),
            "address": {
                "@type": "PostalAddress",
                "addressLocality": b.get("city"),
                "addressCountry": b.get("country"),
            },
            "ncia:isNCIA": b.get("ncia", False),
            "ncia:geo": {"latitude": b.get("lat"), "longitude": b.get("lon")},
        }
        for i, b in enumerate(payload["natoBodies"]["items"])
    ]
    dump_json("nato-bodies.jsonld", jsonld_graph(body_nodes, "nato-bodies"))

    text_nodes = [
        {
            "@id": f"ncia:official-text/{i}",
            "@type": "Legislation",
            "title": it["title"],
            "ncia:category": it.get("category"),
            "datePublished": it.get("date"),
            "url": it.get("url"),
        }
        for i, it in enumerate(payload["officialTexts"]["items"])
    ]
    dump_json("official-texts.jsonld", jsonld_graph(text_nodes, "official-texts"))

    cfg_nodes = [
        {
            "@id": f"ncia:config/{link['id']}",
            "@type": "ncia:ConfiguredLink",
            "label": link["label"],
            "url": link["url"],
            "note": link.get("note", {}),
        }
        for link in payload["config"]["links"]
    ]
    dump_json("config.jsonld", jsonld_graph(cfg_nodes, "config"))


def write_bundle(payload: dict[str, Any]) -> None:
    dump_json("ncia-data.json", payload)
    js = (
        "/* Auto-generated by scripts/build_jsonld.py - do not edit by hand. */\n"
        "window.NCIA_DATA = "
        + json.dumps(payload, ensure_ascii=False, indent=2)
        + ";\n"
    )
    with (DATA_DIR / "ncia-data.js").open("w", encoding="utf-8") as handle:
        handle.write(js)


def main() -> int:
    payload = build_payload()
    write_bundle(payload)
    write_jsonld(payload)
    print(
        "Built ncia-data.js / ncia-data.json and 6 JSON-LD documents "
        f"({len(payload['opportunities'])} opportunities, "
        f"{len(payload['osint']['items'])} OSINT links)."
    )
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
