#!/usr/bin/env python3
"""Download NCIA / NATO source PDFs referenced by the dashboard.

The NCIA *application* paths (``/business/...`` and ``/systems/file_download.ashx``)
sit behind an anti-bot layer that rejects plain HTTP clients, so the procurement
PDFs are captured separately in a browser context (see ``decode_pdf_dump.py``).
This script handles the openly reachable documents: the public
``resources/site1`` files, the Costed Customer Services Catalogue and the NATO
Architecture Framework. Standard library only (``urllib``); it never launches an
executable.

Target runtime: Python 3.14 (compatible with Python 3.12).
"""

from __future__ import annotations

import json
import urllib.error
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DATA = ROOT / "data"
UA = (
    "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 "
    "(KHTML, like Gecko) Chrome/149.0.0.0 Safari/537.36"
)

# (url, destination relative to project root)
TARGETS: list[tuple[str, str]] = [
    (
        "https://www.nato.int/content/dam/nato/webready/documents/publications-and-reports/"
        "NATO-Architecture-Framework-v4-1-en.pdf",
        "data/naf/NATO-Architecture-Framework-v4-1-en.pdf",
    ),
    (
        "https://coi.nato.int/SiteAssets/NCIA.DNBL.ServiceCatalogue/"
        "NCI%20Agency%20Pilot%20Services%20Cost%20Sheet%202026%20v10.2.pdf",
        "pdfs/external/NCI-Agency-Pilot-Services-Cost-Sheet-2026-v10.2.pdf",
    ),
    (
        "https://www.ncia.nato.int/resources/site1/general/ncia-org-chart.pdf",
        "pdfs/external/ncia_org_chart.pdf",
    ),
]


def download(url: str, dest: Path, timeout: int = 120) -> int:
    dest.parent.mkdir(parents=True, exist_ok=True)
    request = urllib.request.Request(url, headers={"User-Agent": UA})
    with urllib.request.urlopen(request, timeout=timeout) as response:  # noqa: S310 (trusted hosts)
        payload = response.read()
    dest.write_bytes(payload)
    return len(payload)


def osint_targets() -> list[tuple[str, str]]:
    """Add every reachable OSINT PDF discovered via the Google dork."""
    bundle = DATA / "ncia-data.json"
    if not bundle.exists():
        return []
    data = json.loads(bundle.read_text(encoding="utf-8"))
    out: list[tuple[str, str]] = []
    for item in data.get("osint", {}).get("items", []):
        if item.get("status") == "ok" and item["url"].lower().endswith(".pdf"):
            name = item["url"].rsplit("/", 1)[-1].split("?")[0]
            out.append((item["url"], f"pdfs/osint/{name}"))
    return out


def main(argv: list[str] | None = None) -> int:
    import argparse

    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--osint", action="store_true", help="also fetch discovered OSINT PDFs")
    args = parser.parse_args(argv)

    targets = list(TARGETS)
    if args.osint:
        targets += osint_targets()

    ok = fail = 0
    for url, rel in targets:
        dest = ROOT / rel
        try:
            size = download(url, dest)
            print(f"[OK]   {rel} ({size / 1024:.1f} KB)")
            ok += 1
        except (urllib.error.URLError, urllib.error.HTTPError, OSError) as exc:
            print(f"[FAIL] {rel} -> {exc}")
            fail += 1
    print(f"\nDone. ok={ok} fail={fail}")
    return 1 if fail and not ok else 0


if __name__ == "__main__":
    raise SystemExit(main())
