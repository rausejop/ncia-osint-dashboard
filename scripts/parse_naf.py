#!/usr/bin/env python3
"""Parse the local NATO Architecture Framework (NAF) v4.1 PDF into an outline.

Extracts text with :mod:`pdf_text` and harvests NAF viewpoint identifiers
(rows A/C/O/S/L/P/T + a column digit, e.g. ``C1``, ``Lv2``) together with a
short surrounding context, writing ``data/naf/naf_outline.json``. This feeds the
"NAF v4.1" chapter when the official document is available locally.

Standard library only; no executable is launched.
Target runtime: Python 3.14 (compatible with Python 3.12).
"""

from __future__ import annotations

import json
import re
from collections import OrderedDict
from pathlib import Path

import pdf_text

ROOT = Path(__file__).resolve().parent.parent
NAF_DIR = ROOT / "data" / "naf"
VIEWPOINT = re.compile(r"\b([ACOSLPT]v?\d)\b[ \-:]+([A-Z][A-Za-z /&,]{4,60})")


def parse(pdf_path: Path) -> dict[str, object]:
    text = pdf_text.extract_text(pdf_path)
    viewpoints: "OrderedDict[str, str]" = OrderedDict()
    for code, label in VIEWPOINT.findall(text):
        code = code.strip()
        label = re.sub(r"\s+", " ", label).strip(" -:,")
        if code not in viewpoints and len(label) > 4:
            viewpoints[code] = label
    return {
        "source": pdf_path.name,
        "characters": len(text),
        "viewpointCount": len(viewpoints),
        "viewpoints": [{"id": k, "label": v} for k, v in viewpoints.items()],
    }


def main(argv: list[str] | None = None) -> int:
    import argparse

    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument(
        "pdf",
        nargs="?",
        type=Path,
        default=NAF_DIR / "NATO-Architecture-Framework-v4-1-en.pdf",
    )
    args = parser.parse_args(argv)
    if not args.pdf.exists():
        print(f"NAF PDF not found at {args.pdf}. Run scripts/fetch_pdfs.py first.")
        return 1
    result = parse(args.pdf)
    out = NAF_DIR / "naf_outline.json"
    out.write_text(json.dumps(result, ensure_ascii=False, indent=2), encoding="utf-8")
    print(f"Parsed {result['characters']} chars; {result['viewpointCount']} viewpoints -> {out}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
