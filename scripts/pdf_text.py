#!/usr/bin/env python3
"""Best-effort PDF text extraction using only the Python standard library.

It inflates FlateDecode content streams with :mod:`zlib` and pulls the text
operands of ``Tj`` / ``TJ`` operators. It is deliberately simple: it will not
handle every PDF (encrypted files, CID fonts with custom encodings, etc.), but
it is enough to turn the public NISP / NAF catalogues into searchable text for
the parsers in this folder. No third-party packages, no executables.

Target runtime: Python 3.14 (compatible with Python 3.12).
"""

from __future__ import annotations

import re
import zlib
from pathlib import Path

_STREAM = re.compile(rb"stream\r?\n(.*?)\r?\nendstream", re.DOTALL)
_TJ_TEXT = re.compile(rb"\((?:\\.|[^\\()])*\)")
_ESCAPES = {b"\\n": b"\n", b"\\r": b"\r", b"\\t": b"\t", b"\\(": b"(", b"\\)": b")", b"\\\\": b"\\"}


def _decode_text_token(token: bytes) -> str:
    body = token[1:-1]
    for src, dst in _ESCAPES.items():
        body = body.replace(src, dst)
    return body.decode("latin-1", errors="replace")


def extract_text(pdf_path: Path) -> str:
    raw = Path(pdf_path).read_bytes()
    chunks: list[str] = []
    for match in _STREAM.finditer(raw):
        data = match.group(1)
        try:
            data = zlib.decompress(data)
        except zlib.error:
            pass  # stream was not zlib-compressed; use as-is
        for token in _TJ_TEXT.findall(data):
            text = _decode_text_token(token)
            if text.strip():
                chunks.append(text)
    return " ".join(chunks)


def main(argv: list[str] | None = None) -> int:
    import argparse

    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("pdf", type=Path)
    parser.add_argument("--out", type=Path, help="write extracted text here")
    args = parser.parse_args(argv)
    text = extract_text(args.pdf)
    if args.out:
        args.out.write_text(text, encoding="utf-8")
        print(f"Wrote {len(text)} characters to {args.out}")
    else:
        print(text[:4000])
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
