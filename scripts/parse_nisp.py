#!/usr/bin/env python3
"""Parse a local NISP Baseline catalogue PDF into a standards list.

The NISP Baseline 16 catalogue is hosted on a restricted NATO host (HTTP 403
from the public internet). Once you have placed the official PDF in
``data/nisp/``, this script extracts the text with :mod:`pdf_text` and harvests
standard references (STANAG, ADatP, AAP, RFC, OGC, ISO, IETF, MIL-STD …),
writing ``data/nisp/nisp_standards.json`` for the "NISP Baseline 16" chapter.

Standard library only; no executable is launched.
Target runtime: Python 3.14 (compatible with Python 3.12).
"""

from __future__ import annotations

import json
import re
from pathlib import Path

import pdf_text

ROOT = Path(__file__).resolve().parent.parent
NISP_DIR = ROOT / "data" / "nisp"
STD_REF = re.compile(
    r"\b("
    r"STANAG\s?\d{3,4}"
    r"|ADatP[- ]?\d{3,4}"
    r"|AAP[- ]?\d{1,3}"
    r"|RFC\s?\d{3,5}"
    r"|OGC\s?[A-Z]{2,4}"
    r"|ISO(?:/IEC)?\s?\d{3,5}"
    r"|MIL-STD-\d{3,4}"
    r")\b"
)


def parse(pdf_path: Path) -> dict[str, object]:
    text = pdf_text.extract_text(pdf_path)
    seen: dict[str, None] = {}
    for ref in STD_REF.findall(text):
        ref = re.sub(r"\s+", " ", ref).strip()
        seen.setdefault(ref, None)
    refs = sorted(seen)
    return {
        "source": pdf_path.name,
        "characters": len(text),
        "standardCount": len(refs),
        "standards": refs,
    }


def find_pdf() -> Path | None:
    if not NISP_DIR.exists():
        return None
    pdfs = sorted(NISP_DIR.glob("*.pdf"))
    return pdfs[0] if pdfs else None


def main(argv: list[str] | None = None) -> int:
    import argparse

    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("pdf", nargs="?", type=Path, default=None)
    args = parser.parse_args(argv)
    pdf = args.pdf or find_pdf()
    if pdf is None or not pdf.exists():
        print(
            "No NISP PDF found in data/nisp/.\n"
            "Place 'NISP_Baseline_16_Catalogue_5SEP2024_enclosure_only.pdf' there "
            "(the host returns HTTP 403 from the public internet) and re-run."
        )
        return 1
    result = parse(pdf)
    out = NISP_DIR / "nisp_standards.json"
    out.write_text(json.dumps(result, ensure_ascii=False, indent=2), encoding="utf-8")
    print(f"Parsed {result['characters']} chars; {result['standardCount']} standards -> {out}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
