(function () {
  "use strict";

  const DATA = window.CABINET_DATA;

  const ICONS = {
    check: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>',
    clock: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
    lock: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="18" height="11" x="3" y="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>',
    shield: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>',
    copy: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="14" height="14" x="8" y="8" rx="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>',
    telegram: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/></svg>',
    camera: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/><circle cx="12" cy="13" r="3"/></svg>',
    branch: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="6" x2="6" y1="3" y2="15"/><circle cx="18" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M18 9a9 9 0 0 1-9 9"/></svg>',
    sun: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>',
    moon: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>',
    phone: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>',
    doc: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14 2 14 8 20 8"/></svg>',
    alert: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><line x1="12" x2="12" y1="8" y2="12"/><line x1="12" x2="12.01" y1="16" y2="16"/></svg>',
    download: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/></svg>'
  };

  const VIDEO_CHAPTERS = [
    { id: "c1", time: "0:00", label: "Обход 360°", note: "Кузов, зазоры, оптика" },
    { id: "c2", time: "0:24", label: "Табличка VIN", note: "Номер кузова и дата выпуска" },
    { id: "c3", time: "0:48", label: "Салон", note: "Осмотр кожи и экрана" },
    { id: "c4", time: "1:12", label: "Ключи и комплект", note: "Два ключа и документы" }
  ];

  const state = {
    routeId: "dealer",
    cityId: "moscow",
    partnerId: "autozakaz",
    theme: "light",
    viewMode: "curtain", // 'curtain' | 'front' | 'side' | 'rear' | 'interior'
    curtainPct: 44,
    drawerOpen: false,
    selectedMilestoneIdx: null,
    showAllStages: false,
    selectedWaypointIdx: null,
    selectedPaintPart: "fender_fr",
    activeVideoChapter: {},
    upsellCategory: "all",
    focusedUpsellId: "ppf_front",
    useBonusesOnUpsell: true,
    cursorByRoute: {
      dealer: DATA.scenarios.dealer.defaultCursor,
      production: DATA.scenarios.production.defaultCursor,
      stock: DATA.scenarios.stock.defaultCursor,
      used: DATA.scenarios.used.defaultCursor
    },
    vinJustRevealed: false,
    unwrappedReports: {},
    completedClientTasks: {},
    selectedUpsells: {
      dealer: ["rus_multimedia"],
      production: ["ppf_front", "rus_multimedia"],
      stock: ["rus_multimedia"],
      used: ["ceramic_rf"]
    },
    confirmedUpsells: {},
    readGuides: {},
    toastTimer: null
  };

  function rub(v) { return new Intl.NumberFormat("ru-RU").format(Math.round(v)) + " ₽"; }
  function cny(v) { return new Intl.NumberFormat("ru-RU").format(Math.round(v)) + " CNY"; }
  function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  function getScenario() { return DATA.scenarios[state.routeId]; }
  function getCity() { return DATA.customsCities[state.cityId]; }
  function getPartner() { return DATA.partners[state.partnerId]; }

  function formatCityTokens(text) {
    const city = getCity();
    return String(text || "")
      .replace(/\{CUSTOMS_PREP\}/g, city.prep)
      .replace(/\{CUSTOMS_ACC\}/g, city.acc)
      .replace(/\{CUSTOMS\}/g, city.short)
      .replace(/\{DELIVERY\}/g, city.short === "Уссурийск" ? "Уссурийск / регион РФ" : "Москва");
  }

  function computeStages() {
    const sc = getScenario();
    const cursor = state.cursorByRoute[sc.id];
    return sc.stages.map((st, idx) => {
      let computedStatus = "locked";
      if (cursor === sc.defaultCursor) computedStatus = st.status;
      else if (idx < cursor) computedStatus = "done";
      else if (idx === cursor) computedStatus = "active";
      return { ...st, idx, computedStatus };
    });
  }

  function isVinVisible() {
    const sc = getScenario();
    if (sc.vinAssigned) return true;
    const gate = computeStages().find((s) => s.code === sc.vinStageCode);
    return gate ? gate.computedStatus === "done" : false;
  }

  function computeBonusBalance() {
    const sc = getScenario();
    let total = 0;
    sc.clientTasks.forEach((t) => {
      if (t.status === "done" || state.completedClientTasks[sc.id + ":" + t.id]) total += t.bonus;
    });
    sc.guides.forEach((g) => {
      if (state.readGuides[g.id]) total += g.bonus;
    });
    return total;
  }

  function computeStageCapabilities() {
    const doneCodes = new Set(computeStages().filter((s) => s.computedStatus === "done").map((s) => s.code));
    const hasChinaMod = getScenario().stages.some((s) => s.code === "modification");
    return {
      chinaModClosed: !hasChinaMod || doneCodes.has("border_dispatch") || doneCodes.has("loading_queue"),
      loadingClosed: doneCodes.has("loading_transit") || doneCodes.has("exit")
    };
  }

  function getSelectedUpsellItems() {
    const sc = getScenario();
    const ids = state.selectedUpsells[sc.id] || [];
    const caps = computeStageCapabilities();
    return DATA.upsells.filter((u) => {
      if (!ids.includes(u.id)) return false;
      if (u.deadlineRule === "china_mod" && caps.chinaModClosed) return false;
      if (u.deadlineRule === "before_loading" && caps.loadingClosed) return false;
      return true;
    });
  }

  function buildMilestones(stages) {
    const defs = [
      { num: "01", title: "Бронь и заявка", codes: ["vehicle_assignment"] },
      { num: "02", title: "Инвойс и оплата", codes: ["invoice", "payment", "booking_video"] },
      { num: "03", title: "Завод и сервис КНР", codes: ["factory_production", "purchase_to_base", "arrival_media", "vehicle_documents", "presale_preparation", "final_media", "china_movement_start", "modification_arrival", "modification"] },
      { num: "04", title: "База границы", codes: ["border_dispatch", "border_arrival", "base_media"] },
      { num: "05", title: "Экспорт и погрузка", codes: ["export_certificate", "loading_queue", "loading_transit"] },
      { num: "06", title: "Транзит и CMR", codes: ["loading_photo", "cmr", "exit", "unloading", "unloading_video"] },
      { num: "07", title: "Таможня и ЭПТС", codes: ["rf_customs", "rf_epts"] },
      { num: "08", title: "Выдача ключей", codes: ["rf_handover"] }
    ];

    return defs
      .map((d) => {
        const matched = stages.filter((s) => d.codes.includes(s.code));
        if (!matched.length) return null;
        const hasActive = matched.some((s) => s.computedStatus === "active");
        const allDone = matched.every((s) => s.computedStatus === "done");
        const anyDone = matched.some((s) => s.computedStatus === "done");
        const status = hasActive ? "active" : allDone ? "done" : anyDone ? "active" : "locked";
        const sc = getScenario();
        const hasUnread = matched.some(
          (s) => s.computedStatus === "done" && s.report && s.sealedByDefault && !state.unwrappedReports[sc.id + ":" + s.report.id]
        );
        return { ...d, stages: matched, status, hasUnread };
      })
      .filter(Boolean);
  }

  function getProjectedWaypoints(sc, stages) {
    const city = getCity();
    return sc.waypoints.map((wp, idx) => {
      let mx = wp.mx;
      let my = wp.my;
      if (city.id === "ussuriysk") {
        if (wp.code === "customs") { mx = 964; my = 186; }
        else if (wp.code === "handover") { mx = 988; my = 198; }
      }
      const st = stages.find((s) => s.code === wp.stageCode);
      const status = st ? st.computedStatus : idx === 0 ? "done" : "locked";
      return {
        ...wp,
        mx,
        my,
        title: formatCityTokens(wp.title),
        city: formatCityTokens(wp.city),
        km: city.id === "ussuriysk" && idx >= sc.waypoints.length - 2 ? Math.max(wp.km - 3400, wp.km > 2000 ? 3280 : wp.km) : wp.km,
        status,
        date: st ? st.date : ""
      };
    });
  }

  function showToast(msg) {
    const el = document.getElementById("toast-bar");
    el.innerHTML = ICONS.shield + "<span>" + esc(msg) + "</span>";
    el.classList.add("is-visible");
    clearTimeout(state.toastTimer);
    state.toastTimer = setTimeout(() => el.classList.remove("is-visible"), 3400);
  }

  function openDialog(title, htmlContent) {
    const dlg = document.getElementById("gallery-dialog");
    document.getElementById("dialog-title").textContent = title;
    document.getElementById("dialog-body").innerHTML = htmlContent;
    if (typeof dlg.showModal === "function") dlg.showModal();
    else dlg.setAttribute("open", "open");
  }

  function closeDialog() {
    const dlg = document.getElementById("gallery-dialog");
    if (typeof dlg.close === "function" && dlg.open) dlg.close();
    else dlg.removeAttribute("open");
  }

  /* ---------- Header & Scenario Drawer ---------- */

  function renderHeader() {
    const partner = getPartner();
    document.getElementById("header-brand").innerHTML = `
      <div class="brand-monogram" style="background:${esc(partner.color)}">${esc(partner.badge)}</div>
      <div class="brand-text-row">
        <span class="partner-wordmark">${esc(partner.name)}</span>
        <span class="brand-sep" aria-hidden="true">|</span>
        <span class="dongchedi-mark">Трекер <strong>dongchedi.ru</strong></span>
      </div>
    `;
    document.getElementById("header-bonus").innerHTML = `<span class="bonus-prefix">Бонус: </span>${rub(computeBonusBalance())}`;
    document.getElementById("theme-toggle-btn").innerHTML = state.theme === "dark" ? ICONS.sun : ICONS.moon;
    document.documentElement.setAttribute("data-theme", state.theme);
    document.getElementById("footer-left").textContent = `© 2026 ${partner.name} · Логистика и телеметрия dongchedi.ru`;
  }

  function renderDrawer() {
    const drawer = document.getElementById("crm-drawer");
    drawer.hidden = !state.drawerOpen;
    document.getElementById("drawer-toggle-btn").setAttribute("aria-expanded", String(state.drawerOpen));

    document.getElementById("route-switcher").innerHTML = Object.values(DATA.scenarios)
      .map((r) => `<button type="button" class="drawer-chip ${r.id === state.routeId ? "is-active" : ""}" data-route="${r.id}">${esc(r.routeLabel)}</button>`)
      .join("");

    document.getElementById("city-switcher").innerHTML = Object.values(DATA.customsCities)
      .map((c) => `<button type="button" class="drawer-chip ${c.id === state.cityId ? "is-active" : ""}" data-city="${c.id}">${esc(c.short)}</button>`)
      .join("");

    document.getElementById("partner-select").innerHTML = Object.values(DATA.partners)
      .map((p) => `<option value="${p.id}" ${p.id === state.partnerId ? "selected" : ""}>${esc(p.name)}</option>`)
      .join("");
  }

  /* ---------- SECTION 1: INTERACTIVE GARAGE HERO WITH CURTAIN WIPE ---------- */

  function renderGarageHero() {
    const sc = getScenario();
    const city = getCity();
    const partner = getPartner();
    const stages = computeStages();
    const doneCount = stages.filter((s) => s.computedStatus === "done").length;
    const pct = Math.round((doneCount / stages.length) * 100);
    const activeStage = stages.find((s) => s.computedStatus === "active") || stages[stages.length - 1];
    const vinVisible = isVinVisible();

    const baseDays = Math.max(2, Math.round(((stages.length - doneCount) / stages.length) * (sc.id === "production" ? 82 : sc.id === "stock" ? 24 : 38)));
    const etaDays = Math.max(2, baseDays + city.etaDeltaDays);

    const isCurtain = state.viewMode === "curtain";
    const mainPhoto = isCurtain ? sc.media.front : sc.media[state.viewMode] || sc.media.front;

    const curtainOverlay = isCurtain
      ? `
        <div class="curtain-interior-layer" id="curtain-interior-layer" style="clip-path: inset(0 0 0 ${state.curtainPct}%)">
          <img class="curtain-img ${vinVisible ? "" : "is-preorder"}" src="${esc(sc.media.interior)}" alt="Салон ${esc(sc.carName)}">
        </div>
        <div class="curtain-divider" id="curtain-divider" style="left:${state.curtainPct}%"></div>
        <div class="curtain-handle" id="curtain-handle" style="left:${state.curtainPct}%" aria-hidden="true">↔</div>
        <span class="curtain-corner-label left">Кузов · ${esc(sc.exteriorColor)}</span>
        <span class="curtain-corner-label right">Салон · ${esc(sc.interiorColor)}</span>
        <input class="curtain-range-overlay" id="curtain-slider" type="range" min="5" max="95" value="${state.curtainPct}" aria-label="Шторка сравнения кузова и салона">
      `
      : "";

    const viewTabs = [
      { id: "curtain", label: "Шторка Кузов / Салон" },
      { id: "front", label: "Спереди" },
      { id: "side", label: "Сбоку" },
      { id: "rear", label: "Сзади" },
      { id: "interior", label: "Салон" }
    ];

    const waitingTasks = sc.clientTasks.filter(
      (t) => t.status === "waiting" && !state.completedClientTasks[sc.id + ":" + t.id]
    );

    return `
      <section class="garage-hero" id="garage" aria-label="Гараж и телеметрия автомобиля">
        <div class="studio-viewport">
          <div class="curtain-frame">
            <img class="curtain-img ${vinVisible ? "" : "is-preorder"}" src="${esc(mainPhoto)}" alt="${esc(sc.carName)}">
            ${curtainOverlay}
          </div>
          <div class="studio-controls-row">
            <div class="angle-strip" role="group" aria-label="Режим осмотра автомобиля">
              ${viewTabs
                .map((v) => `<button type="button" class="angle-tab ${state.viewMode === v.id ? "is-active" : ""}" data-view-mode="${v.id}">${v.label}</button>`)
                .join("")}
            </div>
            <span class="mono" style="font-size:12px;color:var(--ink-muted)">${esc(sc.geoLabel)}</span>
          </div>
        </div>

        <aside class="telemetry-column">
          <div>
            <h1 class="car-display-title">${esc(sc.carName)}</h1>
            <div class="car-spec-meta">
              <span>${esc(sc.trimName)}</span>
              <span class="swatch"><span class="swatch-dot" style="background:${esc(sc.exteriorHex)}"></span>${esc(sc.exteriorColor)}</span>
              <span class="swatch"><span class="swatch-dot" style="background:${esc(sc.interiorHex)}"></span>${esc(sc.interiorColor)}</span>
            </div>
            <div class="vin-plate-row">
              <button type="button" class="vin-btn ${vinVisible ? (state.vinJustRevealed ? "is-revealed" : "") : "is-pending"}" id="vin-copy-btn">
                <span class="mono">${vinVisible ? "VIN " + esc(sc.vin) : "VIN ожидается (сборочная линия)"}</span>
                ${vinVisible ? ICONS.copy : ICONS.clock}
              </button>
              <span class="mono" style="font-size:12px;color:var(--ink-muted)">${esc(sc.dealNumber)}</span>
            </div>
          </div>

          <div class="eta-monument">
            <div style="display:flex;justify-content:space-between;align-items:baseline;gap:10px">
              <span class="eta-big tnum">~${etaDays} дней</span>
              <span class="tnum" style="font-size:13px;font-weight:700;color:var(--ink-secondary)">${pct}% · ${doneCount}/${stages.length} этапов</span>
            </div>
            <div style="font-size:13px;color:var(--ink-muted)">Ориентир передачи ключей в ${esc(city.prep)} (${esc(sc.routeLabel)} · ${esc(sc.baseName)})</div>
            <div class="thin-track"><div class="thin-fill" style="width:${pct}%"></div></div>
            <div class="active-beacon-line">
              <span class="crimson-pulse" aria-hidden="true"></span>
              <span>Сейчас: ${esc(formatCityTokens(activeStage.title))}</span>
            </div>
          </div>

          <div class="bot-sync-box">
            <div style="display:flex;justify-content:space-between;align-items:baseline">
              <strong style="font-size:13.5px">Синхронизация с Telegram-ботом</strong>
              <span style="font-size:11.5px;color:var(--ink-muted)">${esc(partner.botName)}</span>
            </div>
            ${sc.clientTasks
              .map((t) => {
                const done = t.status === "done" || Boolean(state.completedClientTasks[sc.id + ":" + t.id]);
                return `
                <div class="bot-task-item ${done ? "" : "is-wait"}">
                  <div style="display:flex;align-items:center;gap:8px;min-width:0">
                    <span style="color:${done ? "var(--forest)" : "var(--crimson)"}">${done ? ICONS.check : ICONS.clock}</span>
                    <span style="font-weight:600">${esc(t.title)}</span>
                  </div>
                  <span class="tnum" style="font-weight:700;color:var(--forest);white-space:nowrap">+${rub(t.bonus)}</span>
                </div>
              `;
              })
              .join("")}
            ${
              waitingTasks.length > 0
                ? `<div style="display:flex;flex-wrap:wrap;gap:8px;padding-top:4px">
                     <button type="button" class="btn btn-jet btn-sm" id="simulate-bot-btn" style="flex:1">${ICONS.telegram}<span>Симулировать API: бот принял ✓</span></button>
                     <button type="button" class="btn btn-hairline btn-sm" id="open-escalation-btn">Сверка Dongchedi</button>
                   </div>`
                : `<div style="font-size:12.5px;font-weight:700;color:var(--forest)">Все обязательные документы уже переданы в CRM ✓</div>`
            }
          </div>
        </aside>
      </section>
    `;
  }

  /* ---------- SECTION 2: PORSCHE MILESTONE RIBBON + DOSSIER ---------- */

  function renderBlueprintDiagram(readings) {
    const byId = {};
    readings.forEach((r) => { byId[r.id] = r; });
    const sel = byId[state.selectedPaintPart] || readings[0];

    const fill = (id) => {
      const r = byId[id];
      const act = state.selectedPaintPart === id;
      if (r && r.status === "warn") return act ? "rgba(178,30,40,0.30)" : "rgba(178,30,40,0.16)";
      return act ? "rgba(20,108,67,0.26)" : "rgba(20,108,67,0.12)";
    };
    const stroke = (id) => {
      const r = byId[id];
      if (state.selectedPaintPart === id) return "var(--ink)";
      return r && r.status === "warn" ? "var(--crimson)" : "var(--forest)";
    };

    return `
      <div class="blueprint-grid">
        <svg viewBox="0 0 220 340" style="width:100%;max-width:205px;margin:0 auto;display:block" role="img" aria-label="Архитектурная схема замеров ЛКП">
          <rect x="44" y="22" width="132" height="296" rx="34" fill="var(--surface)" stroke="var(--line-strong)" stroke-width="1.5"/>
          <path data-paint-part="hood" style="cursor:pointer" d="M 56 36 Q 110 26 164 36 L 158 100 L 62 100 Z" fill="${fill("hood")}" stroke="${stroke("hood")}" stroke-width="1.8"/>
          <text x="110" y="72" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--ink)">Капот</text>
          <path d="M 64 104 L 156 104 L 150 134 L 70 134 Z" fill="var(--sunken)" stroke="var(--line-strong)" stroke-width="1"/>
          <rect data-paint-part="roof" style="cursor:pointer" x="68" y="138" width="84" height="92" rx="10" fill="${fill("roof")}" stroke="${stroke("roof")}" stroke-width="1.8"/>
          <text x="110" y="187" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--ink)">Крыша</text>
          <path data-paint-part="door_fl" style="cursor:pointer" d="M 46 112 L 64 116 L 64 218 L 46 218 Z" fill="${fill("door_fl")}" stroke="${stroke("door_fl")}" stroke-width="1.8"/>
          <path data-paint-part="door_fr" style="cursor:pointer" d="M 156 116 L 174 112 L 174 218 L 156 218 Z" fill="${fill("door_fr")}" stroke="${stroke("door_fr")}" stroke-width="1.8"/>
          <path data-paint-part="fender_fr" style="cursor:pointer" d="M 164 42 L 176 48 L 176 108 L 158 104 Z" fill="${fill("fender_fr")}" stroke="${stroke("fender_fr")}" stroke-width="1.8"/>
          <path data-paint-part="trunk" style="cursor:pointer" d="M 64 252 L 156 252 L 164 304 Q 110 314 56 304 Z" fill="${fill("trunk")}" stroke="${stroke("trunk")}" stroke-width="1.8"/>
          <text x="110" y="284" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--ink)">Багажник</text>
        </svg>

        <div style="display:grid;gap:10px">
          <div style="display:flex;justify-content:space-between;align-items:baseline;gap:8px;flex-wrap:wrap">
            <strong style="font-size:14.5px">${esc(sel.part)} · <span class="mono">${esc(sel.value)}</span></strong>
            <span class="status-tag ${sel.status === "warn" ? "active" : "done"}">${sel.status === "warn" ? "Локальный подкрас" : "Заводской окрас"}</span>
          </div>
          <div style="font-size:13px;color:var(--ink-secondary)">${esc(sel.note || "")}</div>
          <div class="paint-list">
            ${readings
              .map(
                (p) => `
              <button type="button" class="paint-btn ${state.selectedPaintPart === p.id ? "is-selected" : ""}" data-paint-part="${esc(p.id)}">
                <span>${esc(p.part)}</span>
                <span class="mono" style="font-weight:700;color:${p.status === "warn" ? "var(--crimson)" : "var(--forest)"}">${esc(p.value)}</span>
              </button>
            `
              )
              .join("")}
          </div>
        </div>
      </div>
    `;
  }

  function renderStageCard(st) {
    const sc = getScenario();
    const dept = DATA.departments[st.dept] || st.dept;
    const statusText = st.computedStatus === "done" ? "Выполнено" : st.computedStatus === "active" ? "В работе" : "Ожидает";
    const cls = st.computedStatus;

    let bodyHtml = "";
    if (st.report && st.computedStatus === "done") {
      const repKey = sc.id + ":" + st.report.id;
      const isSealed = st.sealedByDefault && !state.unwrappedReports[repKey];

      if (isSealed) {
        bodyHtml = `
          <div class="portfolio-cover">
            <div style="display:grid;gap:3px">
              <span class="mono" style="font-size:11px;color:#A5A5AF">ФОТОХРОНИКА · ${st.report.photos.length} КАДРА</span>
              <strong style="font-size:15.5px">${esc(st.report.title)}</strong>
              <span style="font-size:12.5px;color:#B8B8C2">${esc(st.report.location)} · ${esc(st.report.timestamp)}</span>
            </div>
            <button type="button" class="btn btn-crimson btn-sm unwrap-btn" data-unwrap="${esc(repKey)}">
              ${ICONS.camera}
              <span>Открыть портфолио</span>
            </button>
          </div>
        `;
      } else {
        const chapId = state.activeVideoChapter[repKey] || "c1";
        const chap = VIDEO_CHAPTERS.find((c) => c.id === chapId) || VIDEO_CHAPTERS[0];
        bodyHtml = `
          <div class="portfolio-open">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap">
              <span style="font-size:12.5px;color:var(--ink-muted)">${esc(st.report.location)} · ${esc(st.report.timestamp)}</span>
              <span class="status-tag done">${ICONS.shield} Проверено Dongchedi</span>
            </div>
            <div style="font-size:13.5px;color:var(--ink-secondary)">${esc(st.report.summary)}</div>
            ${st.report.paintReadings ? renderBlueprintDiagram(st.report.paintReadings) : ""}
            <div class="gallery-photo-grid">
              ${st.report.photos
                .map(
                  (ph) => `
                <button type="button" class="gallery-thumb" data-lightbox-src="${esc(ph.src)}" data-lightbox-cap="${esc(ph.caption)}" data-lightbox-meta="${esc(st.report.location + " · " + st.report.timestamp)}">
                  <img src="${esc(ph.src)}" alt="${esc(ph.caption)}" loading="lazy">
                  <span class="gallery-thumb-cap">${esc(ph.caption)}</span>
                </button>
              `
                )
                .join("")}
            </div>
            <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;padding:10px 12px;border-radius:6px;background:var(--sunken);border:1px solid var(--line)">
              <span style="font-size:12.5px;color:var(--ink-secondary)"><strong>Видеообзор ${esc(chap.time)}</strong> · ${esc(chap.note)}</span>
              <div style="display:flex;flex-wrap:wrap;gap:4px">
                ${VIDEO_CHAPTERS.map(
                  (c) => `<button type="button" class="btn btn-sm ${c.id === chap.id ? "btn-jet" : "btn-hairline"}" data-video-rep="${esc(repKey)}" data-video-chap="${c.id}">${esc(c.time)} ${esc(c.label)}</button>`
                ).join("")}
              </div>
            </div>
          </div>
        `;
      }
    } else if (st.futureArtifact && st.computedStatus !== "done") {
      bodyHtml = `
        <div style="display:flex;align-items:center;gap:8px;padding:8px 12px;border-radius:6px;border:1px dashed var(--line-strong);font-size:12px;color:var(--ink-muted)">
          ${ICONS.lock}
          <span>Откроется по завершении: ${esc(st.futureArtifact)}</span>
        </div>
      `;
    }

    return `
      <div class="stage-card is-${cls}" id="stage-${esc(st.code)}">
        <div class="stage-row-head">
          <div style="display:grid;gap:3px;min-width:0;flex:1 1 240px">
            <strong style="font-size:14.5px">${esc(formatCityTokens(st.title))}</strong>
            <div style="display:flex;flex-wrap:wrap;gap:4px 10px;font-size:12px;color:var(--ink-muted)">
              <span>${esc(dept)}</span>
              <span>·</span>
              <span class="mono">${esc(st.code)}</span>
              ${st.note ? `<span>· ${esc(st.note)}</span>` : ""}
            </div>
          </div>
          <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap">
            <span class="status-tag ${cls}">${esc(statusText)} · SLA ${esc(st.sla)}</span>
            <span class="tnum" style="font-size:12px;color:var(--ink-muted)">${esc(formatCityTokens(st.date))}</span>
          </div>
        </div>
        ${bodyHtml}
      </div>
    `;
  }

  function renderStageList(items) {
    const blocks = [];
    for (let i = 0; i < items.length; i++) {
      const cur = items[i];
      if (cur.parallelGroup) {
        const grp = [cur];
        while (i + 1 < items.length && items[i + 1].parallelGroup === cur.parallelGroup) {
          i++;
          grp.push(items[i]);
        }
        if (grp.length > 1) {
          blocks.push(`
            <div class="parallel-lane">
              <div style="display:flex;align-items:center;gap:6px;font-size:12px;font-weight:700;color:var(--ink-secondary)">
                ${ICONS.branch}<span>Параллельные процессы в CRM (выполняются одновременно)</span>
              </div>
              <div class="parallel-grid">${grp.map(renderStageCard).join("")}</div>
            </div>
          `);
        } else {
          blocks.push(renderStageCard(cur));
        }
      } else {
        blocks.push(renderStageCard(cur));
      }
    }
    return blocks.join("");
  }

  function renderMilestonesSection() {
    const stages = computeStages();
    const milestones = buildMilestones(stages);
    let selIdx = state.selectedMilestoneIdx;
    if (selIdx === null || !milestones[selIdx]) {
      const activeIdx = milestones.findIndex((m) => m.status === "active");
      const unreadIdx = milestones.findIndex((m) => m.hasUnread);
      selIdx = unreadIdx >= 0 ? unreadIdx : activeIdx >= 0 ? activeIdx : 0;
    }
    const activeMs = milestones[selIdx];

    const ribbonHtml = milestones
      .map((m, idx) => {
        const stateLabel = m.hasUnread ? "Новый отчёт" : m.status === "done" ? "Пройдено" : m.status === "active" ? "Идёт сейчас" : "Впереди";
        return `
        <button type="button" class="milestone-node is-${m.status} ${idx === selIdx && !state.showAllStages ? "is-selected" : ""}" data-milestone-idx="${idx}">
          <span class="ms-num">${m.num}</span>
          <span class="ms-title">${esc(m.title)}</span>
          <span class="ms-state" ${m.hasUnread ? 'style="color:var(--crimson);font-weight:700"' : ""}>${esc(stateLabel)}</span>
        </button>
      `;
      })
      .join("");

    const dossierContent = state.showAllStages
      ? renderStageList(stages)
      : renderStageList(activeMs.stages);

    return `
      <section class="section-block" id="milestones" aria-label="Хроника этапов сделки">
        <div class="section-header-rule">
          <div>
            <h2 class="section-h2">Хроника производства и доставки</h2>
            <p class="section-sub">Нажмите на любую веху 01–08, чтобы увидеть параллельные процессы CRM, сроки SLA и фотохронику, либо разверните весь маршрут сразу.</p>
          </div>
          <button type="button" class="btn btn-hairline btn-sm" id="toggle-all-stages-btn">
            ${state.showAllStages ? "Свернуть в выбранную веху" : `Показать все ${stages.length} этапов CRM`}
          </button>
        </div>

        <div class="milestone-ribbon" role="tablist" aria-label="Ключевые вехи маршрута">${ribbonHtml}</div>

        <div class="dossier-panel">
          <div style="display:flex;justify-content:space-between;align-items:baseline;flex-wrap:wrap;gap:8px">
            <strong style="font-size:17px">${state.showAllStages ? "Полный граф этапов CRM" : `${activeMs.num} · ${esc(activeMs.title)}`}</strong>
            <span class="tnum" style="font-size:12.5px;color:var(--ink-muted)">${state.showAllStages ? `${stages.length} этапов` : `${activeMs.stages.filter((s) => s.computedStatus === "done").length} из ${activeMs.stages.length} выполнено`}</span>
          </div>
          <div style="display:grid;gap:10px">${dossierContent}</div>
        </div>
      </section>
    `;
  }

  /* ---------- SECTION 3: SWISS-ATLAS MINIMALIST MAP & COMPACT STAMP LEDGER ---------- */

  function renderAtlasSection() {
    const sc = getScenario();
    const stages = computeStages();
    const points = getProjectedWaypoints(sc, stages);
    const doneCodes = new Set(stages.filter((s) => s.computedStatus === "done").map((s) => s.code));

    let activeIdx = points.findIndex((p) => p.status === "active");
    if (activeIdx < 0) {
      const doneIdxs = points.map((p, i) => (p.status === "done" ? i : -1)).filter((i) => i >= 0);
      activeIdx = doneIdxs.length ? doneIdxs[doneIdxs.length - 1] : 0;
    }
    const inspectedIdx = state.selectedWaypointIdx !== null && points[state.selectedWaypointIdx] ? state.selectedWaypointIdx : activeIdx;
    const inspected = points[inspectedIdx];
    const ratio = points.length > 1 ? Math.min(1, Math.max(0.06, activeIdx / (points.length - 1))) : 0.25;
    const totalKm = points[points.length - 1].km;
    const passedKm = Math.round(totalKm * ratio);
    const remainingKm = Math.max(0, totalKm - passedKm);

    let pathD = `M ${points[0].mx} ${points[0].my}`;
    for (let i = 1; i < points.length; i++) {
      const a = points[i - 1], b = points[i];
      const cx = (a.mx + b.mx) / 2;
      const cy = Math.min(a.my, b.my) - Math.abs(a.mx - b.mx) * 0.08;
      pathD += ` Q ${cx} ${cy}, ${b.mx} ${b.my}`;
    }

    const nodesSvg = points
      .map((p, idx) => {
        const isDone = p.status === "done";
        const isActive = idx === activeIdx;
        const fill = isActive ? "var(--crimson)" : isDone ? "var(--ink)" : "var(--surface)";
        const stroke = isActive ? "var(--crimson)" : isDone ? "var(--ink)" : "var(--line-strong)";
        const labelY = idx % 2 === 0 ? p.my - 16 : p.my + 24;
        return `
        <g class="atlas-node" data-waypoint-idx="${idx}" tabindex="0" role="button" aria-label="${esc(p.title)}">
          ${isActive ? `<circle cx="${p.mx}" cy="${p.my}" r="16" fill="var(--crimson)" opacity="0.16"></circle>` : ""}
          <circle cx="${p.mx}" cy="${p.my}" r="${isActive ? 8.5 : 6}" fill="${fill}" stroke="${stroke}" stroke-width="2"></circle>
          <text x="${p.mx}" y="${labelY}" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--ink)">${esc(p.title)}</text>
        </g>
      `;
      })
      .join("");

    const stampDefs = [
      { code: "vehicle_assignment", seal: "БРОНЬ", title: "Резерв" },
      { code: "payment", seal: "ОПЛАТА", title: "Расчёт" },
      { code: sc.vinStageCode, seal: "VIN", title: isVinVisible() ? "VIN готов" : "Ожидание" },
      { code: "modification", seal: "СЕРВИС", title: "Доработка" },
      { code: "border_arrival", seal: "БАЗА", title: sc.baseName },
      { code: "export_certificate", seal: "ЭКСПОРТ", title: "Сертификат" },
      { code: "cmr", seal: "CMR", title: "Транзит" },
      { code: "rf_customs", seal: "ТАМОЖНЯ", title: getCity().short },
      { code: "rf_epts", seal: "ЭПТС", title: "СБКТС" },
      { code: "rf_handover", seal: "КЛЮЧИ", title: "Выдача" }
    ].filter((s) => stages.some((st) => st.code === s.code) || s.code === "rf_handover");

    return `
      <section class="section-block" id="atlas" aria-label="Карта маршрута и отметки">
        <div class="section-header-rule">
          <div>
            <h2 class="section-h2">Карта пути и отметки маршрута</h2>
            <p class="section-sub">Географическая траектория Китай → ${esc(getCity().short)} и коллекционные штампы контрольных точек.</p>
          </div>
          <button type="button" class="btn btn-hairline btn-sm" id="generate-png-card-btn">${ICONS.download}<span>Открытка маршрута PNG</span></button>
        </div>

        <div class="atlas-shell">
          <div class="atlas-telemetry-row">
            <div><div style="font-size:11.5px;color:var(--ink-muted)">Текущий узел</div><strong style="font-size:15px">${esc(points[activeIdx].title)}</strong></div>
            <div><div style="font-size:11.5px;color:var(--ink-muted)">Площадка</div><strong style="font-size:15px">${esc(points[activeIdx].city)}</strong></div>
            <div><div style="font-size:11.5px;color:var(--ink-muted)">Пройдено</div><strong class="tnum" style="font-size:15px">${new Intl.NumberFormat("ru-RU").format(passedKm)} км</strong></div>
            <div><div style="font-size:11.5px;color:var(--ink-muted)">Осталось до выдачи</div><strong class="tnum" style="font-size:15px">${new Intl.NumberFormat("ru-RU").format(remainingKm)} км</strong></div>
          </div>

          <div class="atlas-svg-box">
            <svg class="atlas-svg" viewBox="0 0 1120 390" role="img" aria-label="Швейцарская картографическая схема Китай — Россия">
              <g stroke="var(--atlas-stroke)" stroke-width="0.6" opacity="0.55">
                <line x1="0" y1="90" x2="1120" y2="90"/><line x1="0" y1="190" x2="1120" y2="190"/><line x1="0" y1="290" x2="1120" y2="290"/>
                <line x1="220" y1="0" x2="220" y2="390"/><line x1="520" y1="0" x2="520" y2="390"/><line x1="820" y1="0" x2="820" y2="390"/>
              </g>
              <path d="M 70 85 L 180 54 L 360 44 L 580 38 L 830 48 L 1030 74 L 1060 120 L 1015 170 L 980 228 L 932 212 L 885 178 L 760 158 L 620 162 L 470 152 L 320 144 L 185 152 L 95 142 Z" fill="var(--atlas-land)" stroke="var(--atlas-stroke)" stroke-width="1.2"/>
              <path d="M 520 168 L 700 165 L 770 198 L 690 226 L 545 215 Z" fill="var(--atlas-land)" stroke="var(--atlas-stroke)" stroke-width="1"/>
              <path d="M 505 225 L 745 210 L 895 192 L 925 235 L 860 278 L 845 348 L 730 375 L 590 364 L 515 315 Z" fill="var(--atlas-china)" stroke="var(--atlas-stroke)" stroke-width="1.2"/>
              <g fill="var(--ink-muted)" opacity="0.45" font-size="10.5" font-weight="700" letter-spacing="2">
                <text x="155" y="76">РОССИЯ</text><text x="530" y="102">СИБИРЬ</text><text x="895" y="132">ПРИМОРЬЕ</text><text x="668" y="294">КИТАЙ</text>
              </g>
              <path d="${pathD}" fill="none" stroke="var(--line-strong)" stroke-width="2" stroke-dasharray="4 6"/>
              <path d="${pathD}" fill="none" stroke="var(--ink)" stroke-width="2.6" pathLength="100" stroke-dasharray="${Math.round(ratio * 100)} 100"/>
              ${nodesSvg}
            </svg>
          </div>

          <div class="atlas-footer-bar">
            <div><strong>${esc(inspected.title)}</strong> · <span style="color:var(--ink-muted)">${esc(inspected.city)} · ${esc(inspected.weather)}</span></div>
            <div style="display:flex;align-items:center;gap:10px">
              <span class="tnum" style="color:var(--ink-muted)">${esc(inspected.date || "По графику")}</span>
              <button type="button" class="btn btn-hairline btn-sm" data-jump-stage="${esc(inspected.stageCode)}">К этапу →</button>
            </div>
          </div>

          <div class="stamp-strip">
            ${stampDefs
              .map((item) => {
                const st = stages.find((x) => x.code === item.code);
                const done = doneCodes.has(item.code);
                const act = st && st.computedStatus === "active";
                return `
                <button type="button" class="mini-stamp ${done ? "is-stamped" : act ? "is-active" : ""}" data-jump-stage="${esc(item.code)}">
                  <span class="mono" style="font-size:10px;font-weight:700;color:${done ? "var(--forest)" : act ? "var(--crimson)" : "var(--ink-muted)"}">${esc(item.seal)}</span>
                  <strong style="font-size:12px">${esc(item.title)}</strong>
                  <span class="tnum" style="font-size:11px;color:var(--ink-muted)">${esc(st ? st.date : "—")}</span>
                </button>
              `;
              })
              .join("")}
          </div>
        </div>
      </section>
    `;
  }

  /* ---------- SECTION 4: DELIVERY CONFIGURATOR ---------- */

  function renderConfiguratorSection() {
    const sc = getScenario();
    const caps = computeStageCapabilities();
    const selectedIds = state.selectedUpsells[sc.id] || [];
    const hotspotItems = DATA.upsells.filter((u) => typeof u.hx === "number");

    const checkClosed = (u) =>
      (u.deadlineRule === "china_mod" && caps.chinaModClosed) ||
      (u.deadlineRule === "before_loading" && caps.loadingClosed);

    const cats = [
      { id: "all", label: "Все" },
      { id: "china_mod", label: "В Китае" },
      { id: "rus_media", label: "Русификация" },
      { id: "detailing", label: "Детейлинг" },
      { id: "insurance", label: "Страхование" },
      { id: "logistics_rf", label: "Доставка" }
    ];

    const list = DATA.upsells.filter((u) => state.upsellCategory === "all" || u.category === state.upsellCategory);
    const chosen = getSelectedUpsellItems();
    const gross = chosen.reduce((a, u) => a + u.price, 0);
    const bonusBal = computeBonusBalance();
    const discount = state.useBonusesOnUpsell ? Math.min(bonusBal, gross) : 0;
    const net = Math.max(0, gross - discount);

    return `
      <section class="section-block" id="configurator" aria-label="Подготовка автомобиля к выдаче">
        <div class="section-header-rule">
          <div>
            <h2 class="section-h2">Подготовка автомобиля к выдаче</h2>
            <p class="section-sub">Опции установки в Китае закрываются при отправке на границу. Нажимайте на точки 1–6 на кузове или выбирайте услуги в списке.</p>
          </div>
          <div style="display:flex;flex-wrap:wrap;gap:6px">
            ${cats.map((c) => `<button type="button" class="btn btn-sm ${state.upsellCategory === c.id ? "btn-jet" : "btn-hairline"}" data-upsell-cat="${c.id}">${esc(c.label)}</button>`).join("")}
          </div>
        </div>

        <div class="configurator-grid">
          <div class="callout-photo-box">
            <img src="${esc(sc.media.front)}" alt="${esc(sc.carName)} — зоны дооснащения">
            ${hotspotItems
              .map((u, idx) => {
                const isAct = state.focusedUpsellId === u.id;
                const isChosen = !checkClosed(u) && selectedIds.includes(u.id);
                return `<button type="button" class="callout-pin ${isAct ? "is-active" : ""} ${isChosen ? "is-chosen" : ""}" style="left:${u.hx}%;top:${u.hy}%" data-focus-upsell="${esc(u.id)}" title="${esc(u.zone)}">${idx + 1}</button>`;
              })
              .join("")}
          </div>

          <div class="config-list">
            ${list
              .map((u) => {
                const closed = checkClosed(u);
                const sel = !closed && selectedIds.includes(u.id);
                const focused = state.focusedUpsellId === u.id;
                const statusLbl = closed
                  ? "Окно в КНР закрыто"
                  : u.deadlineRule === "china_mod"
                  ? "Успеваем в КНР"
                  : u.deadlineRule === "before_loading"
                  ? "До погрузки"
                  : "К выдаче";
                return `
                <div class="config-row ${sel ? "is-selected" : ""} ${focused ? "is-focused" : ""} ${closed ? "is-closed" : ""}">
                  <div style="display:grid;gap:3px;min-width:0">
                    <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
                      <strong style="font-size:13.5px">${esc(u.name)}</strong>
                      <span class="status-tag ${closed ? "locked" : u.deadlineRule === "always" ? "done" : "active"}">${esc(statusLbl)}</span>
                    </div>
                    <span style="font-size:12px;color:var(--ink-muted)">${esc(u.desc)}</span>
                  </div>
                  <div style="display:flex;align-items:center;gap:10px;flex-shrink:0">
                    <strong class="tnum" style="font-size:14px">${rub(u.price)}</strong>
                    <button type="button" class="btn btn-sm ${sel ? "btn-jet" : "btn-hairline"}" data-upsell-id="${esc(u.id)}" ${closed ? "disabled" : ""}>
                      ${closed ? "—" : sel ? "Выбрано ✓" : "Выбрать"}
                    </button>
                  </div>
                </div>
              `;
              })
              .join("")}
          </div>
        </div>

        <div class="config-summary-bar">
          <div style="display:grid;gap:3px">
            <span style="font-size:12.5px;opacity:0.75">Выбрано опций: ${chosen.length} · Применён бонус: −${rub(discount)}</span>
            <strong class="tnum" style="font-size:20px">Итого допуслуги: ${rub(net)}</strong>
            <label style="display:inline-flex;align-items:center;gap:6px;font-size:12px;opacity:0.8;cursor:pointer">
              <input type="checkbox" id="toggle-bonus-apply" ${state.useBonusesOnUpsell ? "checked" : ""}>
              <span>Списать бонусный счёт (${rub(bonusBal)})</span>
            </label>
          </div>
          <button type="button" class="btn btn-crimson" id="confirm-upsell-btn" ${chosen.length === 0 ? "disabled" : ""}>
            ${state.confirmedUpsells[sc.id] ? "Зафиксировано в смете ✓" : "Добавить в смету выдачи"}
          </button>
        </div>
      </section>
    `;
  }

  /* ---------- SECTION 5: FINANCIAL STATEMENT + HANDBOOK + CONCIERGE ---------- */

  function renderStatementSection() {
    const sc = getScenario();
    const city = getCity();
    const partner = getPartner();
    const fin = sc.finance;

    const baseItems = fin.items.map((item) => ({
      label: item.label,
      sub: formatCityTokens(item.sub),
      rub: item.adjustsWithCity ? Math.max(85000, item.rub + city.transitDeltaRub) : item.rub
    }));
    const baseTotal = baseItems.reduce((a, x) => a + x.rub, 0);
    const chosenUpsells = getSelectedUpsellItems();
    const upsellGross = chosenUpsells.reduce((a, u) => a + u.price, 0);
    const bonusBal = computeBonusBalance();
    const appliedBonus = state.useBonusesOnUpsell ? Math.min(bonusBal, upsellGross) : 0;
    const grandTotal = baseTotal + upsellGross - appliedBonus;
    const paidSum = fin.tranches.filter((t) => t.status === "paid").reduce((a, t) => a + t.amount, 0);
    const remaining = Math.max(0, grandTotal - paidSum);

    const carRub = baseItems[0].rub;
    const logRub = baseItems[1].rub + baseItems[2].rub + baseItems[3].rub;
    const custRub = baseItems[4].rub + baseItems[5].rub;
    const svcRub = baseItems[6].rub + baseItems[7].rub + Math.max(0, upsellGross - appliedBonus);
    const segSum = carRub + logRub + custRub + svcRub;
    const segs = [
      { label: "Авто в КНР", val: carRub, color: "var(--ink)" },
      { label: "Таможня и утиль", val: custRub, color: "#52525B" },
      { label: "Логистика и КНР", val: logRub, color: "#8A8A94" },
      { label: "Брокер и допы", val: svcRub, color: "var(--crimson)" }
    ];

    return `
      <section class="section-block" id="statement" aria-label="Смета и сопровождение">
        <div class="section-header-rule">
          <div>
            <h2 class="section-h2">Финансовая выписка и сопровождение</h2>
            <p class="section-sub">Прозрачная структура цены по курсу ${fin.rateVtb.toFixed(3)} ₽/¥ от ${esc(fin.rateDate)}, график траншей и памятки владельца.</p>
          </div>
        </div>

        <div class="statement-card">
          <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:flex-end;gap:12px">
            <div>
              <span style="font-size:12px;color:var(--ink-muted)">Итоговая сумма под ключ (${esc(city.short)})</span>
              <div class="tnum" style="font-size:34px;font-weight:800;letter-spacing:-0.025em">${rub(grandTotal)}</div>
              <div class="tnum" style="font-size:12.5px;color:var(--ink-muted)">Цена в Китае: ${cny(fin.cnyPrice)}</div>
            </div>
            <div style="text-align:right">
              <span style="font-size:12px;color:var(--ink-muted)">Оплачено / Остаток</span>
              <div class="tnum" style="font-size:16px;font-weight:700">${rub(paidSum)} · <span style="color:var(--crimson)">осталось ${rub(remaining)}</span></div>
            </div>
          </div>

          <div class="cost-bar">
            ${segs.map((s) => `<div style="width:${((s.val / segSum) * 100).toFixed(1)}%;background:${s.color}"></div>`).join("")}
          </div>
          <div style="display:flex;flex-wrap:wrap;gap:8px 18px;font-size:12px;color:var(--ink-secondary)">
            ${segs.map((s) => `<span style="display:inline-flex;align-items:center;gap:6px"><span style="width:8px;height:8px;border-radius:50%;background:${s.color}"></span>${esc(s.label)}: <strong class="tnum">${rub(s.val)}</strong></span>`).join("")}
          </div>

          <div class="statement-cols">
            <div>
              ${baseItems.map((it) => `<div class="ledger-row"><div><div>${esc(it.label)}</div><div style="font-size:12px;color:var(--ink-muted)">${esc(it.sub)}</div></div><strong class="tnum">${rub(it.rub)}</strong></div>`).join("")}
              ${upsellGross > 0 ? `<div class="ledger-row"><div><div>Выбранные допуслуги (${chosenUpsells.length})</div><div style="font-size:12px;color:var(--ink-muted)">${chosenUpsells.map((u) => esc(u.name)).join(", ")}</div></div><strong class="tnum">+${rub(upsellGross)}</strong></div>` : ""}
              ${appliedBonus > 0 ? `<div class="ledger-row"><div><div>Списание бонусов кабинета</div></div><strong class="tnum" style="color:var(--forest)">−${rub(appliedBonus)}</strong></div>` : ""}
            </div>

            <div style="display:grid;gap:10px">
              <strong style="font-size:14.5px">График платежей и квитанции</strong>
              ${fin.tranches
                .map((tr) => {
                  const paid = tr.status === "paid";
                  const amt = tr.id === "tr3" ? remaining : tr.amount;
                  return `
                  <div style="padding:13px;border-radius:6px;background:var(--sunken);border:1px solid var(--line);display:grid;gap:6px">
                    <div style="display:flex;justify-content:space-between;align-items:center;gap:8px">
                      <strong style="font-size:13px">${esc(tr.title)}</strong>
                      <span class="status-tag ${paid ? "done" : "active"}">${paid ? "Оплачено" : "Предстоит"}</span>
                    </div>
                    <div class="tnum" style="font-size:12px;color:var(--ink-muted)">${esc(formatCityTokens(tr.date))} · ${esc(tr.doc)}</div>
                    <div style="display:flex;justify-content:space-between;align-items:center">
                      <strong class="tnum" style="font-size:15px">${rub(amt)}</strong>
                      <button type="button" class="btn btn-hairline btn-sm receipt-btn" data-tranche="${esc(tr.id)}">${ICONS.doc}<span>${paid ? "Квитанция" : "Детали"}</span></button>
                    </div>
                  </div>
                `;
                })
                .join("")}
            </div>
          </div>
        </div>

        <div class="two-col-grid">
          ${sc.guides
            .map((g) => {
              const isRead = Boolean(state.readGuides[g.id]);
              return `
              <article class="handbook-card">
                <strong style="font-size:14.5px">${esc(g.title)}</strong>
                <div style="font-size:13px;color:var(--ink-secondary)">${esc(formatCityTokens(g.summary))}</div>
                <div style="display:flex;justify-content:space-between;align-items:center;padding-top:8px;border-top:1px solid var(--line)">
                  <span style="font-size:12px;color:var(--ink-muted)">${esc(g.readTime)} · +${rub(g.bonus)}</span>
                  <button type="button" class="btn btn-sm ${isRead ? "btn-hairline" : "btn-jet"}" data-guide-read="${esc(g.id)}" ${isRead ? "disabled" : ""}>${isRead ? "Изучено ✓" : "Отметить"}</button>
                </div>
              </article>
            `;
            })
            .join("")}
        </div>

        <div class="two-col-grid">
          <div class="concierge-panel">
            <strong style="font-size:15.5px">${esc(partner.manager.name)} · ${esc(partner.name)}</strong>
            <div style="font-size:13px;color:var(--ink-secondary)">${esc(partner.manager.role)} · ${esc(partner.manager.hours)}. Документы принимаются через ${esc(partner.botName)}.</div>
            <div style="display:flex;flex-wrap:wrap;gap:8px">
              <a class="btn btn-jet btn-sm" href="tel:${esc(partner.manager.phone.replace(/[^+\d]/g, ""))}">${ICONS.phone}<span>${esc(partner.manager.phone)}</span></a>
              <button type="button" class="btn btn-hairline btn-sm" id="copy-tg-btn">${ICONS.telegram}<span>${esc(partner.manager.telegram)}</span></button>
            </div>
          </div>

          <div class="concierge-panel">
            <strong style="font-size:15.5px">Независимая сверка статуса dongchedi.ru</strong>
            <div style="font-size:13px;color:var(--ink-secondary)">Если менеджер партнёра не отвечает или вы хотите сверить дату погрузки напрямую с экспортным центром в Китае — отправьте запрос.</div>
            <div>
              <button type="button" class="btn btn-crimson btn-sm" id="open-escalation-btn-2">${ICONS.alert}<span>Запросить проверку в dongchedi.ru</span></button>
            </div>
          </div>
        </div>
      </section>
    `;
  }

  function generatePngCard() {
    const sc = getScenario();
    const stages = computeStages();
    const doneCount = stages.filter((s) => s.computedStatus === "done").length;
    const pct = Math.round((doneCount / stages.length) * 100);
    const activeStage = stages.find((s) => s.computedStatus === "active") || stages[stages.length - 1];

    const c = document.createElement("canvas");
    c.width = 900;
    c.height = 1120;
    const ctx = c.getContext("2d");

    ctx.fillStyle = "#F7F6F2";
    ctx.fillRect(0, 0, c.width, c.height);

    const img = new Image();
    img.onload = function () {
      ctx.save();
      ctx.beginPath();
      ctx.roundRect(48, 120, 804, 480, 12);
      ctx.clip();
      ctx.drawImage(img, 48, 120, 804, 480);
      ctx.restore();

      ctx.fillStyle = "#787880";
      ctx.font = "700 18px Golos Text, sans-serif";
      ctx.fillText(`${getPartner().name.toUpperCase()}  |  TRACK YOUR CAR · DONGCHEDI.RU`, 52, 74);

      ctx.fillStyle = "#0D0D0F";
      ctx.font = "800 50px Golos Text, sans-serif";
      ctx.fillText(sc.carName, 52, 675);

      ctx.fillStyle = "#45454B";
      ctx.font = "500 23px Golos Text, sans-serif";
      ctx.fillText(`${sc.exteriorColor} · ${sc.routeLabel} · ${sc.baseName} → ${getCity().short}`, 52, 720);

      ctx.fillStyle = "#B21E28";
      ctx.font = "800 34px Golos Text, sans-serif";
      ctx.fillText(`${pct}% маршрута · ${doneCount} из ${stages.length} этапов`, 52, 810);

      ctx.fillStyle = "#0D0D0F";
      ctx.font = "600 22px Golos Text, sans-serif";
      ctx.fillText(`Активный этап: ${formatCityTokens(activeStage.title)}`, 52, 858);

      ctx.strokeStyle = "#D2CFC6";
      ctx.beginPath(); ctx.moveTo(52, 916); ctx.lineTo(848, 916); ctx.stroke();

      ctx.fillStyle = "#787880";
      ctx.font = "600 21px JetBrains Mono, monospace";
      ctx.fillText(isVinVisible() ? `VIN ${sc.vin}` : "VIN ОЖИДАЕТСЯ", 52, 976);
      ctx.fillText(`№ ${sc.dealNumber}`, 52, 1016);

      const url = c.toDataURL("image/png");
      openDialog(
        "Открытка маршрута",
        `<img src="${url}" alt="${esc(sc.carName)}" style="width:100%;max-width:420px;margin:0 auto;border:1px solid var(--line);border-radius:8px">
         <div style="display:flex;justify-content:center"><a class="btn btn-jet btn-sm" href="${url}" download="track-${esc(sc.dealNumber)}.png">${ICONS.download}<span>Скачать PNG</span></a></div>`
      );
    };
    img.src = sc.media.front;
  }

  function renderMain() {
    document.getElementById("app-root").innerHTML =
      renderGarageHero() +
      renderMilestonesSection() +
      renderAtlasSection() +
      renderConfiguratorSection() +
      renderStatementSection();
  }

  function renderAll() {
    renderHeader();
    renderDrawer();
    renderMain();
  }

  /* ---------- Events & Curtain Wipe Drag ---------- */

  document.addEventListener("input", function (e) {
    if (e.target.id === "curtain-slider") {
      state.curtainPct = Number(e.target.value);
      const layer = document.getElementById("curtain-interior-layer");
      const div = document.getElementById("curtain-divider");
      const hdl = document.getElementById("curtain-handle");
      if (layer) layer.style.clipPath = `inset(0 0 0 ${state.curtainPct}%)`;
      if (div) div.style.left = `${state.curtainPct}%`;
      if (hdl) hdl.style.left = `${state.curtainPct}%`;
    }
  });

  document.addEventListener("click", function (e) {
    if (e.target.closest("#drawer-toggle-btn") || e.target.closest("#drawer-close-btn")) {
      state.drawerOpen = !state.drawerOpen;
      renderDrawer();
      return;
    }

    if (e.target.closest("#theme-toggle-btn")) {
      state.theme = state.theme === "light" ? "dark" : "light";
      renderHeader();
      return;
    }

    const routeBtn = e.target.closest("[data-route]");
    if (routeBtn) {
      state.routeId = routeBtn.getAttribute("data-route");
      state.selectedMilestoneIdx = null;
      state.selectedWaypointIdx = null;
      state.vinJustRevealed = false;
      renderAll();
      return;
    }

    const cityBtn = e.target.closest("[data-city]");
    if (cityBtn) {
      state.cityId = cityBtn.getAttribute("data-city");
      renderAll();
      showToast("Смета и карта перестроены под таможню: " + getCity().short);
      return;
    }

    const viewModeBtn = e.target.closest("[data-view-mode]");
    if (viewModeBtn) {
      state.viewMode = viewModeBtn.getAttribute("data-view-mode");
      renderMain();
      return;
    }

    if (e.target.closest("#advance-stage-btn")) {
      const sc = getScenario();
      const prevVin = isVinVisible();
      const cur = state.cursorByRoute[sc.id];
      if (cur < sc.stages.length) {
        state.cursorByRoute[sc.id] = cur + 1;
        state.vinJustRevealed = !prevVin && isVinVisible();
        state.selectedMilestoneIdx = null;
        state.selectedWaypointIdx = null;
        renderAll();
        showToast(state.vinJustRevealed ? "Завод выпустил автомобиль — присвоен VIN " + sc.vin : "Этап CRM выполнен — вехи обновлены");
      } else {
        showToast("Сделка завершена — ключи выданы владельцу");
      }
      return;
    }

    if (e.target.closest("#reset-demo-btn")) {
      const sc = getScenario();
      state.cursorByRoute[sc.id] = sc.defaultCursor;
      state.selectedMilestoneIdx = null;
      state.selectedWaypointIdx = null;
      state.vinJustRevealed = false;
      renderAll();
      showToast("Сценарий сброшен к исходной точке");
      return;
    }

    if (e.target.closest("#vin-copy-btn")) {
      const sc = getScenario();
      if (isVinVisible()) {
        if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(sc.vin).catch(() => {});
        showToast("VIN " + sc.vin + " скопирован");
      } else {
        showToast("VIN появится после выпуска с завода (нажмите «Следующий этап CRM»)");
      }
      return;
    }

    if (e.target.closest("#simulate-bot-btn")) {
      const sc = getScenario();
      const waiting = sc.clientTasks.filter((t) => t.status === "waiting" && !state.completedClientTasks[sc.id + ":" + t.id]);
      if (waiting.length) {
        state.completedClientTasks[sc.id + ":" + waiting[0].id] = true;
        renderAll();
        showToast("API: Telegram-бот передал скан в CRM (+ " + rub(waiting[0].bonus) + ")");
      }
      return;
    }

    const msBtn = e.target.closest("[data-milestone-idx]");
    if (msBtn) {
      state.selectedMilestoneIdx = Number(msBtn.getAttribute("data-milestone-idx"));
      state.showAllStages = false;
      renderMain();
      return;
    }

    if (e.target.closest("#toggle-all-stages-btn")) {
      state.showAllStages = !state.showAllStages;
      renderMain();
      return;
    }

    const unwrapBtn = e.target.closest("[data-unwrap]");
    if (unwrapBtn) {
      state.unwrappedReports[unwrapBtn.getAttribute("data-unwrap")] = true;
      renderMain();
      showToast("Фотопортфолио раскрыто и сохранено в хронике");
      return;
    }

    const vidBtn = e.target.closest("[data-video-chap]");
    if (vidBtn) {
      state.activeVideoChapter[vidBtn.getAttribute("data-video-rep")] = vidBtn.getAttribute("data-video-chap");
      renderMain();
      return;
    }

    const paintBtn = e.target.closest("[data-paint-part]");
    if (paintBtn) {
      state.selectedPaintPart = paintBtn.getAttribute("data-paint-part");
      renderMain();
      return;
    }

    const thumbBtn = e.target.closest("[data-lightbox-src]");
    if (thumbBtn) {
      openDialog(
        thumbBtn.getAttribute("data-lightbox-cap"),
        `<img src="${esc(thumbBtn.getAttribute("data-lightbox-src"))}" alt="" style="width:100%;max-height:65vh;object-fit:contain;border-radius:6px;background:#111">
         <div style="font-size:12.5px;color:var(--ink-muted)">${esc(thumbBtn.getAttribute("data-lightbox-meta"))}</div>`
      );
      return;
    }

    const wpNode = e.target.closest("[data-waypoint-idx]");
    if (wpNode) {
      state.selectedWaypointIdx = Number(wpNode.getAttribute("data-waypoint-idx"));
      renderMain();
      return;
    }

    const jumpEl = e.target.closest("[data-jump-stage]");
    if (jumpEl) {
      const code = jumpEl.getAttribute("data-jump-stage");
      const stages = computeStages();
      const milestones = buildMilestones(stages);
      const msIdx = milestones.findIndex((m) => m.stages.some((s) => s.code === code));
      if (msIdx >= 0) {
        state.selectedMilestoneIdx = msIdx;
        state.showAllStages = false;
      }
      renderMain();
      setTimeout(() => {
        const el = document.getElementById("stage-" + code) || document.getElementById("milestones");
        if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
      }, 40);
      return;
    }

    if (e.target.closest("#generate-png-card-btn")) {
      generatePngCard();
      return;
    }

    const focusUpsell = e.target.closest("[data-focus-upsell]");
    if (focusUpsell) {
      const id = focusUpsell.getAttribute("data-focus-upsell");
      state.focusedUpsellId = id;
      state.upsellCategory = "all";
      renderMain();
      return;
    }

    const catBtn = e.target.closest("[data-upsell-cat]");
    if (catBtn) {
      state.upsellCategory = catBtn.getAttribute("data-upsell-cat");
      renderMain();
      return;
    }

    const toggleUpsell = e.target.closest("[data-upsell-id]");
    if (toggleUpsell && !toggleUpsell.disabled) {
      const id = toggleUpsell.getAttribute("data-upsell-id");
      const scId = getScenario().id;
      const cur = state.selectedUpsells[scId] || [];
      state.selectedUpsells[scId] = cur.includes(id) ? cur.filter((x) => x !== id) : [...cur, id];
      state.confirmedUpsells[scId] = false;
      renderMain();
      return;
    }

    if (e.target.closest("#confirm-upsell-btn")) {
      state.confirmedUpsells[getScenario().id] = true;
      renderMain();
      showToast("Выбранные опции добавлены в смету выдачи");
      return;
    }

    const guideBtn = e.target.closest("[data-guide-read]");
    if (guideBtn && !guideBtn.disabled) {
      state.readGuides[guideBtn.getAttribute("data-guide-read")] = true;
      renderHeader();
      renderMain();
      showToast("Памятка отмечена — бонусы зачислены");
      return;
    }

    const receiptBtn = e.target.closest("[data-tranche]");
    if (receiptBtn) {
      const tr = getScenario().finance.tranches.find((t) => t.id === receiptBtn.getAttribute("data-tranche"));
      if (tr) {
        openDialog(
          tr.title,
          `<div style="display:grid;gap:6px">
            <div class="ledger-row"><span>Сделка</span><strong class="mono">${esc(getScenario().dealNumber)}</strong></div>
            <div class="ledger-row"><span>Документ</span><span>${esc(tr.doc)}</span></div>
            <div class="ledger-row"><span>Дата / Условие</span><span class="tnum">${esc(formatCityTokens(tr.date))}</span></div>
            <div class="ledger-row"><span>Сумма</span><strong class="tnum" style="font-size:17px">${rub(tr.amount)}</strong></div>
          </div>`
        );
      }
      return;
    }

    if (e.target.closest("#open-escalation-btn") || e.target.closest("#open-escalation-btn-2")) {
      const sc = getScenario();
      openDialog(
        "Независимая сверка статуса в dongchedi.ru",
        `<form id="escalation-form" style="display:grid;gap:12px">
          <div style="font-size:13.5px;color:var(--ink-secondary)">Сделка <strong class="mono">${esc(sc.dealNumber)}</strong> (${esc(sc.carName)}).</div>
          <select class="form-input"><option>Менеджер партнёра не отвечает более 4 часов</option><option>Уточнить фактическую дату погрузки / границы</option><option>Вопрос по фотоотчёту</option></select>
          <textarea class="form-input" rows="3" placeholder="Ваш комментарий..."></textarea>
          <div style="display:flex;justify-content:flex-end;gap:8px">
            <button type="button" class="btn btn-hairline btn-sm" id="esc-cancel">Отмена</button>
            <button type="submit" class="btn btn-crimson btn-sm">Отправить запрос</button>
          </div>
        </form>`
      );
      return;
    }

    if (e.target.closest("#copy-tg-btn")) {
      const tg = getPartner().manager.telegram;
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(tg).catch(() => {});
      showToast("Контакт " + tg + " скопирован");
      return;
    }

    if (e.target.closest("#dialog-close-btn") || e.target.closest("#esc-cancel")) closeDialog();
  });

  document.addEventListener("change", function (e) {
    if (e.target.id === "partner-select") {
      state.partnerId = e.target.value;
      renderAll();
      showToast("White-label партнёр: " + getPartner().name);
    } else if (e.target.id === "toggle-bonus-apply") {
      state.useBonusesOnUpsell = e.target.checked;
      renderMain();
    }
  });

  document.addEventListener("submit", function (e) {
    if (e.target.id === "escalation-form") {
      e.preventDefault();
      closeDialog();
      showToast("Обращение зарегистрировано в контроле качества dongchedi.ru");
    }
  });

  document.getElementById("gallery-dialog").addEventListener("click", function (e) {
    if (e.target === this) closeDialog();
  });

  renderAll();
})();
