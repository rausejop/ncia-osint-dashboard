#!/usr/bin/env python3
"""Maintain the OSINT table for the dashboard.

The OSINT chapter is seeded from the Google dork ``site:ncia.nato.int
filetype:pdf``. Google has no open, key-less search API, so this script does not
scrape Google live; instead it (a) prints the ready-to-run dork URL and (b)
merges a list of discovered PDF URLs (one per line, from a file or stdin) into
``data/_static.json`` under ``osint.items``, de-duplicating by URL and guessing
a category from the path. Re-run ``build_jsonld.py`` afterwards.

Standard library only; no executable is launched.
Target runtime: Python 3.14 (compatible with Python 3.12).
"""

from __future__ import annotations

import json
import sys
import urllib.parse
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
STATIC = ROOT / "data" / "_static.json"
DORK = "site:ncia.nato.int filetype:pdf"

CATEGORY_HINTS = {
    "annual": "Publications",
    "publication": "Publications",
    "bio": "Biography",
    "academy": "Training",
    "employment": "Careers",
    "job": "Careers",
    "nfpf": "Business",
    "business": "Business",
    "policy": "Policy",
    "policies": "Policy",
    "coc": "Policy",
    "strategy": "Strategy",
    "org-chart": "Organization",
    "natoedge": "Events",
    "pitch": "Events",
}


def google_url() -> str:
    return "https://www.google.com/search?q=" + urllib.parse.quote_plus(DORK)


def guess_category(url: str) -> str:
    low = url.lower()
    for hint, cat in CATEGORY_HINTS.items():
        if hint in low:
            return cat
    return "OSINT"


def title_from_url(url: str) -> str:
    name = url.rsplit("/", 1)[-1].split("?")[0]
    name = urllib.parse.unquote(name).rsplit(".", 1)[0]
    return name.replace("_", " ").replace("-", " ").strip().title()


def merge(urls: list[str]) -> int:
    data = json.loads(STATIC.read_text(encoding="utf-8"))
    items = data["osint"]["items"]
    existing = {it["url"] for it in items}
    added = 0
    for url in urls:
        url = url.strip()
        if not url or url in existing:
            continue
        title = title_from_url(url)
        items.append(
            {
                "title": {"en": title, "es": title},
                "category": guess_category(url),
                "url": url,
                "status": "ok",
            }
        )
        existing.add(url)
        added += 1
    STATIC.write_text(json.dumps(data, ensure_ascii=False, indent=2), encoding="utf-8")
    return added


def main(argv: list[str] | None = None) -> int:
    import argparse

    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--file", type=Path, help="file with one PDF URL per line")
    parser.add_argument("--stdin", action="store_true", help="read URLs from stdin")
    args = parser.parse_args(argv)

    print(f"Google dork: {DORK}")
    print(f"URL: {google_url()}")

    urls: list[str] = []
    if args.file and args.file.exists():
        urls += args.file.read_text(encoding="utf-8").splitlines()
    if args.stdin:
        urls += sys.stdin.read().splitlines()

    if urls:
        added = merge(urls)
        print(f"Merged {added} new OSINT links into {STATIC.name}. Re-run build_jsonld.py.")
    else:
        print("No URLs supplied; nothing merged. Use --file <list> or --stdin.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
