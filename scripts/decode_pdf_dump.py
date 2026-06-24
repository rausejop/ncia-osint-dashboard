#!/usr/bin/env python3
"""Decode a base64 PDF dump produced by the browser harvester into ``pdfs/``.

The NCIA application paths sit behind an anti-bot layer that rejects plain HTTP
clients, so the binaries are first captured in a browser context and serialised
as ``{relative_path: base64}``. This script materialises them on disk.

Target runtime: Python 3.14 (written to remain compatible with Python 3.12).
Standard library only. It never spawns executables.
"""

from __future__ import annotations

import argparse
import base64
import binascii
import json
import sys
from pathlib import Path

PDF_MAGIC = b"%PDF-"


def decode_dump(dump_path: Path, out_root: Path) -> tuple[int, int]:
    """Write every entry of *dump_path* under *out_root*.

    Returns a ``(written, failed)`` tuple.
    """
    with dump_path.open("r", encoding="utf-8") as handle:
        payload: dict[str, str] = json.load(handle)

    written = 0
    failed = 0
    for rel_path, b64 in payload.items():
        target = out_root / Path(rel_path)
        if not isinstance(b64, str) or b64.startswith("ERR:"):
            print(f"[FAIL] {rel_path}: {b64!r}", file=sys.stderr)
            failed += 1
            continue
        try:
            blob = base64.b64decode(b64, validate=True)
        except (binascii.Error, ValueError) as exc:
            print(f"[FAIL] {rel_path}: {exc}", file=sys.stderr)
            failed += 1
            continue
        if not blob.startswith(PDF_MAGIC):
            print(f"[WARN] {rel_path}: not a PDF header", file=sys.stderr)
        target.parent.mkdir(parents=True, exist_ok=True)
        target.write_bytes(blob)
        print(f"[OK]   {rel_path} ({len(blob) / 1024:.1f} KB)")
        written += 1
    return written, failed


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("dump", type=Path, help="path to the base64 JSON dump")
    parser.add_argument(
        "--out",
        type=Path,
        default=Path(__file__).resolve().parent.parent / "pdfs",
        help="output root (default: ../pdfs)",
    )
    args = parser.parse_args(argv)

    written, failed = decode_dump(args.dump, args.out)
    print(f"\nDone. written={written} failed={failed}")
    return 1 if failed else 0


if __name__ == "__main__":
    raise SystemExit(main())
