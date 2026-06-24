# NCIA · OSINT — Procurement Intelligence Console

Aplicación de página única (SPA) **bilingüe EN/ES**, autónoma y usable offline,
que organiza las oportunidades de contratación de la **NATO Communications and
Information Agency (NCIA)** y el conocimiento de referencia de la OTAN que las
rodea. Datos capturados de fuentes oficiales el **2026-06-24**.

> Fuente principal: <https://www.ncia.nato.int/business/procurement/current-opportunities>
> Web oficial NCIA: <https://www.ncia.nato.int/>

## Cómo abrirla

Haga doble clic en **`index.html`** (funciona con `file://`; los datos se cargan
desde `data/ncia-data.js`, no requiere servidor). El mapa táctico (Leaflet) y el
globo 3D (Three.js) usan teselas online; el resto funciona sin conexión.

Cabecera: **logotipo** (enlaza a ncia.nato.int) · **buscador** · botón **EN/ES**
· botón **Dark/Light**. La barra lateral contiene los capítulos.

## Capítulos

| Capítulo | Contenido |
|---|---|
| **Dashboard** | KPIs (Chart.js), treemap de cuantías (D3), **Vista Táctica** (Leaflet) y **Vista Estratégica 3D** orbital (Three.js) |
| **News** | Noticias NCIA/NCISG (Firefly DCIS OpTEval) |
| **RFI & Opportunities** | 37 oportunidades; clic → ficha + PDF local + fuente oficial |
| **Cooperation Portal** | Tabla editable (Name/Version/Modified/Modified by) — COI Service Catalogue |
| **CIS Security Assessment** | GRC: AJP-6 × AC/322-D/0048-REV3, madurez 1–5, DOTMLPF-I, gap analysis editable, radar roadmap |
| **NISP Baseline 16** | Normas de interoperabilidad (ADatP-34) por área de servicio |
| **NAF v4.1** | Marco de Arquitectura OTAN: componentes, rejilla de viewpoints |
| **OSINT** | Tabla de PDFs de `site:ncia.nato.int filetype:pdf` |
| **Acronyms** | 87 acrónimos: Acronym / Term / Definition / Primary Source / Description |
| **NATO's Purpose / Structure / Military Command / Force Model / Capability Development / Member Countries / NATO Bodies / Official Texts** | Conocimiento de referencia OTAN |
| **Configuration** | Idioma, tema y enlaces externos configurables (CRUD): COI portal, Costed Catalogue, NISP, NAF |

## Estructura del proyecto

```
index.html              Shell de la SPA (HTML5 + CSS3)
app.js                  Lógica de la SPA (ES6+, sin framework)
data/
  _*.json               Fuentes canónicas bilingües (editar aquí)
  ncia-data.js / .json  Bundle generado que consume la SPA
  *.jsonld              JSON-LD por dataset (EN/ES) para Linked Data
  naf/ nisp/            PDFs de normas + salidas de los parsers
pdfs/
  RFI-RFBV/ Competitive-Procurement/ ICB-BOA/   37 PDFs de oportunidades
  external/             Cost sheet, organigrama
scripts/                Utilidades Python 3.12-compat, solo stdlib
vendor/                 Chart.js, D3, Leaflet, Three.js (sin CDN)
```

## Regenerar los datos

Tras editar cualquier `data/_*.json`:

```bash
python scripts/build_jsonld.py
```

## Scripts (Python 3.14, compatibles con 3.12, solo biblioteca estándar)

| Script | Función |
|---|---|
| `build_jsonld.py` | Ensambla `_*.json` → `ncia-data.js` + JSON-LD bilingüe |
| `decode_pdf_dump.py` | Decodifica el volcado base64 de PDFs (capturados por navegador) a `pdfs/` |
| `fetch_pdfs.py` | Descarga PDFs públicos (NAF, cost sheet, OSINT) con `urllib` |
| `pdf_text.py` | Extractor de texto PDF (zlib/FlateDecode) solo stdlib |
| `parse_naf.py` | Extrae los viewpoints del PDF NAF v4.1 → `data/naf/naf_outline.json` |
| `parse_nisp.py` | Extrae las normas del PDF NISP (colóquelo en `data/nisp/`) |
| `osint_collect.py` | Genera el dork de Google y fusiona URLs PDF en la tabla OSINT |

Los scripts **no ejecutan binarios** y siguen el estilo PEP 8 hasta Python 3.12.

## Notas de captura

- Las rutas de aplicación de NCIA (`/business/...`, `/systems/file_download.ashx`)
  están tras una capa anti-bot (HTTP 403 a clientes planos); los 37 PDFs se
  capturaron vía navegador y se decodificaron con `decode_pdf_dump.py`.
- Hosts restringidos a la red NATO (HTTP 403 desde Internet): el catálogo **NISP**
  (`nhqc3s.hq.nato.int`) y el **COI portal** (`coi.nato.int`). Sus enlaces quedan
  configurados en el capítulo *Configuration*; coloque los PDF localmente para
  procesarlos.

## Verbatim de las oportunidades

Cada oportunidad enlaza al **PDF local** (`pdfs/...`) y a la **fuente oficial**
(`file_download.ashx?pg=…&ver=…`). Ejemplo verificado: *DESIGN AND IMPLEMENTATION
OF CENTRALISED ENCRYPTED TRAFFIC INTERCEPTION SYSTEM* →
`https://www.ncia.nato.int/systems/file_download.ashx?pg=2667&ver=1`.
