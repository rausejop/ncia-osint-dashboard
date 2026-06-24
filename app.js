/* =====================================================================
 * NCIA · OSINT — Procurement Intelligence Console
 * Vanilla ES6+, no framework. Reads window.NCIA_DATA (data/ncia-data.js).
 * Libraries: Chart.js (KPIs), D3 (analytics), Leaflet (tactical map),
 * Three.js + OrbitControls (strategic 3D globe).
 * ===================================================================== */
(() => {
  "use strict";
  const D = window.NCIA_DATA || {};
  const TODAY = new Date("2026-06-24T00:00:00");

  /* ---------- i18n ---------- */
  const I18N = {
    es: {
      brandSub: "Inteligencia de Contratación", navOverview: "Visión general", navDashboard: "Dashboard",
      navBusiness: "Negocio", navOpps: "RFI y Oportunidades", navCoop: "Portal de Cooperación",
      navStandards: "Normas y OSINT", navReference: "Referencia OTAN", navBodies: "Organismos OTAN",
      navTexts: "Textos Oficiales", navSystem: "Sistema", navConfig: "Configuración", footSource: "Fuente",
      theme: "Tema", search: "Buscar oportunidades, referencias, documentos…",
      kTotal: "Oportunidades", kValue: "Valor estimado total", kMax: "Mayor cuantía", kSoon: "Cierran pronto",
      kSoonSub: "en los próximos 30 días", byMethod: "Distribución por método", topValue: "Mayores cuantías (€)",
      tabKpi: "Indicadores", tabAnalytics: "Analítica", tabTactical: "Vista Táctica", tabStrategic: "Vista Estratégica 3D",
      treemapTitle: "Mapa de cuantías por método (D3)", mapTitle: "Huella OTAN / NCIA (Leaflet)",
      globeTitle: "Globo estratégico — organismos OTAN (Three.js)", globeHint: "Arrastra para orbitar · rueda para zoom",
      oppsTitle: "RFI y Oportunidades de Contratación", oppsSub: "Oportunidades actuales publicadas por la NCIA",
      all: "Todas", method: "Método", reference: "Referencia", estValue: "Valor estimado", description: "Descripción",
      oppRelease: "Publicación", solRelease: "Solicitud prevista", closing: "Cierre previsto", award: "Adjudicación prevista",
      openPdf: "Abrir PDF (local)", officialSrc: "Fuente oficial", na: "N/D", closingSoon: "Cierra pronto",
      coopTitle: "Portal de Cooperación COI", coopSub: "Catálogo de Servicios — NCIA.DNBL.ServiceCatalogue",
      openPortal: "Abrir portal", colName: "Nombre", colVersion: "Versión", colModified: "Modificado", colModBy: "Modificado por",
      actions: "Acciones", addRow: "Añadir documento", edit: "Editar", del: "Eliminar", save: "Guardar", cancel: "Cancelar",
      nispTitle: "NISP — Baseline 16", nispSub: "Normas y Perfiles de Interoperabilidad OTAN (ADatP-34)",
      obligation: "Obligación", serviceArea: "Área de servicio", standard: "Norma", title: "Título",
      nafTitle: "NAF v4.1", nafSub: "Marco de Arquitectura OTAN", components: "Componentes", vpGrid: "Rejilla de puntos de vista",
      vpSample: "Puntos de vista (muestra)", openDoc: "Abrir documento", localCopy: "Copia local",
      bodiesTitle: "Organismos OTAN — Sedes", bodiesSub: "Localización de organismos, mandos y agencias",
      org: "Organismo", city: "Ciudad", country: "País", textsTitle: "Textos Oficiales OTAN", textsSub: "Tratado, conceptos estratégicos, declaraciones",
      category: "Categoría", date: "Fecha", osintTitle: "OSINT — Documentos descubiertos", osintSub: "Google dork sobre ncia.nato.int",
      runGoogle: "Ejecutar búsqueda en Google", status: "Estado", link: "Enlace", open: "Abrir",
      configTitle: "Configuración", configSub: "Idioma, tema y enlaces externos configurables",
      language: "Idioma", appearance: "Apariencia", links: "Enlaces externos (CRUD)", label: "Etiqueta", url: "URL",
      addLink: "Añadir enlace", source: "Fuente", note: "Nota", viewSource: "Ver origen", dark: "Oscuro", light: "Claro",
      noData: "Sin datos", confirmDel: "¿Eliminar este elemento?", mandatory: "Obligatoria", candidate: "Candidata",
      volumes: "Estructura en volúmenes", parseHint: "Coloque el PDF oficial en data/nisp/ y ejecute scripts/parse_nisp.py."
    },
    en: {
      brandSub: "Procurement Intelligence", navOverview: "Overview", navDashboard: "Dashboard",
      navBusiness: "Business", navOpps: "RFI & Opportunities", navCoop: "Cooperation Portal",
      navStandards: "Standards & OSINT", navReference: "NATO Reference", navBodies: "NATO Bodies",
      navTexts: "Official Texts", navSystem: "System", navConfig: "Configuration", footSource: "Source",
      theme: "Theme", search: "Search opportunities, references, documents…",
      kTotal: "Opportunities", kValue: "Total estimated value", kMax: "Largest value", kSoon: "Closing soon",
      kSoonSub: "within the next 30 days", byMethod: "Distribution by method", topValue: "Largest values (€)",
      tabKpi: "Indicators", tabAnalytics: "Analytics", tabTactical: "Tactical View", tabStrategic: "Strategic 3D View",
      treemapTitle: "Value treemap by method (D3)", mapTitle: "NATO / NCIA footprint (Leaflet)",
      globeTitle: "Strategic globe — NATO bodies (Three.js)", globeHint: "Drag to orbit · wheel to zoom",
      oppsTitle: "RFI & Procurement Opportunities", oppsSub: "Current opportunities published by NCIA",
      all: "All", method: "Method", reference: "Reference", estValue: "Estimated value", description: "Description",
      oppRelease: "Opportunity release", solRelease: "Planned solicitation", closing: "Planned closing", award: "Planned award",
      openPdf: "Open PDF (local)", officialSrc: "Official source", na: "N/A", closingSoon: "Closing soon",
      coopTitle: "COI Cooperation Portal", coopSub: "Service Catalogue — NCIA.DNBL.ServiceCatalogue",
      openPortal: "Open portal", colName: "Name", colVersion: "Version", colModified: "Modified", colModBy: "Modified by",
      actions: "Actions", addRow: "Add document", edit: "Edit", del: "Delete", save: "Save", cancel: "Cancel",
      nispTitle: "NISP — Baseline 16", nispSub: "NATO Interoperability Standards & Profiles (ADatP-34)",
      obligation: "Obligation", serviceArea: "Service area", standard: "Standard", title: "Title",
      nafTitle: "NAF v4.1", nafSub: "NATO Architecture Framework", components: "Components", vpGrid: "Viewpoint grid",
      vpSample: "Viewpoints (sample)", openDoc: "Open document", localCopy: "Local copy",
      bodiesTitle: "NATO Bodies — Locations", bodiesSub: "Locations of bodies, commands and agencies",
      org: "Organisation", city: "City", country: "Country", textsTitle: "NATO Official Texts", textsSub: "Treaty, strategic concepts, declarations",
      category: "Category", date: "Date", osintTitle: "OSINT — Discovered documents", osintSub: "Google dork over ncia.nato.int",
      runGoogle: "Run Google search", status: "Status", link: "Link", open: "Open",
      configTitle: "Configuration", configSub: "Language, theme and configurable external links",
      language: "Language", appearance: "Appearance", links: "External links (CRUD)", label: "Label", url: "URL",
      addLink: "Add link", source: "Source", note: "Note", viewSource: "View source", dark: "Dark", light: "Light",
      noData: "No data", confirmDel: "Delete this item?", mandatory: "Mandatory", candidate: "Candidate",
      volumes: "Three-volume structure", parseHint: "Place the official PDF in data/nisp/ and run scripts/parse_nisp.py."
    }
  };

  Object.assign(I18N.es, {
    navNews: "Noticias", navAssurance: "Aseguramiento / GRC", navCis: "Evaluación Seguridad CIS",
    navPurpose: "Propósito de la OTAN", navStructure: "Estructura OTAN", navMilcom: "Mando Militar",
    navForce: "NATO Force Model", navCapdev: "Desarrollo de Capacidades", navMembers: "Países Miembros",
    updated: "Actualizado", location: "Ubicación", website: "Sitio web", tier: "Nivel", readinessDays: "Disponibilidad (días)",
    associatedAssets: "Activos asociados", foundingMember: "Fundador", accessionYear: "Año de adhesión",
    membersByRound: "Adhesiones por ronda", classification: "Clasificación de la misión", ambitionLevel: "Nivel de ambición",
    currentMaturity: "Madurez actual", targetMaturity: "Objetivo", gap: "Brecha", roadmap: "CIS Security Capability Roadmap",
    control: "Control", domain: "Dominio", mitigation: "Plan de mitigación", maturityScale: "Escala de madurez (1–5)",
    avgGap: "Brecha media global", belowTarget: "Controles bajo objetivo", reset: "Restablecer", dimension: "Dimensión (DOTMLPF-I)",
    ajp6cap: "Capacidad AJP-6", refControl: "Control de referencia", targetVsCurrent: "Objetivo vs Actual", overview: "Resumen",
    foundingMembers: "Miembros fundadores", totalMembers: "Países miembros", rounds: "Rondas de ampliación"
  });
  Object.assign(I18N.en, {
    navNews: "News", navAssurance: "Assurance / GRC", navCis: "CIS Security Assessment",
    navPurpose: "NATO's Purpose", navStructure: "NATO Structure", navMilcom: "Military Command",
    navForce: "NATO Force Model", navCapdev: "Capability Development", navMembers: "Member Countries",
    updated: "Updated", location: "Location", website: "Website", tier: "Tier", readinessDays: "Readiness (days)",
    associatedAssets: "Associated assets", foundingMember: "Founder", accessionYear: "Accession year",
    membersByRound: "Accessions by round", classification: "Mission classification", ambitionLevel: "Ambition level",
    currentMaturity: "Current maturity", targetMaturity: "Target", gap: "Gap", roadmap: "CIS Security Capability Roadmap",
    control: "Control", domain: "Domain", mitigation: "Mitigation plan", maturityScale: "Maturity scale (1–5)",
    avgGap: "Average overall gap", belowTarget: "Controls below target", reset: "Reset", dimension: "Dimension (DOTMLPF-I)",
    ajp6cap: "AJP-6 capability", refControl: "Reference control", targetVsCurrent: "Target vs Current", overview: "Overview",
    foundingMembers: "Founding members", totalMembers: "Member countries", rounds: "Enlargement rounds"
  });

  /* ---------- state ---------- */
  const LS = {
    get(k, d) { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} }
  };
  const state = {
    lang: LS.get("ncia_lang", "es"),
    theme: LS.get("ncia_theme", "dark"),
    view: "dashboard",
    search: "",
    oppFilter: "all",
    dashTab: "kpi"
  };
  // editable datasets (persisted)
  let coopItems = LS.get("ncia_coop", null) || (D.cooperationPortal ? D.cooperationPortal.items.slice() : []);
  let osintExtra = LS.get("ncia_osint_extra", []);
  let configLinks = LS.get("ncia_config", null) || (D.config ? D.config.links.map(l => ({ ...l })) : []);
  // CIS GRC assessment state
  const cisControls = () => (D.cisAssessment ? D.cisAssessment.domains.flatMap(d => d.controls.map(c => ({ ...c, domainId: d.id, domainName: d.name }))) : []);
  let cisClass = LS.get("ncia_cis_class", "NS");
  let cisCurrent = LS.get("ncia_cis_current", null);
  if (!cisCurrent) { cisCurrent = {}; cisControls().forEach(c => cisCurrent[c.id] = c.current); }

  /* ---------- helpers ---------- */
  const t = k => (I18N[state.lang][k] ?? I18N.en[k] ?? k);
  const L = o => (o == null ? "" : (typeof o === "string" ? o : (o[state.lang] ?? o.en ?? "")));
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const eur = n => n == null ? null : new Intl.NumberFormat(state.lang === "es" ? "es-ES" : "en-GB", { style: "currency", currency: "EUR", maximumFractionDigits: 0 }).format(n);
  const compactEur = n => {
    if (n == null) return null;
    if (n >= 1e9) return "€" + (n / 1e9).toFixed(1) + "B";
    if (n >= 1e6) return "€" + (n / 1e6).toFixed(1) + "M";
    if (n >= 1e3) return "€" + (n / 1e3).toFixed(0) + "K";
    return "€" + n;
  };
  const parseDate = d => { if (!d) return null; const m = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(d); return m ? new Date(+m[3], +m[2] - 1, +m[1]) : null; };
  const daysTo = d => { const x = parseDate(d); return x ? Math.round((x - TODAY) / 864e5) : null; };
  const isSoon = d => { const n = daysTo(d); return n != null && n >= 0 && n <= 30; };
  const css = v => getComputedStyle(document.documentElement).getPropertyValue(v).trim();
  const opps = () => D.opportunities || [];
  const CATS = ["RFI-RFBV", "Competitive-Procurement", "ICB-BOA"];
  const catLabel = c => ({ "RFI-RFBV": "RFI / RFBV", "Competitive-Procurement": state.lang === "es" ? "Licitación Competitiva" : "Competitive", "ICB-BOA": "ICB / BOA+" }[c] || c);

  /* ---------- chart/map registry (cleanup on re-render) ---------- */
  let charts = [], leafletMap = null, threeCtx = null;
  function teardown() {
    charts.forEach(c => { try { c.destroy(); } catch {} }); charts = [];
    if (leafletMap) { try { leafletMap.remove(); } catch {} leafletMap = null; }
    if (threeCtx) { try { cancelAnimationFrame(threeCtx.raf); threeCtx.renderer.dispose(); } catch {} threeCtx = null; }
  }

  /* =====================================================================
   * VIEWS
   * ===================================================================== */
  const main = $("#main");

  function renderHeaderChrome() {
    document.documentElement.setAttribute("data-theme", state.theme);
    document.documentElement.lang = state.lang;
    $$("[data-i18n]").forEach(el => el.textContent = t(el.getAttribute("data-i18n")));
    $("#globalSearch").placeholder = t("search");
    $("#langLabel").innerHTML = state.lang === "es" ? "<b>ES</b> · EN" : "<b>EN</b> · ES";
    const sun = '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5L19 19M19 5l-1.5 1.5M6.5 17.5L5 19"/>';
    const moon = '<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>';
    $("#themeIcon").innerHTML = state.theme === "dark" ? moon : sun;
    $("#themeLabel").textContent = state.theme === "dark" ? t("dark") : t("light");
    $("#badgeOpps").textContent = opps().length;
    $("#badgeOsint").textContent = (D.osint ? D.osint.items.length : 0) + osintExtra.length;
    $("#badgeBodies").textContent = D.natoBodies ? D.natoBodies.items.length : 0;
    const bm = $("#badgeMembers"); if (bm) bm.textContent = D.members ? D.members.total : 0;
    const ba = $("#badgeAcr"); if (ba) ba.textContent = D.acronyms ? D.acronyms.items.length : 0;
    $("#footGen").textContent = (state.lang === "es" ? "Generado " : "Generated ") + (D.generated || "");
  }

  function pageHead(title, sub, tag) {
    return `<div class="page-head"><h1>${esc(title)}</h1><div class="sub">${esc(sub)}</div>${tag ? `<span class="tag">${esc(tag)}</span>` : ""}</div>`;
  }

  /* ---------- Dashboard ---------- */
  function viewDashboard() {
    const list = opps();
    const totalVal = list.reduce((s, o) => s + (o.valueNum || 0), 0);
    const maxOpp = list.reduce((a, o) => (o.valueNum || 0) > (a.valueNum || 0) ? o : a, list[0] || {});
    const soon = list.filter(o => isSoon(o.closing)).length;
    const byCat = CATS.map(c => list.filter(o => o.category === c).length);

    const html = `
      ${pageHead(t("navDashboard"), D.source || "", "ncia.nato.int")}
      <div class="kpis">
        <div class="kpi accent"><div class="k-label">${t("kTotal")}</div><div class="k-val">${list.length}</div><div class="k-sub">RFI/RFBV ${byCat[0]} · ${state.lang === "es" ? "Competitiva" : "Competitive"} ${byCat[1]} · ICB/BOA+ ${byCat[2]}</div></div>
        <div class="kpi"><div class="k-label">${t("kValue")}</div><div class="k-val">${compactEur(totalVal)}</div><div class="k-sub">${eur(totalVal)}</div></div>
        <div class="kpi"><div class="k-label">${t("kMax")}</div><div class="k-val">${compactEur(maxOpp.valueNum)}</div><div class="k-sub">${esc((L(maxOpp.title) || "").slice(0, 46))}…</div></div>
        <div class="kpi"><div class="k-label">${t("kSoon")}</div><div class="k-val" style="color:var(--danger)">${soon}</div><div class="k-sub">${t("kSoonSub")}</div></div>
      </div>
      <div class="tabs" id="dashTabs">
        <div class="tab" data-tab="kpi">${t("tabKpi")}</div>
        <div class="tab" data-tab="analytics">${t("tabAnalytics")}</div>
        <div class="tab" data-tab="tactical">${t("tabTactical")}</div>
        <div class="tab" data-tab="strategic">${t("tabStrategic")}</div>
      </div>
      <div class="subview" data-sub="kpi">
        <div class="grid2">
          <div class="panel"><h3><span class="dot"></span>${t("byMethod")}</h3><div class="chartbox"><canvas id="cMethod"></canvas></div></div>
          <div class="panel"><h3><span class="dot"></span>${t("topValue")}</h3><div class="chartbox"><canvas id="cTop"></canvas></div></div>
        </div>
      </div>
      <div class="subview" data-sub="analytics">
        <div class="panel"><h3><span class="dot"></span>${t("treemapTitle")}</h3><div id="d3treemap" class="chartbox tall"></div></div>
      </div>
      <div class="subview" data-sub="tactical">
        <div class="panel"><h3><span class="dot"></span>${t("mapTitle")}</h3><div id="map"></div></div>
      </div>
      <div class="subview" data-sub="strategic">
        <div class="panel"><h3><span class="dot"></span>${t("globeTitle")}</h3><div id="three-wrap"><div class="hint">${t("globeHint")}</div></div></div>
      </div>`;
    main.innerHTML = `<div class="view active">${html}</div>`;

    $("#dashTabs").addEventListener("click", e => {
      const tb = e.target.closest(".tab"); if (!tb) return;
      state.dashTab = tb.dataset.tab; activateDashTab();
    });
    activateDashTab();
  }

  function activateDashTab() {
    $$("#dashTabs .tab").forEach(x => x.classList.toggle("active", x.dataset.tab === state.dashTab));
    $$(".subview").forEach(x => x.classList.toggle("active", x.dataset.sub === state.dashTab));
    if (state.dashTab === "kpi") mountKpiCharts();
    else if (state.dashTab === "analytics") mountTreemap();
    else if (state.dashTab === "tactical") mountMap();
    else if (state.dashTab === "strategic") mountGlobe();
  }

  function mountKpiCharts() {
    if (typeof Chart === "undefined") return;
    charts.forEach(c => { try { c.destroy(); } catch {} }); charts = [];
    const list = opps();
    const grid = css("--border"), text = css("--muted");
    Chart.defaults.color = text; Chart.defaults.font.family = css("--sans") || "sans-serif";
    const cM = $("#cMethod"); if (cM) charts.push(new Chart(cM, {
      type: "doughnut",
      data: {
        labels: CATS.map(catLabel),
        datasets: [{ data: CATS.map(c => list.filter(o => o.category === c).length),
          backgroundColor: ["#21c7d6", "#2f6fed", "#d4af37"], borderColor: css("--panel"), borderWidth: 3 }]
      },
      options: { plugins: { legend: { position: "bottom" } }, cutout: "62%", maintainAspectRatio: false }
    }));
    const top = list.filter(o => o.valueNum).sort((a, b) => b.valueNum - a.valueNum).slice(0, 8);
    const cT = $("#cTop"); if (cT) charts.push(new Chart(cT, {
      type: "bar",
      data: {
        labels: top.map(o => o.reference.replace(/^(RFQ-CO-|IFB-CO-|IFB-|RFP-CO-|RFI-)/, "")),
        datasets: [{ data: top.map(o => o.valueNum), backgroundColor: "#2f6fed", borderRadius: 5 }]
      },
      options: {
        indexAxis: "y", maintainAspectRatio: false, plugins: { legend: { display: false },
          tooltip: { callbacks: { label: c => eur(c.raw) } } },
        scales: { x: { grid: { color: grid }, ticks: { callback: v => compactEur(v) } }, y: { grid: { display: false } } }
      }
    }));
  }

  function mountTreemap() {
    const el = $("#d3treemap"); if (!el || typeof d3 === "undefined") return;
    el.innerHTML = "";
    const list = opps().filter(o => o.valueNum);
    const root = d3.hierarchy({ children: CATS.map(c => ({ name: catLabel(c), cat: c, children: list.filter(o => o.category === c).map(o => ({ name: o.reference, value: o.valueNum, opp: o })) })) })
      .sum(d => d.value).sort((a, b) => b.value - a.value);
    const w = el.clientWidth, h = el.clientHeight;
    d3.treemap().size([w, h]).paddingInner(2).paddingTop(18).round(true)(root);
    const color = { "RFI-RFBV": "#21c7d6", "Competitive-Procurement": "#2f6fed", "ICB-BOA": "#d4af37" };
    const svg = d3.select(el).append("svg").attr("width", w).attr("height", h);
    const leaf = svg.selectAll("g").data(root.leaves()).join("g").attr("transform", d => `translate(${d.x0},${d.y0})`)
      .style("cursor", "pointer").on("click", (e, d) => openDrawer(d.data.opp.id));
    leaf.append("rect").attr("width", d => d.x1 - d.x0).attr("height", d => d.y1 - d.y0)
      .attr("fill", d => color[d.parent.data.cat]).attr("opacity", .82).attr("rx", 3)
      .append("title").text(d => `${d.data.name}\n${eur(d.value)}`);
    leaf.append("text").attr("x", 5).attr("y", 14).attr("fill", "#06101f").style("font-size", "10px").style("font-weight", "700")
      .text(d => (d.x1 - d.x0) > 70 ? d.data.name.replace(/^(RFQ-CO-|IFB-CO-|IFB-|RFP-CO-)/, "") : "");
    leaf.append("text").attr("x", 5).attr("y", 27).attr("fill", "#06101f").style("font-size", "10px")
      .text(d => (d.x1 - d.x0) > 70 && (d.y1 - d.y0) > 32 ? compactEur(d.value) : "");
    svg.selectAll("g.cap").data(root.children).join("g").append("text")
      .attr("x", d => d.x0 + 4).attr("y", d => d.y0 + 13).attr("fill", css("--text"))
      .style("font-size", "11px").style("font-weight", "700").text(d => d.data.name);
  }

  function mountMap() {
    const LF = window.L;
    const el = $("#map"); if (!el || !LF) return;
    if (leafletMap) { try { leafletMap.remove(); } catch {} leafletMap = null; }
    leafletMap = LF.map(el, { worldCopyJump: true }).setView([50, 6], 4);
    const dark = state.theme === "dark";
    LF.tileLayer(`https://{s}.basemaps.cartocdn.com/${dark ? "dark_all" : "light_all"}/{z}/{x}/{y}{r}.png`,
      { attribution: "© OpenStreetMap, © CARTO", subdomains: "abcd", maxZoom: 19 }).addTo(leafletMap);
    (D.natoBodies ? D.natoBodies.items : []).forEach(b => {
      const m = LF.circleMarker([b.lat, b.lon], {
        radius: b.ncia ? 8 : 6, color: b.ncia ? "#d4af37" : "#2f6fed",
        fillColor: b.ncia ? "#d4af37" : "#2f6fed", fillOpacity: .85, weight: 2
      }).addTo(leafletMap);
      m.bindPopup(`<b>${esc(b.name)}</b><br>${esc(b.acronym || "")} · ${esc(b.city)}, ${esc(L(b.country))}`);
    });
    setTimeout(() => leafletMap && leafletMap.invalidateSize(), 80);
  }

  function mountGlobe() {
    const wrap = $("#three-wrap"); if (!wrap || typeof THREE === "undefined") return;
    const W = wrap.clientWidth, H = wrap.clientHeight;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, W / H, 0.1, 1000);
    camera.position.set(0, 1.5, 7);
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setarPixelRatio?.(1);
    renderer.setSize(W, H); renderer.setClearColor(0x05080f, 1);
    wrap.appendChild(renderer.domElement);
    const R = 2.4;
    const globe = new THREE.Mesh(new THREE.SphereGeometry(R, 48, 48),
      new THREE.MeshPhongMaterial({ color: 0x0d2747, emissive: 0x06101f, shininess: 12, transparent: true, opacity: .92 }));
    scene.add(globe);
    const wire = new THREE.LineSegments(new THREE.WireframeGeometry(new THREE.SphereGeometry(R + 0.01, 24, 18)),
      new THREE.LineBasicMaterial({ color: 0x2f6fed, transparent: true, opacity: .18 }));
    scene.add(wire);
    scene.add(new THREE.AmbientLight(0xffffff, .7));
    const dir = new THREE.DirectionalLight(0x9fc0ff, .9); dir.position.set(5, 3, 5); scene.add(dir);
    const toVec = (lat, lon, r) => {
      const phi = (90 - lat) * Math.PI / 180, th = (lon + 180) * Math.PI / 180;
      return new THREE.Vector3(-r * Math.sin(phi) * Math.cos(th), r * Math.cos(phi), r * Math.sin(phi) * Math.sin(th));
    };
    const group = new THREE.Group(); scene.add(group);
    (D.natoBodies ? D.natoBodies.items : []).forEach(b => {
      const p = toVec(b.lat, b.lon, R + 0.03);
      const dot = new THREE.Mesh(new THREE.SphereGeometry(b.ncia ? 0.07 : 0.05, 12, 12),
        new THREE.MeshBasicMaterial({ color: b.ncia ? 0xd4af37 : 0x21c7d6 }));
      dot.position.copy(p); group.add(dot);
      const stem = new THREE.Line(new THREE.BufferGeometry().setFromPoints([toVec(b.lat, b.lon, R), p]),
        new THREE.LineBasicMaterial({ color: b.ncia ? 0xd4af37 : 0x2f6fed, transparent: true, opacity: .6 }));
      group.add(stem);
    });
    let controls = null;
    if (THREE.OrbitControls) {
      controls = new THREE.OrbitControls(camera, renderer.domElement);
      controls.enableDamping = true; controls.dampingFactor = .08;
      controls.minDistance = 4; controls.maxDistance = 14; controls.autoRotate = true; controls.autoRotateSpeed = .5;
    }
    threeCtx = { renderer, raf: 0 };
    const onResize = () => { const w = wrap.clientWidth, h = wrap.clientHeight; camera.aspect = w / h; camera.updateProjectionMatrix(); renderer.setSize(w, h); };
    window.addEventListener("resize", onResize);
    (function loop() {
      threeCtx.raf = requestAnimationFrame(loop);
      if (controls) controls.update(); else { globe.rotation.y += .002; group.rotation.y += .002; wire.rotation.y += .002; }
      renderer.render(scene, camera);
    })();
  }

  /* ---------- Opportunities ---------- */
  function viewOpportunities() {
    const counts = { all: opps().length };
    CATS.forEach(c => counts[c] = opps().filter(o => o.category === c).length);
    const chips = [["all", t("all")], ...CATS.map(c => [c, catLabel(c)])]
      .map(([k, lbl]) => `<button class="chip ${state.oppFilter === k ? "active" : ""}" data-f="${k}">${esc(lbl)}<span class="c">${counts[k]}</span></button>`).join("");
    main.innerHTML = `<div class="view active">
      ${pageHead(t("oppsTitle"), t("oppsSub"), D.opportunities.length + " ·  ncia.nato.int")}
      <div class="filters">${chips}</div>
      <div class="cards" id="oppCards"></div></div>`;
    $(".filters").addEventListener("click", e => { const c = e.target.closest(".chip"); if (!c) return; state.oppFilter = c.dataset.f; viewOpportunities(); });
    renderOppCards();
  }
  function renderOppCards() {
    const q = state.search.toLowerCase();
    const list = opps().filter(o => state.oppFilter === "all" || o.category === state.oppFilter)
      .filter(o => !q || (L(o.title) + " " + o.reference + " " + L(o.description)).toLowerCase().includes(q));
    const box = $("#oppCards"); if (!box) return;
    if (!list.length) { box.innerHTML = `<div class="empty">${t("noData")}</div>`; return; }
    box.innerHTML = list.map(o => {
      const soon = isSoon(o.closing);
      return `<div class="card" data-id="${esc(o.id)}">
        <div class="ref">${esc(o.reference)}</div>
        <div class="ttl">${esc(L(o.title))}</div>
        <div class="meta">
          <span class="tagm m-${o.category}">${esc(catLabel(o.category))}</span>
          ${o.valueNum ? `<span class="val">${eur(o.valueNum)}</span>` : `<span class="val na">${t("na")}</span>`}
        </div>
        <div class="daterow">
          <span>${t("closing")}: <b class="${soon ? "closing-soon" : ""}">${esc(o.closing || t("na"))}</b></span>
          ${soon ? `<span class="closing-soon">● ${t("closingSoon")}</span>` : ""}
        </div></div>`;
    }).join("");
    $$(".card", box).forEach(c => c.addEventListener("click", () => openDrawer(c.dataset.id)));
  }

  /* ---------- Drawer ---------- */
  function openDrawer(id) {
    const o = opps().find(x => x.id === id); if (!o) return;
    const dr = $("#drawer");
    const field = (l, v) => `<div class="field"><div class="l">${l}</div><div class="v">${v || t("na")}</div></div>`;
    dr.innerHTML = `
      <div class="dh">
        <div><div class="ref" style="font-family:var(--mono);color:var(--accent-2);font-size:12px">${esc(o.reference)}</div>
        <div class="ttl">${esc(L(o.title))}</div></div>
        <button class="close" id="drawerClose">×</button>
      </div>
      <div class="db">
        <div class="fgrid">
          ${field(t("method"), `<span class="tagm m-${o.category}">${esc(L(o.method))}</span>`)}
          ${field(t("estValue"), o.valueNum ? `<b>${esc(eur(o.valueNum))}</b>` : (o.value ? esc(o.value) : t("na")))}
          ${field(t("oppRelease"), esc(o.oppRelease))}
          ${field(t("solRelease"), esc(o.solRelease))}
          ${field(t("closing"), `<span class="${isSoon(o.closing) ? "closing-soon" : ""}">${esc(o.closing) || t("na")}</span>`)}
          ${field(t("award"), esc(o.award))}
        </div>
        <div class="field"><div class="l">${t("description")}</div><div class="desc">${esc(L(o.description))}</div></div>
        <div class="field"><div class="l">${t("reference")}</div><div class="v"><span class="badge-soft">${esc(o.reference)}</span> · pg=${esc(o.pg)} ver=${esc(o.ver)}</div></div>
      </div>
      <div class="da">
        <a class="btn" href="${esc(o.pdfLocal)}" target="_blank" rel="noopener">📄 ${t("openPdf")}</a>
        <a class="btn sec" href="${esc(o.pdfUrl)}" target="_blank" rel="noopener">↗ ${t("officialSrc")}</a>
      </div>`;
    dr.classList.add("open"); dr.setAttribute("aria-hidden", "false"); $("#scrim").classList.add("open");
    $("#drawerClose").addEventListener("click", closeDrawer);
  }
  function closeDrawer() { $("#drawer").classList.remove("open"); $("#scrim").classList.remove("open"); }

  /* ---------- Cooperation Portal ---------- */
  function viewCoop() {
    const cp = D.cooperationPortal || {};
    main.innerHTML = `<div class="view active">
      ${pageHead(t("coopTitle"), t("coopSub"), "SharePoint")}
      <div class="note warn">${esc(L(cp.note))}</div>
      <div class="panel">
        <h3><span class="dot"></span>${t("coopTitle")}
          <a class="btn ghost" style="margin-left:auto" href="${esc(cp.sourceUrl)}" target="_blank" rel="noopener">↗ ${t("openPortal")}</a>
          <button class="btn sec" id="coopAdd">＋ ${t("addRow")}</button>
        </h3>
        <table class="tbl"><thead><tr>
          <th>${t("colName")}</th><th>${t("colVersion")}</th><th>${t("colModified")}</th><th>${t("colModBy")}</th><th style="width:120px">${t("actions")}</th>
        </tr></thead><tbody id="coopBody"></tbody></table>
      </div></div>`;
    $("#coopAdd").addEventListener("click", () => editCoop(-1));
    renderCoopBody();
  }
  function renderCoopBody() {
    const tb = $("#coopBody"); if (!tb) return;
    if (!coopItems.length) { tb.innerHTML = `<tr><td colspan="5" class="empty">${t("noData")}</td></tr>`; return; }
    tb.innerHTML = coopItems.map((it, i) => `<tr>
      <td>${it.url ? `<a href="${esc(it.url)}" target="_blank" rel="noopener">${esc(it.name)}</a>` : esc(it.name)}
        ${it.localCopy ? ` · <a href="${esc(it.localCopy)}" target="_blank" rel="noopener">local</a>` : ""}</td>
      <td><span class="mono">${esc(it.version || "")}</span></td>
      <td><span class="mono">${esc(it.modified || "")}</span></td>
      <td>${esc(it.modifiedBy || "")}</td>
      <td><div class="row-actions">
        <button class="iconbtn" data-edit="${i}" title="${t("edit")}">✎</button>
        <button class="iconbtn" data-del="${i}" title="${t("del")}">🗑</button>
      </div></td></tr>`).join("");
    $$("[data-edit]", tb).forEach(b => b.addEventListener("click", () => editCoop(+b.dataset.edit)));
    $$("[data-del]", tb).forEach(b => b.addEventListener("click", () => { if (confirm(t("confirmDel"))) { coopItems.splice(+b.dataset.del, 1); LS.set("ncia_coop", coopItems); renderCoopBody(); } }));
  }
  function editCoop(i) {
    const it = i < 0 ? { name: "", version: "", modified: "", modifiedBy: "", url: "" } : coopItems[i];
    const row = (lbl, key, ph = "") => `<label>${lbl}</label><input class="inp" data-k="${key}" value="${esc(it[key] || "")}" placeholder="${ph}">`;
    const dr = $("#drawer");
    dr.innerHTML = `<div class="dh"><div class="ttl">${i < 0 ? t("addRow") : t("edit")}</div><button class="close" id="drawerClose">×</button></div>
      <div class="db"><div class="formgrid">
        ${row(t("colName"), "name")}${row(t("colVersion"), "version")}${row(t("colModified"), "modified", "YYYY-MM-DD")}${row(t("colModBy"), "modifiedBy")}${row("URL", "url")}
      </div></div>
      <div class="da"><button class="btn" id="coopSave">${t("save")}</button><button class="btn sec" id="coopCancel">${t("cancel")}</button></div>`;
    dr.classList.add("open"); $("#scrim").classList.add("open");
    $("#drawerClose").onclick = $("#coopCancel").onclick = closeDrawer;
    $("#coopSave").onclick = () => {
      const obj = {}; $$("[data-k]", dr).forEach(inp => obj[inp.dataset.k] = inp.value.trim());
      if (i < 0) coopItems.push(obj); else coopItems[i] = { ...it, ...obj };
      LS.set("ncia_coop", coopItems); closeDrawer(); renderCoopBody();
    };
  }

  /* ---------- NISP ---------- */
  function viewNisp() {
    const n = D.nisp || {};
    const areas = (n.serviceAreas || []).map(a => `
      <div class="panel"><h3><span class="dot"></span>${esc(L(a.name))}</h3>
        <table class="tbl"><thead><tr><th style="width:170px">${t("standard")}</th><th>${t("title")}</th><th style="width:120px">${t("obligation")}</th></tr></thead>
        <tbody>${a.standards.map(s => `<tr><td><span class="mono">${esc(s.ref)}</span></td><td>${esc(L(s.title))}</td>
          <td><span class="obl ${s.obligation}">${s.obligation === "Mandatory" ? t("mandatory") : t("candidate")}</span></td></tr>`).join("")}</tbody></table>
      </div>`).join("");
    main.innerHTML = `<div class="view active">
      ${pageHead(t("nispTitle"), t("nispSub"), "ADatP-34 · " + (n.date || ""))}
      <div class="note">${esc(L(n.summary))}</div>
      <div class="panel"><h3><span class="dot"></span>${t("volumes")}</h3>
        <div class="grid3">
          <div class="comp-card"><h4>Volume 1</h4><p>${state.lang === "es" ? "Gestión / Introducción" : "Management / Introduction"}</p></div>
          <div class="comp-card"><h4>Volume 2</h4><p>${state.lang === "es" ? "Catálogo de Normas (Obligatorias y Candidatas)" : "Standards catalogue (Mandatory & Candidate)"}</p></div>
          <div class="comp-card"><h4>Volume 3</h4><p>${state.lang === "es" ? "Perfiles" : "Profiles"}</p></div>
        </div>
        <div style="margin-top:14px;display:flex;gap:10px;flex-wrap:wrap">
          <a class="btn sec" href="${esc(n.sourceUrl)}" target="_blank" rel="noopener">↗ ${t("openDoc")}</a>
          <span class="badge-soft">Baseline ${esc(n.baseline)}</span>
        </div>
        <div class="note warn" style="margin-top:12px">${t("parseHint")}</div>
      </div>
      ${areas}</div>`;
  }

  /* ---------- NAF ---------- */
  function viewNaf() {
    const n = D.naf || {};
    const comps = (n.components || []).map(c => `<div class="comp-card"><h4>${esc(L(c.name))}</h4><p>${esc(L(c.desc))}</p></div>`).join("");
    const rows = n.rows || [], cols = n.cols || [];
    const grid = `<div class="vp-grid"><table><thead><tr><th></th>${cols.map(c => `<th>${esc(c.code)}<br><small>${esc(L(c.name))}</small></th>`).join("")}</tr></thead>
      <tbody>${rows.map(r => `<tr><td class="rowh">${esc(r.code)} · ${esc(L(r.name))}</td>${cols.map(c => `<td><span class="cell">${esc(r.code)}${esc(c.code)}</span></td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
    const sample = (n.viewpointsSample || []).map(v => `<tr><td><span class="mono">${esc(v.id)}</span></td><td>${esc(L(v.name))}</td></tr>`).join("");
    main.innerHTML = `<div class="view active">
      ${pageHead(t("nafTitle"), t("nafSub"), "v" + (n.version || "4.1"))}
      <div class="note">${esc(L(n.summary))}<br><br><b>${state.lang === "es" ? "Gobernanza" : "Governance"}:</b> ${esc(L(n.governance))}</div>
      <div class="panel"><h3><span class="dot"></span>${t("components")}</h3><div class="grid3">${comps}</div></div>
      <div class="panel"><h3><span class="dot"></span>${t("vpGrid")}</h3><p style="color:var(--muted);font-size:12.5px;margin-top:0">${esc(L(n.gridNote))}</p>${grid}</div>
      <div class="grid2">
        <div class="panel"><h3><span class="dot"></span>${t("vpSample")}</h3><table class="tbl"><tbody>${sample}</tbody></table></div>
        <div class="panel"><h3><span class="dot"></span>${t("source")}</h3>
          <p style="color:var(--muted);font-size:13px">${esc(n.referenceUrl)}</p>
          <div style="display:flex;gap:10px;flex-wrap:wrap">
            <a class="btn" href="${esc(n.localCopy)}" target="_blank" rel="noopener">📄 ${t("localCopy")}</a>
            <a class="btn sec" href="${esc(n.sourceUrl)}" target="_blank" rel="noopener">↗ nato.int</a>
            <a class="btn ghost" href="${esc(n.referenceUrl)}" target="_blank" rel="noopener">${t("viewSource")}</a>
          </div></div>
      </div></div>`;
  }

  /* ---------- NATO Bodies ---------- */
  function viewBodies() {
    const b = D.natoBodies || {};
    const q = state.search.toLowerCase();
    const items = (b.items || []).filter(x => !q || (x.name + x.acronym + x.city + L(x.country)).toLowerCase().includes(q));
    main.innerHTML = `<div class="view active">
      ${pageHead(t("bodiesTitle"), t("bodiesSub"), (b.items || []).length + " · nato.int")}
      <div class="note">${esc(L(b.note))} · <a href="${esc(b.sourceUrl)}" target="_blank" rel="noopener">${t("viewSource")}</a></div>
      <div class="grid2">
        <div class="panel"><h3><span class="dot"></span>${t("mapTitle")}</h3><div id="map"></div></div>
        <div class="panel"><h3><span class="dot"></span>${t("org")}</h3>
          <div style="max-height:440px;overflow:auto"><table class="tbl"><thead><tr><th>${t("org")}</th><th>${t("city")}</th><th>${t("country")}</th></tr></thead>
          <tbody>${items.map(x => `<tr${x.ncia ? ' style="background:rgba(212,175,55,.06)"' : ""}><td><b>${esc(x.acronym || "")}</b> ${esc(x.name)}</td><td>${esc(x.city)}</td><td>${esc(L(x.country))}</td></tr>`).join("")}</tbody></table></div>
        </div></div></div>`;
    mountMap();
  }

  /* ---------- Official Texts ---------- */
  function viewTexts() {
    const o = D.officialTexts || {};
    const cats = {}; (o.categories || []).forEach(c => cats[c.key] = L(c.name));
    const rows = (o.items || []).map(it => `<tr>
      <td><a href="${esc(it.url)}" target="_blank" rel="noopener">${esc(L(it.title))}</a></td>
      <td><span class="badge-soft">${esc(cats[it.category] || it.category)}</span></td>
      <td><span class="mono">${esc(it.date || "")}</span></td></tr>`).join("");
    const chips = (o.categories || []).map(c => `<span class="chip">${esc(L(c.name))}</span>`).join("");
    main.innerHTML = `<div class="view active">
      ${pageHead(t("textsTitle"), t("textsSub"), "nato.int")}
      <div class="note">${esc(L(o.note))} · <a href="${esc(o.sourceUrl)}" target="_blank" rel="noopener">${t("viewSource")}</a></div>
      <div class="filters">${chips}</div>
      <div class="panel"><table class="tbl"><thead><tr><th>${t("title")}</th><th style="width:240px">${t("category")}</th><th style="width:120px">${t("date")}</th></tr></thead><tbody>${rows}</tbody></table></div>
      </div>`;
  }

  /* ---------- OSINT ---------- */
  function viewOsint() {
    const o = D.osint || {};
    main.innerHTML = `<div class="view active">
      ${pageHead(t("osintTitle"), t("osintSub"), o.query || "")}
      <div class="note">${esc(L(o.note))}</div>
      <div class="panel">
        <h3><span class="dot"></span><span class="mono">${esc(o.query)}</span>
          <a class="btn ghost" style="margin-left:auto" href="${esc(o.googleUrl)}" target="_blank" rel="noopener">↗ ${t("runGoogle")}</a>
          <button class="btn sec" id="osintAdd">＋ ${t("addRow")}</button>
        </h3>
        <table class="tbl"><thead><tr><th>${t("title")}</th><th style="width:130px">${t("category")}</th><th style="width:100px">${t("status")}</th><th style="width:90px">${t("link")}</th></tr></thead>
        <tbody id="osintBody"></tbody></table>
      </div></div>`;
    $("#osintAdd").addEventListener("click", addOsint);
    renderOsintBody();
  }
  function allOsint() { return [...(D.osint ? D.osint.items : []), ...osintExtra]; }
  function renderOsintBody() {
    const tb = $("#osintBody"); if (!tb) return;
    const q = state.search.toLowerCase();
    const list = allOsint().filter(it => !q || (L(it.title) + it.url + (it.category || "")).toLowerCase().includes(q));
    tb.innerHTML = list.map(it => `<tr>
      <td>${esc(L(it.title))}<br><span class="mono" style="font-size:11px;color:var(--faint)">${esc(it.url)}</span></td>
      <td><span class="badge-soft">${esc(it.category || "")}</span></td>
      <td><span class="st ${it.status === "moved" ? "moved" : "ok"}">${esc(it.status || "ok")}</span></td>
      <td><a class="btn ghost" href="${esc(it.url)}" target="_blank" rel="noopener">${t("open")}</a></td></tr>`).join("");
  }
  function addOsint() {
    const dr = $("#drawer");
    dr.innerHTML = `<div class="dh"><div class="ttl">${t("addRow")}</div><button class="close" id="drawerClose">×</button></div>
      <div class="db"><div class="formgrid">
        <label>${t("title")}</label><input class="inp" id="oTitle">
        <label>${t("category")}</label><input class="inp" id="oCat" value="OSINT">
        <label>URL</label><input class="inp" id="oUrl" placeholder="https://...">
      </div></div>
      <div class="da"><button class="btn" id="oSave">${t("save")}</button><button class="btn sec" id="oCancel">${t("cancel")}</button></div>`;
    dr.classList.add("open"); $("#scrim").classList.add("open");
    $("#drawerClose").onclick = $("#oCancel").onclick = closeDrawer;
    $("#oSave").onclick = () => {
      const ti = $("#oTitle").value.trim(); const u = $("#oUrl").value.trim();
      if (!ti || !u) return;
      osintExtra.push({ title: { en: ti, es: ti }, category: $("#oCat").value.trim() || "OSINT", url: u, status: "ok" });
      LS.set("ncia_osint_extra", osintExtra); closeDrawer(); renderHeaderChrome(); renderOsintBody();
    };
  }

  /* ---------- Configuration ---------- */
  function viewConfig() {
    main.innerHTML = `<div class="view active">
      ${pageHead(t("configTitle"), t("configSub"), "")}
      <div class="grid2">
        <div class="panel"><h3><span class="dot"></span>${t("language")}</h3>
          <div style="display:flex;gap:8px"><button class="chip ${state.lang === "es" ? "active" : ""}" data-lang="es">Español</button><button class="chip ${state.lang === "en" ? "active" : ""}" data-lang="en">English</button></div>
        </div>
        <div class="panel"><h3><span class="dot"></span>${t("appearance")}</h3>
          <div style="display:flex;gap:8px"><button class="chip ${state.theme === "dark" ? "active" : ""}" data-th="dark">${t("dark")}</button><button class="chip ${state.theme === "light" ? "active" : ""}" data-th="light">${t("light")}</button></div>
        </div>
      </div>
      <div class="panel">
        <h3><span class="dot"></span>${t("links")}<button class="btn sec" style="margin-left:auto" id="linkAdd">＋ ${t("addLink")}</button></h3>
        <table class="tbl"><thead><tr><th style="width:280px">${t("label")}</th><th>URL / ${t("note")}</th><th style="width:120px">${t("actions")}</th></tr></thead>
        <tbody id="linkBody"></tbody></table>
      </div></div>`;
    $$("[data-lang]").forEach(b => b.onclick = () => { state.lang = b.dataset.lang; LS.set("ncia_lang", state.lang); rerender(); });
    $$("[data-th]").forEach(b => b.onclick = () => { state.theme = b.dataset.th; LS.set("ncia_theme", state.theme); rerender(); });
    $("#linkAdd").onclick = () => editLink(-1);
    renderLinkBody();
  }
  function renderLinkBody() {
    const tb = $("#linkBody"); if (!tb) return;
    tb.innerHTML = configLinks.map((l, i) => `<tr>
      <td><b>${esc(L(l.label))}</b></td>
      <td><a href="${esc(l.url)}" target="_blank" rel="noopener" class="mono" style="font-size:11.5px">${esc(l.url.slice(0, 90))}${l.url.length > 90 ? "…" : ""}</a>
        ${l.note ? `<br><span style="color:var(--muted);font-size:11.5px">${esc(L(l.note))}</span>` : ""}
        ${l.localCopy ? `<br><a href="${esc(l.localCopy)}" target="_blank" rel="noopener" style="font-size:11.5px">📄 ${t("localCopy")}</a>` : ""}</td>
      <td><div class="row-actions">
        <button class="iconbtn" data-edit="${i}">✎</button>
        <button class="iconbtn" data-del="${i}">🗑</button></div></td></tr>`).join("");
    $$("[data-edit]", tb).forEach(b => b.onclick = () => editLink(+b.dataset.edit));
    $$("[data-del]", tb).forEach(b => b.onclick = () => { if (confirm(t("confirmDel"))) { configLinks.splice(+b.dataset.del, 1); LS.set("ncia_config", configLinks); renderLinkBody(); } });
  }
  function editLink(i) {
    const l = i < 0 ? { label: { en: "", es: "" }, url: "" } : configLinks[i];
    const dr = $("#drawer");
    dr.innerHTML = `<div class="dh"><div class="ttl">${i < 0 ? t("addLink") : t("edit")}</div><button class="close" id="drawerClose">×</button></div>
      <div class="db"><div class="formgrid">
        <label>${t("label")} (ES)</label><input class="inp" id="lEs" value="${esc(L(l.label) && l.label.es || "")}">
        <label>${t("label")} (EN)</label><input class="inp" id="lEn" value="${esc(l.label && l.label.en || "")}">
        <label>URL</label><textarea class="inp" id="lUrl">${esc(l.url || "")}</textarea>
      </div></div>
      <div class="da"><button class="btn" id="lSave">${t("save")}</button><button class="btn sec" id="lCancel">${t("cancel")}</button></div>`;
    dr.classList.add("open"); $("#scrim").classList.add("open");
    $("#drawerClose").onclick = $("#lCancel").onclick = closeDrawer;
    $("#lSave").onclick = () => {
      const es = $("#lEs").value.trim(), en = $("#lEn").value.trim(), url = $("#lUrl").value.trim();
      const obj = { id: l.id || ("link-" + Date.now()), label: { es: es || en, en: en || es }, url };
      if (i < 0) configLinks.push(obj); else configLinks[i] = { ...l, ...obj };
      LS.set("ncia_config", configLinks); closeDrawer(); renderLinkBody();
    };
  }

  /* ---------- shared building blocks ---------- */
  function injectStyles() {
    if ($("#dynStyles")) return;
    const s = document.createElement("style"); s.id = "dynStyles";
    s.textContent = `
    .acc{display:flex;flex-direction:column;gap:10px}
    .acc-item{border:1px solid var(--border);border-radius:var(--r);background:linear-gradient(180deg,var(--panel),var(--panel2));overflow:hidden}
    .acc-head{display:flex;align-items:center;gap:12px;padding:14px 16px;cursor:pointer;user-select:none}
    .acc-head:hover{background:var(--panel2)}
    .acc-head .ix{width:30px;height:30px;border-radius:8px;display:grid;place-items:center;background:var(--panel2);border:1px solid var(--border2);color:var(--accent);font-weight:800;flex:none}
    .acc-head h4{margin:0;font-size:14.5px;flex:1}
    .acc-head .chev{transition:.2s;color:var(--muted)}
    .acc-item.open .chev{transform:rotate(90deg)}
    .acc-body{max-height:0;overflow:hidden;transition:max-height .3s ease;padding:0 16px}
    .acc-item.open .acc-body{max-height:1400px;padding:0 16px 16px}
    .ent{display:flex;gap:12px;padding:11px 0;border-top:1px dashed var(--border)}
    .ent:first-child{border-top:none}
    .ent .ac{font-family:var(--mono);font-size:11.5px;color:var(--accent-2);min-width:88px;font-weight:700}
    .ent .nm{font-weight:650;font-size:13.5px}
    .ent .ds{color:var(--muted);font-size:12.5px;margin-top:2px}
    .ent .lc{font-size:11.5px;color:var(--faint);margin-top:3px}
    .hero{background:linear-gradient(135deg,rgba(47,111,237,.16),rgba(33,199,214,.06));border:1px solid var(--border2);border-radius:14px;padding:22px 24px;margin-bottom:18px;position:relative;overflow:hidden}
    .hero::after{content:"";position:absolute;right:-40px;top:-40px;width:200px;height:200px;background:radial-gradient(circle,rgba(47,111,237,.25),transparent 70%)}
    .hero h2{margin:0 0 8px;font-size:19px}
    .hero p{margin:0;color:var(--text);opacity:.9;font-size:14px;line-height:1.6;max-width:80ch}
    .sec-list{display:flex;flex-direction:column;gap:14px}
    .sec{display:grid;grid-template-columns:36px 1fr;gap:14px;padding:16px;border:1px solid var(--border);border-radius:var(--r);background:linear-gradient(180deg,var(--panel),var(--panel2))}
    .sec .num{width:32px;height:32px;border-radius:9px;display:grid;place-items:center;background:rgba(47,111,237,.14);color:var(--accent);font-weight:800;border:1px solid var(--border2)}
    .sec h4{margin:0 0 6px;font-size:15px}
    .sec p{margin:0;color:var(--muted);font-size:13.5px;line-height:1.6}
    .tiers{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:14px;margin-bottom:6px}
    .tier-c{border:1px solid var(--border);border-radius:var(--r);padding:16px;background:linear-gradient(180deg,var(--panel),var(--panel2));position:relative}
    .tier-c .tn{font-size:30px;font-weight:800;color:var(--accent)}
    .tier-c.t1{border-top:3px solid var(--danger)}.tier-c.t2{border-top:3px solid var(--warn)}.tier-c.t3{border-top:3px solid var(--accent-2)}
    .tier-c .rd{font-family:var(--mono);font-size:13px;color:var(--text)}
    .tier-c .lb{font-size:12.5px;color:var(--muted);margin-top:4px}
    .news-card{border:1px solid var(--border);border-radius:14px;overflow:hidden;background:linear-gradient(180deg,var(--panel),var(--panel2));margin-bottom:16px}
    .news-card .nb{padding:18px 20px}
    .news-card .tagline{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:10px;align-items:center}
    .news-card .date{font-family:var(--mono);font-size:12px;color:var(--accent-2)}
    .news-card .tg{font-size:10.5px;font-weight:700;padding:2px 8px;border-radius:20px;background:var(--panel2);border:1px solid var(--border2);color:var(--muted)}
    .news-card h2{margin:0 0 8px;font-size:18px}
    .news-card .loc{font-size:12.5px;color:var(--muted);margin-bottom:10px}
    .news-card .sum{font-size:14px;line-height:1.65;font-weight:550}
    .news-card .bd{font-size:13.5px;line-height:1.65;color:var(--muted);margin-top:10px}
    .mem-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:10px}
    .mem{border:1px solid var(--border);border-radius:10px;padding:11px 12px;background:var(--panel2);display:flex;flex-direction:column;gap:3px}
    .mem.founder{border-color:var(--gold);background:rgba(212,175,55,.07)}
    .mem .mn{font-weight:650;font-size:13px}
    .mem .my{font-family:var(--mono);font-size:12px;color:var(--accent-2)}
    .mem .mf{font-size:10px;color:var(--gold);font-weight:700}
    .cis-grid{display:grid;grid-template-columns:1fr 1fr;gap:18px}
    @media(max-width:1100px){.cis-grid{grid-template-columns:1fr}.sec{grid-template-columns:1fr}}
    .lvlsel{height:30px;border-radius:6px;border:1px solid var(--border2);background:var(--panel);color:var(--text);font-family:var(--mono);font-weight:700}
    .gapcell{font-weight:800;font-family:var(--mono)}
    .gap0{color:var(--ok)}.gap1{color:var(--warn)}.gap2{color:#ff8c42}.gap3{color:var(--danger)}
    .mscale{display:flex;flex-wrap:wrap;gap:8px}
    .mscale .ml{font-size:11.5px;border:1px solid var(--border2);border-radius:20px;padding:3px 10px;background:var(--panel2)}
    .mscale .ml b{color:var(--accent)}
    `;
    document.head.appendChild(s);
  }

  function accordion(items, render, openFirst = true) {
    const html = `<div class="acc">${items.map((it, i) => `
      <div class="acc-item ${openFirst && i === 0 ? "open" : ""}">
        <div class="acc-head"><div class="ix">${it.ix || (i + 1)}</div><h4>${esc(it.head)}</h4>
          <svg class="chev" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 6l6 6-6 6"/></svg></div>
        <div class="acc-body">${it.body}</div>
      </div>`).join("")}</div>`;
    return html;
  }
  function wireAccordion(scope) {
    $$(".acc-head", scope).forEach(h => h.addEventListener("click", () => h.parentElement.classList.toggle("open")));
  }
  function sectionList(sections) {
    return `<div class="sec-list">${sections.map((s, i) => `<div class="sec"><div class="num">${i + 1}</div><div><h4>${esc(L(s.title))}</h4><p>${esc(L(s.body))}</p></div></div>`).join("")}</div>`;
  }

  /* ---------- News ---------- */
  function viewNews() {
    const n = D.news || { items: [] };
    main.innerHTML = `<div class="view active">
      ${pageHead(t("navNews"), n.sourceLabel || "NCIA", "")}
      ${n.items.map(it => `<div class="news-card"><div class="nb">
        <div class="tagline"><span class="date">${esc(it.date)}</span>${(it.tags || []).map(tg => `<span class="tg">${esc(tg)}</span>`).join("")}</div>
        <h2>${esc(L(it.title))}</h2>
        <div class="loc">📍 ${esc(L(it.location))}</div>
        <div class="sum">${esc(L(it.summary))}</div>
        <div class="bd">${esc(L(it.body))}</div>
      </div></div>`).join("")}
    </div>`;
  }

  /* ---------- NATO Purpose ---------- */
  function viewPurpose() {
    const p = D.natoPurpose || {};
    main.innerHTML = `<div class="view active">
      ${pageHead(t("navPurpose"), "nato.int", (state.lang === "es" ? "Act. " : "Upd. ") + (p.updated || ""))}
      <div class="hero"><h2>${state.lang === "es" ? "Propósito" : "Purpose"}</h2><p>${esc(L(p.intro))}</p></div>
      ${sectionList(p.sections || [])}
      <div class="note" style="margin-top:16px"><a href="${esc(p.sourceUrl)}" target="_blank" rel="noopener">${t("viewSource")} ↗</a></div>
    </div>`;
  }

  /* ---------- NATO Structure (accordion) ---------- */
  function viewStructure() {
    const s = D.natoStructure || { groups: [] };
    const items = s.groups.map(g => ({
      head: L(g.name) + "  ·  " + g.items.length,
      ix: (g.items.length),
      body: g.items.map(it => `<div class="ent"><div class="ac">${esc(it.acronym || "")}</div><div><div class="nm">${esc(it.name)}</div><div class="ds">${esc(L(it.desc))}</div></div></div>`).join("")
    }));
    main.innerHTML = `<div class="view active">
      ${pageHead(t("navStructure"), "nato.int", "")}
      <div class="note">${esc(L(s.note))} · <a href="${esc(s.sourceUrl)}" target="_blank" rel="noopener">${t("viewSource")}</a></div>
      ${accordion(items)}
    </div>`;
    wireAccordion(main);
  }

  /* ---------- Military Command Structure ---------- */
  function viewMilcom() {
    const m = D.militaryCommand || { tiers: [], assets: [] };
    const entHtml = e => `<div class="ent"><div class="ac">${esc(e.acronym || "")}</div><div>
      <div class="nm">${esc(e.name)}</div><div class="ds">${esc(L(e.desc))}</div>
      <div class="lc">📍 ${esc(e.location || "")}${e.web ? ` · <a href="https://${esc(e.web)}" target="_blank" rel="noopener">${esc(e.web)}</a>` : ""}</div></div></div>`;
    const items = m.tiers.map((tr, i) => ({ head: L(tr.name), ix: ["S", "O", "T"][i] || (i + 1), body: tr.entities.map(entHtml).join("") }));
    items.push({ head: t("associatedAssets"), ix: "★", body: (m.assets || []).map(entHtml).join("") });
    main.innerHTML = `<div class="view active">
      ${pageHead(t("navMilcom"), "ACO / SHAPE", "")}
      <div class="hero"><h2>ACO</h2><p>${esc(L(m.intro))}</p></div>
      ${accordion(items)}
    </div>`;
    wireAccordion(main);
  }

  /* ---------- NATO Force Model ---------- */
  function viewForce() {
    const f = D.forceModel || { tiers: [], sections: [] };
    const tiers = `<div class="tiers">${(f.tiers || []).map(tr => `<div class="tier-c t${tr.tier}"><div class="tn">T${tr.tier}</div><div class="rd">${esc(tr.readiness)} ${state.lang === "es" ? "días" : "days"}</div><div class="lb">${esc(L(tr.name))}</div></div>`).join("")}</div>`;
    const items = (f.sections || []).map(s => ({ head: L(s.title), ix: "▸", body: `<p style="color:var(--muted);font-size:13.5px;line-height:1.6;margin:0">${esc(L(s.body))}</p>` }));
    main.innerHTML = `<div class="view active">
      ${pageHead(t("navForce"), "nato.int", "")}
      <div class="hero"><h2>NATO Force Model</h2><p>${esc(L(f.intro))}</p></div>
      <div class="panel"><h3><span class="dot"></span>${state.lang === "es" ? "Sistema de disponibilidad de tres niveles" : "Three-tier readiness system"}</h3>${tiers}</div>
      ${accordion(items)}
    </div>`;
    wireAccordion(main);
  }

  /* ---------- Capability Development ---------- */
  function viewCapdev() {
    const c = D.capabilityDevelopment || { sections: [] };
    const items = (c.sections || []).map(s => ({ head: L(s.title), ix: "▸", body: `<p style="color:var(--muted);font-size:13.5px;line-height:1.65;margin:0">${esc(L(s.body))}</p>` }));
    main.innerHTML = `<div class="view active">
      ${pageHead(t("navCapdev"), "nato.int", (state.lang === "es" ? "Act. " : "Upd. ") + (c.updated || ""))}
      <div class="hero"><h2>${state.lang === "es" ? "Desarrollo de capacidades" : "Capability development"}</h2><p>${esc(L(c.intro))}</p></div>
      ${accordion(items)}
      <div class="note" style="margin-top:16px"><a href="${esc(c.sourceUrl)}" target="_blank" rel="noopener">${t("viewSource")} ↗</a></div>
    </div>`;
    wireAccordion(main);
  }

  /* ---------- Member Countries ---------- */
  function viewMembers() {
    const m = D.members || { countries: [], rounds: [], history: [] };
    const q = state.search.toLowerCase();
    const countries = (m.countries || []).filter(c => !q || L(c.name).toLowerCase().includes(q));
    const founders = (m.countries || []).filter(c => c.founder).length;
    main.innerHTML = `<div class="view active">
      ${pageHead(t("navMembers"), "nato.int", (m.total || 32) + " ·  Art. 10")}
      <div class="kpis">
        <div class="kpi accent"><div class="k-label">${t("totalMembers")}</div><div class="k-val">${m.total || 32}</div></div>
        <div class="kpi"><div class="k-label">${t("foundingMembers")}</div><div class="k-val">${founders}</div><div class="k-sub">1949</div></div>
        <div class="kpi"><div class="k-label">${t("rounds")}</div><div class="k-val">${(m.rounds || []).length}</div></div>
      </div>
      <div class="note">${esc(L(m.note))} · <a href="${esc(m.sourceUrl)}" target="_blank" rel="noopener">${t("viewSource")}</a></div>
      <div class="cis-grid">
        <div class="panel"><h3><span class="dot"></span>${t("membersByRound")}</h3><div class="chartbox"><canvas id="cMembers"></canvas></div></div>
        <div class="panel"><h3><span class="dot"></span>${t("mapTitle")}</h3><div id="map"></div></div>
      </div>
      <div class="panel"><h3><span class="dot"></span>${t("navMembers")}</h3><div class="mem-grid">
        ${countries.sort((a, b) => a.year - b.year || L(a.name).localeCompare(L(b.name))).map(c => `<div class="mem ${c.founder ? "founder" : ""}"><div class="mn">${esc(L(c.name))}</div><div class="my">${c.year}</div>${c.founder ? `<div class="mf">★ ${t("foundingMember")}</div>` : ""}</div>`).join("")}
      </div></div>
      <div class="panel"><h3><span class="dot"></span>${state.lang === "es" ? "Historia de las ampliaciones" : "Enlargement history"}</h3>
        ${accordion((m.history || []).map(h => ({ head: L(h.title), ix: "▸", body: `<p style="color:var(--muted);font-size:13.5px;line-height:1.6;margin:0">${esc(L(h.body))}</p>` })), false)}
      </div>
    </div>`;
    wireAccordion(main);
    // chart: accessions per round
    if (typeof Chart !== "undefined" && $("#cMembers")) {
      Chart.defaults.color = css("--muted");
      charts.push(new Chart($("#cMembers"), {
        type: "bar",
        data: { labels: (m.rounds || []).map(r => r.year), datasets: [{ data: (m.rounds || []).map(r => r.countries.length), backgroundColor: "#2f6fed", borderRadius: 5 }] },
        options: { maintainAspectRatio: false, plugins: { legend: { display: false }, tooltip: { callbacks: { label: c => (m.rounds[c.dataIndex].countries.join(", ")) } } }, scales: { y: { grid: { color: css("--border") }, ticks: { precision: 0 } }, x: { grid: { display: false } } } }
      }));
    }
    // map of capitals
    const el = $("#map"); const LF = window.L;
    if (el && LF) {
      leafletMap = LF.map(el).setView([54, 12], 3);
      const dark = state.theme === "dark";
      LF.tileLayer(`https://{s}.basemaps.cartocdn.com/${dark ? "dark_all" : "light_all"}/{z}/{x}/{y}{r}.png`, { attribution: "© OpenStreetMap, © CARTO", subdomains: "abcd" }).addTo(leafletMap);
      (m.countries || []).forEach(c => {
        LF.circleMarker([c.lat, c.lon], { radius: 6, color: c.founder ? "#d4af37" : "#2f6fed", fillColor: c.founder ? "#d4af37" : "#2f6fed", fillOpacity: .85, weight: 2 })
          .addTo(leafletMap).bindPopup(`<b>${esc(L(c.name))}</b><br>${t("accessionYear")}: ${c.year}${c.founder ? " ★" : ""}`);
      });
      setTimeout(() => leafletMap && leafletMap.invalidateSize(), 80);
    }
  }

  /* ---------- CIS Security Capability Assessment (GRC) ---------- */
  function cisTargetFor(ctrl) { return ctrl.targetByClass[cisClass] ?? ctrl.base ?? 3; }
  function viewCis() {
    const a = D.cisAssessment || {};
    const ctrls = cisControls();
    const classChips = (a.classifications || []).map(c => `<button class="chip ${cisClass === c.code ? "active" : ""}" data-cls="${c.code}">${c.code}<span class="c">${L(c.name)}</span></button>`).join("");
    const scale = (a.maturityLevels || []).map(l => `<span class="ml"><b>${l.level}</b> ${esc(L(l.name))}</span>`).join("");
    // gap table rows
    const rows = ctrls.map(c => {
      const tg = cisTargetFor(c), cur = cisCurrent[c.id] ?? c.current, gap = Math.max(0, tg - cur);
      const opts = [1, 2, 3, 4, 5].map(v => `<option value="${v}" ${v === cur ? "selected" : ""}>${v}</option>`).join("");
      return `<tr>
        <td><b>${esc(L(c.domainName))}</b><br><span style="font-size:12px">${esc(L(c.title))}</span></td>
        <td><span class="mono" style="font-size:11px">${esc(c.ref)}</span><br><span style="font-size:11px;color:var(--muted)">${esc(L(c.ajp6))}</span></td>
        <td><span class="badge-soft">${esc(c.dimension)}</span></td>
        <td style="text-align:center"><b class="mono">${tg}</b></td>
        <td style="text-align:center"><select class="lvlsel" data-ctrl="${esc(c.id)}">${opts}</select></td>
        <td style="text-align:center"><span class="gapcell gap${Math.min(gap,3)}">${gap === 0 ? "✓" : "+" + gap}</span></td>
        <td style="font-size:12px;color:var(--muted)">${esc(L(c.mitigation))}</td>
      </tr>`;
    }).join("");
    const avgGap = (ctrls.reduce((s, c) => s + Math.max(0, cisTargetFor(c) - (cisCurrent[c.id] ?? c.current)), 0) / ctrls.length).toFixed(2);
    const below = ctrls.filter(c => (cisCurrent[c.id] ?? c.current) < cisTargetFor(c)).length;
    main.innerHTML = `<div class="view active">
      ${pageHead(t("navCis"), a.refs ? a.refs.ajp6.split("—")[0].trim() + " × AC/322-D/0048-REV3" : "", "GRC")}
      <div class="note">${esc(L(a.note))}</div>
      <div class="panel"><h3><span class="dot"></span>${t("classification")}<button class="btn sec" style="margin-left:auto" id="cisReset">↺ ${t("reset")}</button></h3>
        <div class="filters" id="cisClass">${classChips}</div>
        <div class="mscale">${scale}</div>
      </div>
      <div class="kpis">
        <div class="kpi accent"><div class="k-label">${t("avgGap")}</div><div class="k-val">${avgGap}</div><div class="k-sub">0 = ${state.lang === "es" ? "objetivo alcanzado" : "target met"}</div></div>
        <div class="kpi"><div class="k-label">${t("belowTarget")}</div><div class="k-val" style="color:var(--danger)">${below}/${ctrls.length}</div></div>
        <div class="kpi"><div class="k-label">${t("classification")}</div><div class="k-val">${cisClass}</div></div>
      </div>
      <div class="cis-grid">
        <div class="panel"><h3><span class="dot"></span>${t("roadmap")} — ${t("targetVsCurrent")}</h3><div class="chartbox tall"><canvas id="cisRadar"></canvas></div></div>
        <div class="panel"><h3><span class="dot"></span>${t("dimension")}</h3><div class="chartbox tall"><canvas id="cisDim"></canvas></div></div>
      </div>
      <div class="panel"><h3><span class="dot"></span>Gap Analysis (AJP-6 × AC/322-D/0048)</h3>
        <div style="overflow:auto"><table class="tbl"><thead><tr>
          <th>${t("domain")} / ${t("control")}</th><th>${t("refControl")} / ${t("ajp6cap")}</th><th>${t("dimension")}</th>
          <th style="text-align:center">${t("targetMaturity")}</th><th style="text-align:center">${t("currentMaturity")}</th><th style="text-align:center">${t("gap")}</th><th>${t("mitigation")}</th>
        </tr></thead><tbody>${rows}</tbody></table></div>
      </div>
    </div>`;
    $$("#cisClass [data-cls]").forEach(b => b.onclick = () => { cisClass = b.dataset.cls; LS.set("ncia_cis_class", cisClass); viewCis(); });
    $("#cisReset").onclick = () => { cisCurrent = {}; cisControls().forEach(c => cisCurrent[c.id] = c.current); LS.set("ncia_cis_current", cisCurrent); viewCis(); };
    $$("[data-ctrl]").forEach(sel => sel.onchange = () => { cisCurrent[sel.dataset.ctrl] = +sel.value; LS.set("ncia_cis_current", cisCurrent); viewCis(); });
    mountCisCharts();
  }
  function mountCisCharts() {
    if (typeof Chart === "undefined") return;
    const a = D.cisAssessment || {};
    Chart.defaults.color = css("--muted");
    // radar by domain
    const domains = a.domains || [];
    const labels = domains.map(d => L(d.name).replace(/ &.*/, "").slice(0, 18));
    const tgt = domains.map(d => d.controls.reduce((s, c) => s + cisTargetFor(c), 0) / d.controls.length);
    const cur = domains.map(d => d.controls.reduce((s, c) => s + (cisCurrent[c.id] ?? c.current), 0) / d.controls.length);
    if ($("#cisRadar")) charts.push(new Chart($("#cisRadar"), {
      type: "radar",
      data: { labels, datasets: [
        { label: t("targetMaturity"), data: tgt, borderColor: "#d4af37", backgroundColor: "rgba(212,175,55,.15)", borderWidth: 2, pointBackgroundColor: "#d4af37" },
        { label: t("currentMaturity"), data: cur, borderColor: "#2f6fed", backgroundColor: "rgba(47,111,237,.18)", borderWidth: 2, pointBackgroundColor: "#2f6fed" }
      ] },
      options: { maintainAspectRatio: false, scales: { r: { min: 0, max: 5, ticks: { stepSize: 1, backdropColor: "transparent" }, grid: { color: css("--border") }, angleLines: { color: css("--border") }, pointLabels: { font: { size: 10 } } } }, plugins: { legend: { position: "bottom" } } }
    }));
    // dimension bar (DOTMLPF-I): avg gap per dimension
    const dims = a.dimensions || [];
    const ctrls = cisControls();
    const dimGap = dims.map(d => {
      const cs = ctrls.filter(c => c.dimension === d.code);
      if (!cs.length) return 0;
      return cs.reduce((s, c) => s + Math.max(0, cisTargetFor(c) - (cisCurrent[c.id] ?? c.current)), 0) / cs.length;
    });
    if ($("#cisDim")) charts.push(new Chart($("#cisDim"), {
      type: "bar",
      data: { labels: dims.map(d => d.code), datasets: [{ label: t("gap"), data: dimGap, backgroundColor: dimGap.map(g => g >= 2 ? "#e5484d" : g >= 1 ? "#d29922" : "#3fb950"), borderRadius: 5 }] },
      options: { maintainAspectRatio: false, plugins: { legend: { display: false }, tooltip: { callbacks: { title: c => L(dims[c[0].dataIndex].name) } } }, scales: { y: { min: 0, max: 4, grid: { color: css("--border") } }, x: { grid: { display: false } } } }
    }));
  }

  /* ---------- Acronyms ---------- */
  function viewAcronyms() {
    const g = D.acronyms || { items: [], primarySources: [] };
    const srcMap = {}; (g.primarySources || []).forEach(s => srcMap[s.id] = s);
    const q = state.search.toLowerCase();
    const items = (g.items || []).filter(it => !q || (it.acronym + " " + it.term + " " + (it.definition || "")).toLowerCase().includes(q));
    const rows = items.map(it => {
      const src = srcMap[it.sourceId] || {};
      return `<tr>
        <td><b class="mono">${esc(it.acronym)}</b></td>
        <td>${esc(it.term)}</td>
        <td style="font-size:12.5px">${esc(it.definition || "")} ${it.verbatim ? '<span class="st ok" title="verbatim">“”</span>' : ""}</td>
        <td><a href="${esc(it.sourceUrl || src.url || "#")}" target="_blank" rel="noopener">${esc(src.name || it.sourceId || "—")}</a></td>
        <td style="font-size:12px;color:var(--muted)">${esc(L(it.description))}</td>
      </tr>`;
    }).join("");
    main.innerHTML = `<div class="view active">
      ${pageHead("Acronyms", state.lang === "es" ? "Glosario de acrónimos OTAN/NCIA" : "NATO/NCIA acronym glossary", (g.items || []).length + "")}
      <div class="note">${esc(L(g.note))}</div>
      <div class="panel"><div style="overflow:auto"><table class="tbl"><thead><tr>
        <th style="width:90px">Acronym</th><th style="width:220px">Term</th><th>Definition</th><th style="width:200px">Primary Source</th><th>Description</th>
      </tr></thead><tbody>${rows || `<tr><td colspan="5" class="empty">${t("noData")}</td></tr>`}</tbody></table></div></div>
    </div>`;
  }

  /* =====================================================================
   * ROUTER
   * ===================================================================== */
  const VIEWS = {
    dashboard: viewDashboard, news: viewNews, opportunities: viewOpportunities, coop: viewCoop, cis: viewCis,
    nisp: viewNisp, naf: viewNaf, osint: viewOsint, acronyms: viewAcronyms,
    purpose: viewPurpose, structure: viewStructure, milcom: viewMilcom, force: viewForce,
    capdev: viewCapdev, members: viewMembers, bodies: viewBodies, texts: viewTexts, config: viewConfig
  };
  function navigate(view) {
    teardown(); closeDrawer();
    state.view = view;
    $$(".nav-item").forEach(n => n.classList.toggle("active", n.dataset.view === view));
    (VIEWS[view] || viewDashboard)();
  }
  function rerender() { renderHeaderChrome(); navigate(state.view); }

  function onSearch() {
    if (state.view === "opportunities") renderOppCards();
    else if (state.view === "osint") renderOsintBody();
    else if (state.view === "bodies") { teardown(); viewBodies(); }
    else if (state.view === "members") { teardown(); viewMembers(); }
    else if (state.view === "acronyms") viewAcronyms();
  }

  /* ---------- init ---------- */
  function init() {
    injectStyles();
    renderHeaderChrome();
    $$(".nav-item").forEach(n => n.addEventListener("click", () => navigate(n.dataset.view)));
    $("#scrim").addEventListener("click", closeDrawer);
    $("#themeBtn").addEventListener("click", () => { state.theme = state.theme === "dark" ? "light" : "dark"; LS.set("ncia_theme", state.theme); rerender(); });
    $("#langBtn").addEventListener("click", () => { state.lang = state.lang === "es" ? "en" : "es"; LS.set("ncia_lang", state.lang); rerender(); });
    $("#globalSearch").addEventListener("input", e => { state.search = e.target.value; onSearch(); });
    document.addEventListener("keydown", e => { if (e.key === "Escape") closeDrawer(); });
    navigate("dashboard");
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
