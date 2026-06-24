---
name: ncia-osint-dashboard
description: Build and maintain the bilingual NCIA OSINT procurement-intelligence console — a single-page app over NATO NCIA procurement opportunities, OSINT, NATO reference knowledge (purpose, structure, command, members, NDPP), NISP/NAF standards, and a CIS Security GRC assessment. Use when asked to scrape NCIA current opportunities, refresh the dashboard data, add a chapter, regenerate the JSON-LD bundle, or download NCIA/NATO source PDFs.
---

# NCIA OSINT Dashboard

A self-contained, offline-capable SPA (HTML5 / CSS3 / ES6+) that presents NATO
NCIA procurement opportunities and surrounding NATO reference knowledge. All
internal data is stored as bilingual (EN/ES) JSON-LD and bundled for the app.

## Architecture

- `index.html` — shell: header (logo → ncia.nato.int, search, EN/ES, dark/light),
  sidebar chapters, view container, opportunity drawer. Loads vendored libs.
- `app.js` — vanilla ES6+ router and all chapter views. Reads `window.NCIA_DATA`.
- `data/_*.json` — **canonical** bilingual sources (hand-authored + agent-authored).
- `data/ncia-data.js` / `*.jsonld` — **generated** by `scripts/build_jsonld.py`.
- `vendor/` — Chart.js, D3, Leaflet, Three.js + OrbitControls (no CDN, offline).
- `pdfs/` — downloaded opportunity PDFs, organised by procurement type.
- `scripts/` — Python 3.12-compatible, standard-library-only utilities.

Libraries by chapter: **Chart.js** (KPIs, CIS radar, members bar), **D3**
(value treemap), **Leaflet** (tactical map), **Three.js** + OrbitControls
(strategic 3D globe of NATO bodies).

## Chapters

Dashboard · News · RFI & Opportunities · Cooperation Portal · CIS Security
Assessment (GRC) · NISP Baseline 16 · NAF v4.1 · OSINT · Acronyms · NATO's
Purpose · NATO Structure · Military Command · NATO Force Model · Capability
Development · Member Countries · NATO Bodies · Official Texts · Configuration.

## Common tasks

**Regenerate the data bundle** (after editing any `data/_*.json`):

```bash
python scripts/build_jsonld.py
```

Emits `data/ncia-data.js` (the bundle the SPA reads), `data/ncia-data.json`,
and one `*.jsonld` document per dataset with EN/ES language maps.

**Scrape current opportunities** — the NCIA app paths are behind an anti-bot
layer (HTTP 403 to plain clients). Use the Playwright browser: navigate to
`https://www.ncia.nato.int/business/procurement/current-opportunities`, then
fetch the table and each detail page with same-origin `fetch(..., {credentials:'include'})`
to get `file_download.ashx?pg=PG&ver=VER` links. Download PDFs in the browser
context as base64, dump to a file, and decode with `scripts/decode_pdf_dump.py`.

**Download public source PDFs** (NAF, cost sheet, OSINT):

```bash
python scripts/fetch_pdfs.py --osint
```

**Parse standards docs** (after placing the gated PDF locally):

```bash
python scripts/parse_naf.py     # data/naf/  -> naf_outline.json
python scripts/parse_nisp.py    # data/nisp/ -> nisp_standards.json
```

**Add a chapter**: add a bilingual block to `data/_static.json` (or a new
`data/_*.json` loaded in `build_jsonld.py`), add a `view*()` function + router
entry in `app.js`, add a nav item in `index.html`, then rebuild.

## Conventions

- Every user-facing string has `{ "en": ..., "es": ... }`; the UI picks via `L()`.
- Keep English source fields verbatim; Spanish is a faithful defense-register translation.
- Editable chapters (Cooperation Portal, OSINT, Config, CIS) persist to `localStorage`.
- Inside `app.js`, the Leaflet global is reached via `window.L` (the local `L()`
  helper shadows it).
