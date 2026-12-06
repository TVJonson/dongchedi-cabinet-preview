(function () {
  "use strict";

  const DATA = window.CABINET_DATA;

  const ICONS = {
    showroom: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"/><circle cx="7" cy="17" r="2"/><path d="M9 17h6"/><circle cx="17" cy="17" r="2"/></svg>',
    radar: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/></svg>',
    timeline: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12h4l3-9 4 18 3-9h4"/></svg>',
    atelier: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l1.9 5.8h6.1l-4.9 3.6 1.9 5.8L12 14.6l-5 3.6 1.9-5.8L4 8.8h6.1z"/></svg>',
    finance: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="14" x="2" y="5" rx="2"/><line x1="2" x2="22" y1="10" y2="10"/></svg>',
    check: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>',
    clock: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
    lock: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="18" height="11" x="3" y="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>',
    shield: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>',
    copy: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="14" height="14" x="8" y="8" rx="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>',
    telegram: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/></svg>',
    camera: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/><circle cx="12" cy="13" r="3"/></svg>',
    branch: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="6" x2="6" y1="3" y2="15"/><circle cx="18" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M18 9a9 9 0 0 1-9 9"/></svg>',
    gift: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="8" width="18" height="4" rx="1"/><path d="M12 8v13"/><path d="M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7"/><path d="M7.5 8a2.5 2.5 0 0 1 0-5A4.8 8 0 0 1 12 8a4.8 8 0 0 1 4.5-5 2.5 2.5 0 0 1 0 5"/></svg>',
    sun: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>',
    moon: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>',
    phone: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>',
    doc: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14 2 14 8 20 8"/></svg>',
    alert: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><line x1="12" x2="12" y1="8" y2="12"/><line x1="12" x2="12.01" y1="16" y2="16"/></svg>',
    play: '<svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><polygon points="6 3 20 12 6 21 6 3"/></svg>',
    pause: '<svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg>',
    download: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/></svg>'
  };

  const VIDEO_CHAPTERS = [
    { id: "c1", time: "0:00", sec: 0, label: "Обход кузова 360°", note: "Осмотр зазоров, оптики и стёкол по кругу" },
    { id: "c2", time: "0:24", sec: 24, label: "Табличка VIN", note: "Крупный план номера кузова и даты выпуска" },
    { id: "c3", time: "0:48", sec: 48, label: "Салон и экран", note: "Осмотр кожи, пробега и тестового запуска" },
    { id: "c4", time: "1:12", sec: 72, label: "Ключи и багажник", note: "Два ключа, штатный набор, документы" }
  ];

  const state = {
    view: "showroom",
    routeId: "dealer",
    cityId: "moscow",
    partnerId: "autozakaz",
    theme: "dark",
    angle: "front",
    standOpen: false,
    stageFilter: "all",
    upsellCategory: "all",
    activeHotspotId: "ppf_front",
    useBonusesOnUpsell: true,
    selectedWaypointIdx: null,
    selectedPaintPart: "fender_fr",
    cinemaPhotoIdx: {},
    activeVideoChapter: {},
    videoPlaying: {},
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
    expandedGuides: { g_aito_1: true, g_li_1: true, g_zk_1: true, g_tk_1: true },
    highlightedStageCode: null,
    toastTimer: null,
    radarRafId: null,
    videoTimerId: null
  };

  function rub(val) {
    return new Intl.NumberFormat("ru-RU").format(Math.round(val)) + " ₽";
  }

  function cny(val) {
    return new Intl.NumberFormat("ru-RU").format(Math.round(val)) + " CNY";
  }

  function esc(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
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
      if (cursor === sc.defaultCursor) {
        computedStatus = st.status;
      } else if (idx < cursor) {
        computedStatus = "done";
      } else if (idx === cursor) {
        computedStatus = "active";
      }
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

  function countUnreadReports() {
    const sc = getScenario();
    return computeStages().filter(
      (s) => s.computedStatus === "done" && s.report && s.sealedByDefault && !state.unwrappedReports[sc.id + ":" + s.report.id]
    ).length;
  }

  function getUnreadReportStage() {
    const sc = getScenario();
    return computeStages().find(
      (s) => s.computedStatus === "done" && s.report && s.sealedByDefault && !state.unwrappedReports[sc.id + ":" + s.report.id]
    );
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
    const el = document.getElementById("toast-banner");
    el.innerHTML = ICONS.shield + "<span>" + esc(msg) + "</span>";
    el.classList.add("is-visible");
    clearTimeout(state.toastTimer);
    state.toastTimer = setTimeout(() => el.classList.remove("is-visible"), 3400);
  }

  function openDialog(title, htmlContent) {
    const dlg = document.getElementById("lounge-dialog");
    document.getElementById("dialog-title").textContent = title;
    document.getElementById("dialog-body").innerHTML = htmlContent;
    if (typeof dlg.showModal === "function") dlg.showModal();
    else dlg.setAttribute("open", "open");
  }

  function closeDialog() {
    const dlg = document.getElementById("lounge-dialog");
    if (typeof dlg.close === "function" && dlg.open) dlg.close();
    else dlg.removeAttribute("open");
  }

  /* ---------- Topbar, Stand Popover & Floating Dock ---------- */

  function renderTopbar() {
    const sc = getScenario();
    const partner = getPartner();
    document.getElementById("topbar-brand").innerHTML = `
      <div class="partner-crest" style="background:${esc(partner.color)}">${esc(partner.badge)}</div>
      <div class="brand-names">
        <span class="partner-name">${esc(partner.name)}</span>
        <span class="brand-cross" aria-hidden="true">×</span>
        <span class="dongchedi-mark">${ICONS.shield}<span>dongchedi.ru</span></span>
      </div>
    `;

    document.getElementById("topbar-telemetry").innerHTML = `
      <span class="live-dot" aria-hidden="true"></span>
      <span class="mono">${esc(sc.geoLabel)}</span>
    `;

    document.getElementById("topbar-bonus-btn").innerHTML = `
      ${ICONS.gift}
      <span><span class="bonus-label">Бонусы: </span>${rub(computeBonusBalance())}</span>
    `;

    document.getElementById("theme-toggle-btn").innerHTML = state.theme === "dark" ? ICONS.sun : ICONS.moon;
    document.documentElement.setAttribute("data-theme", state.theme);
  }

  function renderStandPopover() {
    const pop = document.getElementById("stand-popover");
    pop.hidden = !state.standOpen;
    document.getElementById("stand-toggle-btn").setAttribute("aria-expanded", String(state.standOpen));

    document.getElementById("route-switcher").innerHTML = Object.values(DATA.scenarios)
      .map((r) => `<button type="button" class="stand-chip ${r.id === state.routeId ? "is-active" : ""}" data-route="${r.id}">${esc(r.routeLabel)}</button>`)
      .join("");

    document.getElementById("city-switcher").innerHTML = Object.values(DATA.customsCities)
      .map((c) => `<button type="button" class="stand-chip ${c.id === state.cityId ? "is-active" : ""}" data-city="${c.id}">${esc(c.short)}</button>`)
      .join("");

    document.getElementById("partner-select").innerHTML = Object.values(DATA.partners)
      .map((p) => `<option value="${p.id}" ${p.id === state.partnerId ? "selected" : ""}>${esc(p.name)}</option>`)
      .join("");
  }

  function renderDock() {
    const unread = countUnreadReports();
    const cartCount = getSelectedUpsellItems().length;
    const items = [
      { id: "showroom", label: "Шоурум", icon: ICONS.showroom },
      { id: "radar", label: "Радар и паспорт", icon: ICONS.radar },
      { id: "timeline", label: "Хроника CRM", icon: ICONS.timeline, badge: unread > 0 ? unread : null },
      { id: "atelier", label: "Ателье допов", icon: ICONS.atelier, badge: cartCount > 0 ? cartCount : null },
      { id: "finance", label: "Смета и связь", icon: ICONS.finance }
    ];

    document.getElementById("floating-dock").innerHTML = items
      .map(
        (it) => `
      <button type="button" class="dock-item ${state.view === it.id ? "is-active" : ""}" data-view="${it.id}">
        ${it.icon}
        <span>${esc(it.label)}</span>
        ${it.badge ? `<span class="dock-badge tnum">${it.badge}</span>` : ""}
      </button>
    `
      )
      .join("");
  }

  /* ---------- VIEW 1: SHOWROOM ---------- */

  function renderShowroomView() {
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

    const circumference = 2 * Math.PI * 33;
    const dashOffset = circumference * (1 - pct / 100);

    const angles = [
      { key: "front", label: "0° Спереди" },
      { key: "side", label: "90° Сбоку" },
      { key: "rear", label: "180° Сзади" },
      { key: "interior", label: "Салон" }
    ];

    const unreadStage = getUnreadReportStage();
    const waitingTasks = sc.clientTasks.filter(
      (t) => t.status === "waiting" && !state.completedClientTasks[sc.id + ":" + t.id]
    );

    const dispatchBlock = unreadStage
      ? `
      <div class="presskit-card">
        <div class="presskit-blur-bg" aria-hidden="true">
          ${unreadStage.report.photos.slice(0, 3).map((p) => `<img src="${esc(p.src)}" alt="">`).join("")}
        </div>
        <div class="presskit-content">
          <div style="display:grid;gap:4px">
            <span style="font-size:11.5px;font-weight:700;color:#8AB4FF;letter-spacing:0.06em;text-transform:uppercase">Новое поступление из КНР</span>
            <strong style="font-size:17px">${esc(unreadStage.report.title)}</strong>
            <span style="font-size:12.5px;color:rgba(255,255,255,0.75)">${esc(unreadStage.report.location)} · ${unreadStage.report.photos.length} фото + видеоглавы</span>
          </div>
          <button type="button" class="btn btn-sapphire" id="hero-open-dispatch-btn">
            ${ICONS.camera}
            <span>Открыть фоторепортаж</span>
          </button>
        </div>
      </div>
    `
      : `
      <div class="atelier-card" style="background:var(--surface-2)">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap">
          <div>
            <strong style="font-size:15px">Все репортажи открыты</strong>
            <div style="font-size:12.5px;color:var(--ink-muted)">Следующий фотоотчёт прилетит автоматически при смене этапа CRM</div>
          </div>
          <button type="button" class="btn btn-outline btn-sm" data-view="timeline">Хроника CRM →</button>
        </div>
      </div>
    `;

    const botChecklistHtml = sc.clientTasks
      .map((t) => {
        const done = t.status === "done" || Boolean(state.completedClientTasks[sc.id + ":" + t.id]);
        return `
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;padding:10px 12px;border-radius:12px;border:1px solid ${done ? "var(--line)" : "rgba(224,130,86,0.38)"};background:${done ? "var(--surface-2)" : "var(--copper-soft)"}">
          <div style="display:flex;align-items:center;gap:10px;min-width:0">
            <span style="width:20px;height:20px;border-radius:50%;display:grid;place-items:center;background:${done ? "var(--emerald-soft)" : "var(--copper)"};color:${done ? "var(--emerald)" : "#fff"};flex-shrink:0">${done ? ICONS.check : ICONS.clock}</span>
            <div style="min-width:0">
              <div style="font-size:13px;font-weight:700">${esc(t.title)}</div>
              <div style="font-size:11.5px;color:var(--ink-muted)">${esc(done ? (t.status === "done" ? t.meta : "Принято из Telegram-бота ✓") : t.meta)}</div>
            </div>
          </div>
          <span class="sla-pill ok tnum">+${rub(t.bonus)}</span>
        </div>
      `;
      })
      .join("");

    return `
      <section class="studio-stage" id="studio-stage" style="--car-glow:${esc(sc.carGlow)}">
        <div class="studio-backdrop">
          <img class="studio-car-photo ${vinVisible ? "" : "is-preorder"}" id="studio-parallax-img" src="${esc(sc.media[state.angle] || sc.media.front)}" alt="${esc(sc.carName)}">
          <div class="studio-vignette"></div>
        </div>

        <div class="studio-top">
          <div class="studio-headline">
            <h1 class="studio-car-name">${esc(sc.carName)}</h1>
            <div class="studio-spec-line">
              <span>${esc(sc.trimName)}</span>
              <span class="swatch"><span class="swatch-dot" style="background:${esc(sc.exteriorHex)}"></span>${esc(sc.exteriorColor)}</span>
              <span class="swatch"><span class="swatch-dot" style="background:${esc(sc.interiorHex)}"></span>${esc(sc.interiorColor)}</span>
            </div>
            <div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:4px">
              <span class="pill-btn" style="background:rgba(9,11,15,0.72);color:#fff;border-color:rgba(255,255,255,0.16)">${esc(sc.routeLabel)} · ${esc(sc.baseName)}</span>
              <span class="pill-btn" style="background:rgba(9,11,15,0.72);color:#fff;border-color:rgba(255,255,255,0.16)">${esc(sc.powerSpec)}</span>
            </div>
          </div>

          <div class="chrono-dial">
            <div class="chrono-ring-wrap">
              <svg width="78" height="78" viewBox="0 0 78 78" aria-hidden="true">
                <circle cx="39" cy="39" r="33" fill="none" stroke="rgba(255,255,255,0.14)" stroke-width="4.5"></circle>
                <circle cx="39" cy="39" r="33" fill="none" stroke="#4D84FF" stroke-width="4.5" stroke-linecap="round" stroke-dasharray="${circumference.toFixed(1)}" stroke-dashoffset="${dashOffset.toFixed(1)}" transform="rotate(-90 39 39)"></circle>
              </svg>
              <div class="chrono-center">
                <span class="chrono-days tnum">${etaDays}</span>
                <span class="chrono-unit">дней</span>
              </div>
            </div>
            <div class="chrono-meta">
              <span style="font-size:11.5px;color:rgba(242,239,233,0.68)">Выдача в ${esc(city.prep)}</span>
              <strong style="font-size:14.5px">${esc(formatCityTokens(activeStage.title))}</strong>
              <span class="tnum" style="font-size:12px;color:#2DD488">${pct}% пути · ${doneCount} из ${stages.length} этапов CRM</span>
            </div>
          </div>
        </div>

        <div class="studio-bottom">
          <div class="turntable-box">
            <div class="turntable-ticks" role="group" aria-label="Подиум 360°">
              ${angles
                .map((a) => `<button type="button" class="angle-btn ${state.angle === a.key ? "is-active" : ""}" data-angle="${a.key}">${a.label}</button>`)
                .join("")}
            </div>
          </div>

          <div style="display:flex;flex-wrap:wrap;gap:10px">
            <button type="button" class="btn btn-ghost btn-sm" data-view="radar">${ICONS.radar}<span>Открыть живой радар</span></button>
            <button type="button" class="btn btn-platinum btn-sm" data-view="atelier">${ICONS.atelier}<span>Настроить допуслуги</span></button>
          </div>
        </div>
      </section>

      <section class="atelier-objects-grid" aria-label="Цифровой ключ владельца и события">
        <div class="keycard-stage">
          <div class="titanium-keycard" id="titanium-keycard">
            <div class="keycard-sheen"></div>
            <div class="keycard-top">
              <div>
                <div style="font-size:11px;letter-spacing:0.12em;text-transform:uppercase;color:rgba(242,239,233,0.62)">Digital Owner Keycard</div>
                <div style="font-size:18px;font-weight:800;margin-top:4px">${esc(sc.clientName)}</div>
              </div>
              <div class="keycard-chip" aria-hidden="true"></div>
            </div>

            <div style="position:relative;display:grid;gap:8px">
              <button type="button" class="keycard-vin-btn ${vinVisible ? (state.vinJustRevealed ? "is-revealed" : "") : "is-pending"}" id="vin-copy-btn">
                <span class="mono">${vinVisible ? "VIN " + esc(sc.vin) : "ЗАВОДСКАЯ ЛИНИЯ · VIN ОЖИДАЕТСЯ"}</span>
                ${vinVisible ? ICONS.copy : ICONS.clock}
              </button>
              <div style="font-size:12.5px;color:rgba(242,239,233,0.68)">${esc(sc.carName)} · ${esc(sc.exteriorColor)} · Оплата: ${esc(sc.paymentMethod)}</div>
            </div>

            <div class="keycard-foot">
              <div>
                <div style="font-size:11px;color:rgba(242,239,233,0.55)">Договор</div>
                <div class="mono" style="font-size:13px;font-weight:700">${esc(sc.dealNumber)}</div>
              </div>
              <div>
                <div style="font-size:11px;color:rgba(242,239,233,0.55)">Партнёр</div>
                <div style="font-size:13px;font-weight:700">${esc(partner.name)}</div>
              </div>
              <div>
                <div style="font-size:11px;color:rgba(242,239,233,0.55)">Бонусный счёт</div>
                <div class="tnum" style="font-size:14px;font-weight:800;color:#2DD488">${rub(computeBonusBalance())}</div>
              </div>
            </div>
          </div>
        </div>

        <div class="dispatch-action-stack">
          ${dispatchBlock}
          <div class="atelier-card">
            <div style="display:flex;justify-content:space-between;align-items:baseline;gap:8px;flex-wrap:wrap">
              <strong style="font-size:16px">Что ждёт CRM в Telegram-боте</strong>
              <span style="font-size:12px;color:var(--ink-muted)">${esc(partner.botName)}</span>
            </div>
            <div style="display:grid;gap:8px">${botChecklistHtml}</div>
            ${
              waitingTasks.length > 0
                ? `<div style="display:flex;flex-wrap:wrap;gap:8px">
                     <button type="button" class="btn btn-sapphire btn-sm" id="simulate-bot-btn">${ICONS.telegram}<span>Симулировать API: бот принял документ ✓</span></button>
                     <button type="button" class="btn btn-outline btn-sm" id="open-escalation-btn">Связаться с контролем Dongchedi</button>
                   </div>`
                : `<div class="sla-pill ok" style="width:fit-content">Все обязательные документы переданы в CRM ✓</div>`
            }
          </div>
        </div>
      </section>
    `;
  }

  /* ---------- VIEW 2: 60FPS CANVAS RADAR & 2-PAGE EXPORT PASSPORT ---------- */

  function renderRadarPassportView() {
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

    const stampDefs = [
      { code: "vehicle_assignment", seal: "БРОНЬ", sub: "РЕЗЕРВ КНР", title: "Фиксация авто", color: "#1E50DC", tilt: "-3deg" },
      { code: "payment", seal: "ОПЛАТА", sub: "ВАЛЮТНЫЙ", title: "Средства в КНР", color: "#0E8354", tilt: "2.5deg" },
      { code: sc.vinStageCode, seal: "VIN", sub: "ЗАВОД / БАЗА", title: isVinVisible() ? "VIN присвоен" : "VIN ожидается", color: "#5E1926", tilt: "-2deg" },
      { code: "modification", seal: "СЕРВИС", sub: "МОДИФИКАЦИЯ", title: "Доработка КНР", color: "#1E50DC", tilt: "3deg" },
      { code: "border_arrival", seal: "СКЛАД", sub: sc.baseName.toUpperCase(), title: "База границы", color: "#0E8354", tilt: "-2.5deg" },
      { code: "export_certificate", seal: "ЭКСПОРТ", sub: "ЛИЦЕНЗИЯ", title: "Сертификат КНР", color: "#B85A34", tilt: "1.8deg" },
      { code: "cmr", seal: "CMR", sub: "ТРАНЗИТ", title: "Граница и трал", color: "#1E50DC", tilt: "-3.2deg" },
      { code: "rf_customs", seal: "ТАМОЖНЯ", sub: getCity().short.toUpperCase(), title: "ТПО и пошлина", color: "#0E8354", tilt: "2.2deg" },
      { code: "rf_epts", seal: "ЭПТС", sub: "СБКТС РФ", title: "Паспорт РФ", color: "#5E1926", tilt: "-1.5deg" },
      { code: "rf_handover", seal: "ВЫДАЧА", sub: "КЛЮЧИ", title: "Передача авто", color: "#0E8354", tilt: "2deg" }
    ];

    const available = stampDefs.filter((s) => stages.some((st) => st.code === s.code) || s.code === "rf_handover");
    const stampedCount = available.filter((s) => doneCodes.has(s.code)).length;

    const stampsHtml = available
      .map((item, idx) => {
        const st = stages.find((x) => x.code === item.code);
        const isDone = st && st.computedStatus === "done";
        const isActive = st && st.computedStatus === "active";
        const ink = isDone ? item.color : isActive ? "#1E50DC" : "#6C6558";
        const svgSeal =
          idx % 2 === 0
            ? `<svg class="stamp-seal-svg" viewBox="0 0 80 80" style="transform:rotate(${isDone ? item.tilt : "0deg"});opacity:${isDone ? 1 : isActive ? 0.9 : 0.32}"><circle cx="40" cy="40" r="34" fill="none" stroke="${ink}" stroke-width="2.2" ${isDone ? "" : 'stroke-dasharray="4 4"'}/><circle cx="40" cy="40" r="28" fill="none" stroke="${ink}" stroke-width="1"/><text x="40" y="34" text-anchor="middle" font-size="9.5" font-weight="800" fill="${ink}" letter-spacing="0.8">${esc(item.seal)}</text><line x1="18" y1="40" x2="62" y2="40" stroke="${ink}" stroke-width="0.9"/><text x="40" y="51" text-anchor="middle" font-size="7" font-weight="700" fill="${ink}">${esc(item.sub.slice(0, 11))}</text></svg>`
            : `<svg class="stamp-seal-svg" viewBox="0 0 80 80" style="transform:rotate(${isDone ? item.tilt : "0deg"});opacity:${isDone ? 1 : isActive ? 0.9 : 0.32}"><rect x="8" y="16" width="64" height="48" rx="8" fill="none" stroke="${ink}" stroke-width="2.2" ${isDone ? "" : 'stroke-dasharray="4 4"'}/><rect x="13" y="21" width="54" height="38" rx="5" fill="none" stroke="${ink}" stroke-width="1"/><text x="40" y="37" text-anchor="middle" font-size="9.5" font-weight="800" fill="${ink}" letter-spacing="0.8">${esc(item.seal)}</text><text x="40" y="49" text-anchor="middle" font-size="7" font-weight="700" fill="${ink}">${esc(item.sub.slice(0, 11))}</text></svg>`;

        return `
          <button type="button" class="ink-stamp-card ${isDone ? "is-stamped" : isActive ? "is-active" : ""}" data-jump-stage="${esc(item.code)}">
            ${svgSeal}
            <strong style="font-size:12.5px">${esc(item.title)}</strong>
            <span class="tnum" style="font-size:11px;color:var(--paper-muted)">${esc(st ? st.date : "Ожидается")}</span>
          </button>
        `;
      })
      .join("");

    return `
      <section class="radar-shell" aria-label="Живой радар доставки">
        <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:flex-end;gap:12px">
          <div>
            <h1 style="margin:0;font-size:clamp(22px,2.4vw,28px);font-weight:800">Бортовой радар маршрута Китай → РФ</h1>
            <div style="font-size:13.5px;color:var(--ink-muted);margin-top:4px">Живой телеметрический трек автомобиля. Нажмите на любую точку маршрута на карте, чтобы проверить статус узла.</div>
          </div>
          <span class="sla-pill ok tnum">Пройдено ${new Intl.NumberFormat("ru-RU").format(passedKm)} из ${new Intl.NumberFormat("ru-RU").format(totalKm)} км</span>
        </div>

        <div class="radar-hud-row">
          <div><div style="font-size:11px;color:#8D96A6">Текущий узел</div><strong style="font-size:14.5px">${esc(points[activeIdx].title)}</strong></div>
          <div><div style="font-size:11px;color:#8D96A6">Площадка</div><strong style="font-size:14.5px">${esc(points[activeIdx].city)}</strong></div>
          <div><div style="font-size:11px;color:#8D96A6">Погода и режим</div><strong style="font-size:14.5px">${esc(points[activeIdx].weather)}</strong></div>
          <div><div style="font-size:11px;color:#8D96A6">Осталось пути</div><strong class="tnum" style="font-size:14.5px">${new Intl.NumberFormat("ru-RU").format(remainingKm)} км</strong></div>
        </div>

        <div class="radar-canvas-box">
          <canvas class="radar-canvas" id="radar-canvas" width="1120" height="400"></canvas>
        </div>

        <div class="radar-checkpoint-bar">
          <div>
            <strong>${esc(inspected.title)}</strong> · <span style="color:#B7BECB">${esc(inspected.city)} · ${esc(inspected.weather)}</span>
          </div>
          <div style="display:flex;align-items:center;gap:10px">
            <span class="tnum" style="color:#B7BECB">${esc(inspected.date || "По графику")}</span>
            <button type="button" class="btn btn-sapphire btn-sm" data-jump-stage="${esc(inspected.stageCode)}">Перейти к этапу</button>
          </div>
        </div>
      </section>

      <section class="passport-spread" aria-label="Разворот экспортного паспорта">
        <div class="passport-left-page">
          <div style="display:grid;gap:12px">
            <div class="mono" style="font-size:11px;letter-spacing:0.12em;color:#8D96A6">EXPORT PASSPORT · DONGCHEDI</div>
            <img src="${esc(sc.media.front)}" alt="${esc(sc.carName)}" style="width:100%;aspect-ratio:16/10;object-fit:cover;border-radius:12px;border:1px solid rgba(255,255,255,0.12)">
            <div>
              <strong style="font-size:20px">${esc(sc.carName)}</strong>
              <div style="font-size:12.5px;color:#8D96A6;margin-top:2px">${esc(sc.trimName)}</div>
            </div>
            <div style="display:grid;gap:6px;padding-top:10px;border-top:1px solid rgba(255,255,255,0.10);font-size:12.5px">
              <div style="display:flex;justify-content:space-between"><span style="color:#8D96A6">Владелец</span><strong>${esc(sc.clientName)}</strong></div>
              <div style="display:flex;justify-content:space-between"><span style="color:#8D96A6">VIN</span><strong class="mono">${isVinVisible() ? esc(sc.vin) : "Ожидается"}</strong></div>
              <div style="display:flex;justify-content:space-between"><span style="color:#8D96A6">Назначение</span><strong>${esc(getCity().short)}</strong></div>
            </div>
          </div>

          <button type="button" class="btn btn-sapphire" id="generate-png-card-btn">
            ${ICONS.download}
            <span>Сгенерировать открытку PNG</span>
          </button>
        </div>

        <div class="passport-right-page">
          <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;padding-bottom:12px;border-bottom:1px dashed var(--paper-line)">
            <div>
              <div class="mono" style="font-size:11px;letter-spacing:0.1em;color:var(--paper-muted)">CONTROLS &amp; CUSTOMS SEALS</div>
              <h2 style="margin:4px 0 0;font-size:21px;font-weight:800">Печати прохождения этапов</h2>
            </div>
            <span class="sla-pill ok tnum">Открыто ${stampedCount} из ${available.length}</span>
          </div>
          <div class="stamps-grid">${stampsHtml}</div>
        </div>
      </section>
    `;
  }

  function startRadarAnimation() {
    cancelAnimationFrame(state.radarRafId);
    const canvas = document.getElementById("radar-canvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const sc = getScenario();
    const stages = computeStages();
    const points = getProjectedWaypoints(sc, stages);

    let activeIdx = points.findIndex((p) => p.status === "active");
    if (activeIdx < 0) {
      const doneIdxs = points.map((p, i) => (p.status === "done" ? i : -1)).filter((i) => i >= 0);
      activeIdx = doneIdxs.length ? doneIdxs[doneIdxs.length - 1] : 0;
    }

    const startTime = performance.now();

    function drawPoly(pts, fill, stroke) {
      ctx.beginPath();
      pts.forEach((p, idx) => (idx === 0 ? ctx.moveTo(p[0], p[1]) : ctx.lineTo(p[0], p[1])));
      ctx.closePath();
      ctx.fillStyle = fill;
      ctx.fill();
      ctx.strokeStyle = stroke;
      ctx.lineWidth = 1.2;
      ctx.stroke();
    }

    function frame(now) {
      if (!document.getElementById("radar-canvas")) return;
      const t = Math.max(0, (now - startTime) * 0.001);
      const w = canvas.width;
      const h = canvas.height;

      ctx.clearRect(0, 0, w, h);

      // Subtle atmospheric backdrop
      const bgGrad = ctx.createRadialGradient(w * 0.6, h * 0.45, 20, w * 0.55, h * 0.5, w * 0.7);
      bgGrad.addColorStop(0, "#131B2A");
      bgGrad.addColorStop(1, "#07090E");
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, w, h);

      // Coordinate Grid
      ctx.strokeStyle = "rgba(255,255,255,0.045)";
      ctx.lineWidth = 1;
      for (let x = 140; x < w; x += 160) {
        ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke();
      }
      for (let y = 80; y < h; y += 90) {
        ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
      }

      // Landmass polygons (Russia/Siberia/Far East, Mongolia, China)
      drawPoly([[70, 85], [180, 54], [360, 44], [580, 38], [830, 48], [1030, 74], [1060, 120], [1015, 170], [980, 228], [932, 212], [885, 178], [760, 158], [620, 162], [470, 152], [320, 144], [185, 152], [95, 142]], "rgba(255,255,255,0.032)", "rgba(255,255,255,0.09)");
      drawPoly([[520, 168], [700, 165], [770, 198], [690, 226], [545, 215]], "rgba(255,255,255,0.02)", "rgba(255,255,255,0.07)");
      drawPoly([[505, 225], [745, 210], [895, 192], [925, 235], [860, 278], [845, 348], [730, 375], [590, 364], [515, 315]], "rgba(77,132,255,0.065)", "rgba(77,132,255,0.22)");

      // Regional watermarks
      ctx.fillStyle = "rgba(255,255,255,0.18)";
      ctx.font = "700 11px Golos Text, sans-serif";
      ctx.fillText("ЕВРОПЕЙСКАЯ РФ", 150, 74);
      ctx.fillText("СИБИРЬ", 525, 102);
      ctx.fillText("ПРИМОРЬЕ", 895, 132);
      ctx.fillText("КИТАЙ", 665, 294);

      // Draw full dashed trajectory
      ctx.save();
      ctx.setLineDash([6, 7]);
      ctx.strokeStyle = "rgba(255,255,255,0.22)";
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(points[0].mx, points[0].my);
      for (let i = 1; i < points.length; i++) {
        const a = points[i - 1], b = points[i];
        const cx = (a.mx + b.mx) / 2;
        const cy = Math.min(a.my, b.my) - Math.abs(a.mx - b.mx) * 0.08;
        ctx.quadraticCurveTo(cx, cy, b.mx, b.my);
      }
      ctx.stroke();
      ctx.restore();

      // Draw completed solid glowing trajectory up to activeIdx + animated flow particle
      if (activeIdx > 0) {
        const grad = ctx.createLinearGradient(points[0].mx, points[0].my, points[activeIdx].mx, points[activeIdx].my);
        grad.addColorStop(0, "#2DD488");
        grad.addColorStop(1, "#4D84FF");
        ctx.strokeStyle = grad;
        ctx.lineWidth = 3.5;
        ctx.beginPath();
        ctx.moveTo(points[0].mx, points[0].my);
        for (let i = 1; i <= activeIdx; i++) {
          const a = points[i - 1], b = points[i];
          const cx = (a.mx + b.mx) / 2;
          const cy = Math.min(a.my, b.my) - Math.abs(a.mx - b.mx) * 0.08;
          ctx.quadraticCurveTo(cx, cy, b.mx, b.my);
        }
        ctx.stroke();

        // Animated telemetry packet travelling along completed segments
        const pCycle = (t * 0.45) % 1;
        const segFloat = pCycle * activeIdx;
        const sIdx = Math.min(activeIdx - 1, Math.floor(segFloat));
        const u = segFloat - sIdx;
        const a = points[sIdx], b = points[sIdx + 1];
        const cx = (a.mx + b.mx) / 2;
        const cy = Math.min(a.my, b.my) - Math.abs(a.mx - b.mx) * 0.08;
        const px = (1 - u) * (1 - u) * a.mx + 2 * (1 - u) * u * cx + u * u * b.mx;
        const py = (1 - u) * (1 - u) * a.my + 2 * (1 - u) * u * cy + u * u * b.my;
        ctx.beginPath();
        ctx.arc(px, py, 4, 0, Math.PI * 2);
        ctx.fillStyle = "#FFFFFF";
        ctx.fill();
      }

      // Expanding sonar rings at active hub
      const hub = points[activeIdx];
      [0, 0.5].forEach((offset) => {
        const phase = (t * 0.55 + offset) % 1;
        ctx.beginPath();
        ctx.arc(hub.mx, hub.my, 10 + phase * 34, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(77, 132, 255, ${(1 - phase) * 0.55})`;
        ctx.lineWidth = 1.8;
        ctx.stroke();
      });

      // Draw waypoint nodes & labels
      const inspectedIdx = state.selectedWaypointIdx !== null ? state.selectedWaypointIdx : activeIdx;
      points.forEach((p, idx) => {
        const isDone = p.status === "done";
        const isActive = idx === activeIdx;
        const isSel = idx === inspectedIdx;
        ctx.beginPath();
        ctx.arc(p.mx, p.my, isActive ? 9 : 6.5, 0, Math.PI * 2);
        ctx.fillStyle = isDone ? "#2DD488" : isActive ? "#4D84FF" : "#181E2B";
        ctx.fill();
        ctx.lineWidth = isSel ? 2.8 : 1.8;
        ctx.strokeStyle = isSel ? "#FFFFFF" : isDone ? "#2DD488" : isActive ? "#FFFFFF" : "#566178";
        ctx.stroke();

        ctx.fillStyle = "#F2EFE9";
        ctx.font = "700 11.5px Golos Text, sans-serif";
        ctx.textAlign = "center";
        const labelY = idx % 2 === 0 ? p.my - 16 : p.my + 22;
        ctx.fillText(p.title, p.mx, labelY);
      });

      state.radarRafId = requestAnimationFrame(frame);
    }

    state.radarRafId = requestAnimationFrame(frame);

    canvas.onclick = function (ev) {
      const rect = canvas.getBoundingClientRect();
      const x = ((ev.clientX - rect.left) / rect.width) * canvas.width;
      const y = ((ev.clientY - rect.top) / rect.height) * canvas.height;
      let bestIdx = null;
      let bestDist = 42;
      points.forEach((p, idx) => {
        const d = Math.hypot(p.mx - x, p.my - y);
        if (d < bestDist) {
          bestDist = d;
          bestIdx = idx;
        }
      });
      if (bestIdx !== null) {
        state.selectedWaypointIdx = bestIdx;
        renderMain();
      }
    };
  }

  function generateShareCardPng() {
    const sc = getScenario();
    const stages = computeStages();
    const doneCount = stages.filter((s) => s.computedStatus === "done").length;
    const pct = Math.round((doneCount / stages.length) * 100);
    const activeStage = stages.find((s) => s.computedStatus === "active") || stages[stages.length - 1];

    const c = document.createElement("canvas");
    c.width = 900;
    c.height = 1120;
    const ctx = c.getContext("2d");

    const bg = ctx.createLinearGradient(0, 0, 0, c.height);
    bg.addColorStop(0, "#0A0C10");
    bg.addColorStop(1, "#141822");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, c.width, c.height);

    const img = new Image();
    img.onload = function () {
      ctx.save();
      ctx.beginPath();
      ctx.roundRect(48, 120, 804, 480, 28);
      ctx.clip();
      ctx.drawImage(img, 48, 120, 804, 480);
      ctx.restore();

      ctx.fillStyle = "#8D96A6";
      ctx.font = "700 20px Golos Text, sans-serif";
      ctx.fillText(`${getPartner().name.toUpperCase()} × DONGCHEDI.RU`, 52, 74);

      ctx.fillStyle = "#F2EFE9";
      ctx.font = "800 50px Golos Text, sans-serif";
      ctx.fillText(sc.carName, 52, 675);

      ctx.fillStyle = "#B7BECB";
      ctx.font = "500 24px Golos Text, sans-serif";
      ctx.fillText(`${sc.exteriorColor} · ${sc.routeLabel} · ${sc.baseName} → ${getCity().short}`, 52, 720);

      ctx.fillStyle = "#2DD488";
      ctx.font = "800 38px Golos Text, sans-serif";
      ctx.fillText(`${pct}% маршрута пройдено`, 52, 815);

      ctx.fillStyle = "#F2EFE9";
      ctx.font = "600 24px Golos Text, sans-serif";
      ctx.fillText(`Текущий этап: ${formatCityTokens(activeStage.title)}`, 52, 862);

      ctx.strokeStyle = "rgba(255,255,255,0.14)";
      ctx.beginPath(); ctx.moveTo(52, 920); ctx.lineTo(848, 920); ctx.stroke();

      ctx.fillStyle = "#8D96A6";
      ctx.font = "600 22px JetBrains Mono, monospace";
      ctx.fillText(isVinVisible() ? `VIN ${sc.vin}` : "ЗАВОДСКАЯ ЛИНИЯ · VIN ОЖИДАЕТСЯ", 52, 980);
      ctx.fillText(`№ ${sc.dealNumber}`, 52, 1020);

      const url = c.toDataURL("image/png");
      openDialog(
        "Персональная открытка для отправки",
        `
        <img src="${url}" alt="Открытка ${esc(sc.carName)}" style="width:100%;max-width:420px;margin:0 auto;border-radius:16px;border:1px solid var(--line-strong)">
        <div style="display:flex;justify-content:center;gap:10px">
          <a class="btn btn-sapphire btn-sm" href="${url}" download="dongchedi-${esc(sc.dealNumber)}.png">${ICONS.download}<span>Скачать PNG (900×1120)</span></a>
        </div>
      `
      );
    };
    img.src = sc.media.front;
  }

  /* ---------- VIEW 3: TIMELINE + CINEMA UNBOXING + LASER-SCAN ---------- */

  function renderLaserBodyDiagram(readings) {
    const byId = {};
    readings.forEach((r) => { byId[r.id] = r; });
    const sel = byId[state.selectedPaintPart] || readings[0];

    const fill = (id) => {
      const r = byId[id];
      const act = state.selectedPaintPart === id;
      if (r && r.status === "warn") return act ? "rgba(224,130,86,0.44)" : "rgba(224,130,86,0.22)";
      return act ? "rgba(45,212,136,0.36)" : "rgba(45,212,136,0.16)";
    };
    const stroke = (id) => {
      const r = byId[id];
      if (state.selectedPaintPart === id) return "var(--sapphire)";
      return r && r.status === "warn" ? "var(--copper)" : "var(--emerald)";
    };

    return `
      <div class="inspection-layout">
        <svg class="body-svg" viewBox="0 0 220 340" role="img" aria-label="Лазерная схема замеров кузова">
          <rect x="44" y="22" width="132" height="296" rx="34" fill="var(--surface)" stroke="var(--line-strong)" stroke-width="2"/>
          <path class="body-part" data-paint-part="hood" d="M 56 36 Q 110 26 164 36 L 158 100 L 62 100 Z" fill="${fill("hood")}" stroke="${stroke("hood")}" stroke-width="2"/>
          <text x="110" y="72" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--ink)">Капот</text>
          <path d="M 64 104 L 156 104 L 150 134 L 70 134 Z" fill="var(--surface-2)" stroke="var(--line-strong)" stroke-width="1"/>
          <rect class="body-part" data-paint-part="roof" x="68" y="138" width="84" height="92" rx="10" fill="${fill("roof")}" stroke="${stroke("roof")}" stroke-width="2"/>
          <text x="110" y="187" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--ink)">Крыша</text>
          <path class="body-part" data-paint-part="door_fl" d="M 46 112 L 64 116 L 64 218 L 46 218 Z" fill="${fill("door_fl")}" stroke="${stroke("door_fl")}" stroke-width="2"/>
          <path class="body-part" data-paint-part="door_fr" d="M 156 116 L 174 112 L 174 218 L 156 218 Z" fill="${fill("door_fr")}" stroke="${stroke("door_fr")}" stroke-width="2"/>
          <path class="body-part" data-paint-part="fender_fr" d="M 164 42 L 176 48 L 176 108 L 158 104 Z" fill="${fill("fender_fr")}" stroke="${stroke("fender_fr")}" stroke-width="2"/>
          <path class="body-part" data-paint-part="trunk" d="M 64 252 L 156 252 L 164 304 Q 110 314 56 304 Z" fill="${fill("trunk")}" stroke="${stroke("trunk")}" stroke-width="2"/>
          <text x="110" y="284" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--ink)">Багажник</text>
        </svg>

        <div style="display:grid;gap:12px">
          <div style="display:flex;justify-content:space-between;align-items:baseline;gap:8px;flex-wrap:wrap">
            <strong style="font-size:15px">${esc(sel.part)} · <span class="mono">${esc(sel.value)}</span></strong>
            <span class="sla-pill ${sel.status === "warn" ? "copper" : "ok"}">${sel.status === "warn" ? "Косметический подкрас" : "Заводской окрас"}</span>
          </div>
          <div style="font-size:13px;color:var(--ink-secondary)">${esc(sel.note || "")}</div>
          <div class="paint-grid">
            ${readings
              .map(
                (p) => `
              <button type="button" class="paint-cell ${state.selectedPaintPart === p.id ? "is-selected" : ""}" data-paint-part="${esc(p.id)}">
                <span>${esc(p.part)}</span>
                <span class="mono" style="font-weight:700;color:${p.status === "warn" ? "var(--copper)" : "var(--emerald)"}">${esc(p.value)}</span>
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
    const icon = st.computedStatus === "done" ? ICONS.check : st.computedStatus === "active" ? ICONS.clock : ICONS.lock;
    const dotCls = st.computedStatus === "done" ? "done" : st.computedStatus === "active" ? "active" : "locked";
    const slaCls = st.computedStatus === "done" ? "ok" : st.computedStatus === "active" ? "active" : "locked";
    const statusText = st.computedStatus === "done" ? "Выполнено" : st.computedStatus === "active" ? "В работе" : "Ожидает";

    let reportBlock = "";
    if (st.report && st.computedStatus === "done") {
      const repKey = sc.id + ":" + st.report.id;
      const isSealed = st.sealedByDefault && !state.unwrappedReports[repKey];

      if (isSealed) {
        const imgs = st.report.photos.slice(0, 3);
        while (imgs.length < 3 && st.report.photos.length) imgs.push(st.report.photos[0]);
        reportBlock = `
          <div class="presskit-inline">
            <div class="presskit-blur-bg" aria-hidden="true">${imgs.map((p) => `<img src="${esc(p.src)}" alt="">`).join("")}</div>
            <div class="presskit-content">
              <div style="display:grid;gap:4px">
                <span style="font-size:11px;font-weight:700;color:#8AB4FF;letter-spacing:0.06em;text-transform:uppercase">Запечатанный фоторепортаж · ${st.report.photos.length} фото</span>
                <strong style="font-size:15.5px;color:#fff">${esc(st.report.title)}</strong>
                <span style="font-size:12px;color:rgba(255,255,255,0.72)">${esc(st.report.location)} · ${esc(st.report.timestamp)}</span>
              </div>
              <button type="button" class="btn btn-sapphire btn-sm unwrap-btn" data-unwrap="${esc(repKey)}">
                ${ICONS.camera}
                <span>Раскрыть репортаж</span>
              </button>
            </div>
          </div>
        `;
      } else {
        const activePhotoIdx = Math.min(st.report.photos.length - 1, state.cinemaPhotoIdx[repKey] || 0);
        const mainPhoto = st.report.photos[activePhotoIdx];
        const chapId = state.activeVideoChapter[repKey] || "c1";
        const chapIdx = VIDEO_CHAPTERS.findIndex((c) => c.id === chapId);
        const chap = VIDEO_CHAPTERS[Math.max(0, chapIdx)];
        const playing = Boolean(state.videoPlaying[repKey]);
        const progressPct = Math.round(((Math.max(0, chapIdx) + 1) / VIDEO_CHAPTERS.length) * 100);

        reportBlock = `
          <div class="report-cinema">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap">
              <span style="font-size:12.5px;color:var(--ink-muted)">${esc(st.report.location)} · ${esc(st.report.timestamp)}</span>
              <span class="sla-pill ok">${ICONS.shield} Проверено Dongchedi</span>
            </div>
            <div style="font-size:13.5px;color:var(--ink-secondary)">${esc(st.report.summary)}</div>
            ${st.report.paintReadings ? renderLaserBodyDiagram(st.report.paintReadings) : ""}
            <img class="cinema-stage-img" src="${esc(mainPhoto.src)}" alt="${esc(mainPhoto.caption)}">
            <div class="cinema-strip">
              ${st.report.photos
                .map(
                  (ph, idx) => `
                <button type="button" class="cinema-thumb ${idx === activePhotoIdx ? "is-active" : ""}" data-cinema-rep="${esc(repKey)}" data-cinema-idx="${idx}">
                  <img src="${esc(ph.src)}" alt="${esc(ph.caption)}">
                </button>
              `
                )
                .join("")}
            </div>
            <div class="video-player-bar">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap">
                <div style="display:flex;align-items:center;gap:10px">
                  <button type="button" class="btn btn-sapphire btn-sm toggle-video-btn" data-video-toggle="${esc(repKey)}">
                    ${playing ? ICONS.pause : ICONS.play}
                    <span>${playing ? "Пауза" : "Смотреть видеообзор"}</span>
                  </button>
                  <span class="mono" style="font-size:12.5px">${esc(chap.time)} / 01:36</span>
                  <span style="font-size:12.5px;color:var(--ink-secondary)">${esc(chap.note)}</span>
                </div>
              </div>
              <div class="video-track"><div class="video-fill" style="width:${progressPct}%"></div></div>
              <div style="display:flex;flex-wrap:wrap;gap:6px">
                ${VIDEO_CHAPTERS.map(
                  (c) =>
                    `<button type="button" class="filter-pill ${c.id === chap.id ? "is-active" : ""}" data-video-rep="${esc(repKey)}" data-video-chap="${c.id}">${esc(c.time)} ${esc(c.label)}</button>`
                ).join("")}
              </div>
            </div>
          </div>
        `;
      }
    } else if (st.futureArtifact && st.computedStatus !== "done") {
      reportBlock = `
        <div style="display:flex;align-items:center;gap:8px;padding:8px 12px;border-radius:10px;border:1px dashed var(--line-strong);font-size:12px;color:var(--ink-muted)">
          ${ICONS.lock}
          <span>После завершения откроется артефакт: ${esc(st.futureArtifact)}</span>
        </div>
      `;
    }

    return `
      <div class="stage-row is-${st.computedStatus}" id="stage-${esc(st.code)}" ${state.highlightedStageCode === st.code ? 'style="border-color:var(--sapphire);box-shadow:0 0 0 3px var(--sapphire-soft)"' : ""}>
        <div class="stage-main">
          <div class="stage-left">
            <div class="stage-dot ${dotCls}">${icon}</div>
            <div style="display:grid;gap:3px;min-width:0">
              <strong style="font-size:14.5px">${esc(formatCityTokens(st.title))}</strong>
              <div style="display:flex;flex-wrap:wrap;gap:4px 10px;font-size:12px;color:var(--ink-muted)">
                <span>${esc(dept)}</span>
                <span>·</span>
                <span class="mono">${esc(st.code)}</span>
                ${st.note ? `<span>· ${esc(st.note)}</span>` : ""}
              </div>
            </div>
          </div>
          <div class="stage-right">
            <span class="sla-pill ${slaCls}">${esc(statusText)} · SLA ${esc(st.sla)}</span>
            <span class="tnum" style="font-size:12px;color:var(--ink-muted)">${esc(formatCityTokens(st.date))}</span>
          </div>
        </div>
        ${reportBlock}
      </div>
    `;
  }

  function renderTimelineView() {
    const stages = computeStages();
    const filters = [
      { id: "all", label: `Все (${stages.length})` },
      { id: "active", label: "В работе и впереди" },
      { id: "media", label: "Фото и инспекция" },
      { id: "done", label: "Завершённые" }
    ];

    const filtered = stages.filter((st) => {
      if (state.stageFilter === "active") return st.computedStatus === "active" || st.computedStatus === "locked";
      if (state.stageFilter === "media") return Boolean(st.report || st.futureArtifact);
      if (state.stageFilter === "done") return st.computedStatus === "done";
      return true;
    });

    const phaseMeta = {
      1: "Бронирование, инвойс и валютные расчёты",
      2: "Логистика в Китае, сервис и база",
      3: "Погрузка, граница и транзит",
      4: "Таможня РФ, СБКТС, ЭПТС и выдача"
    };

    const phasesHtml = [1, 2, 3, 4]
      .map((pNum) => {
        const items = filtered.filter((s) => s.phase === pNum);
        if (!items.length) return "";
        const doneInP = stages.filter((s) => s.phase === pNum && s.computedStatus === "done").length;
        const totInP = stages.filter((s) => s.phase === pNum).length;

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
                  <div style="display:flex;align-items:center;gap:6px;font-size:12px;font-weight:700;color:var(--sapphire)">
                    ${ICONS.branch}<span>Параллельные ветки CRM (выполняются одновременно)</span>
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

        return `
          <div class="phase-block">
            <div style="display:flex;justify-content:space-between;align-items:center">
              <strong style="font-size:16px">${esc(phaseMeta[pNum])}</strong>
              <span class="sla-pill locked tnum">${doneInP}/${totInP}</span>
            </div>
            <div style="display:grid;gap:10px">${blocks.join("")}</div>
          </div>
        `;
      })
      .join("");

    return `
      <section class="atelier-card">
        <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:flex-end;gap:12px">
          <div>
            <h1 style="margin:0;font-size:clamp(22px,2.4vw,28px);font-weight:800">Хроника сделки CRM и фоторепортажи</h1>
            <div style="font-size:13.5px;color:var(--ink-muted);margin-top:4px">Реальная структура маршрута из «Оптимизации»: параллельные процессы, сроки SLA и проверка каждого фото/видео из Китая.</div>
          </div>
          <div class="filter-pills">
            ${filters.map((f) => `<button type="button" class="filter-pill ${state.stageFilter === f.id ? "is-active" : ""}" data-stage-filter="${f.id}">${esc(f.label)}</button>`).join("")}
          </div>
        </div>
        <div style="display:grid;gap:20px">${phasesHtml}</div>
      </section>
    `;
  }

  /* ---------- VIEW 4: ATELIER HOTSPOTS ON CAR PHOTO ---------- */

  function renderAtelierView() {
    const sc = getScenario();
    const caps = computeStageCapabilities();
    const selectedIds = state.selectedUpsells[sc.id] || [];
    const hotspotItems = DATA.upsells.filter((u) => typeof u.hx === "number");
    const activeItem = hotspotItems.find((u) => u.id === state.activeHotspotId) || hotspotItems[0];

    const checkClosed = (u) =>
      (u.deadlineRule === "china_mod" && caps.chinaModClosed) ||
      (u.deadlineRule === "before_loading" && caps.loadingClosed);

    const activeClosed = checkClosed(activeItem);
    const activeSelected = !activeClosed && selectedIds.includes(activeItem.id);

    const cats = [
      { id: "all", label: "Все категории" },
      { id: "china_mod", label: "В Китае" },
      { id: "rus_media", label: "Русификация и SIM" },
      { id: "detailing", label: "Детейлинг" },
      { id: "insurance", label: "Страхование" },
      { id: "logistics_rf", label: "Доставка и ГИБДД" }
    ];

    const list = DATA.upsells.filter((u) => state.upsellCategory === "all" || u.category === state.upsellCategory);

    const chosen = getSelectedUpsellItems();
    const gross = chosen.reduce((a, u) => a + u.price, 0);
    const bonusBal = computeBonusBalance();
    const discount = state.useBonusesOnUpsell ? Math.min(bonusBal, gross) : 0;
    const net = Math.max(0, gross - discount);

    return `
      <section class="atelier-card">
        <div>
          <h1 style="margin:0;font-size:clamp(22px,2.4vw,28px);font-weight:800">Ателье дооснащения: ${esc(sc.carName)}</h1>
          <div style="font-size:13.5px;color:var(--ink-muted);margin-top:4px">Нажимайте на пульсирующие точки на автомобиле, чтобы подобрать доработку в Китае или подготовку к выдаче в РФ.</div>
        </div>

        <div class="hotspot-studio">
          <div class="hotspot-photo-stage">
            <img src="${esc(sc.media.front)}" alt="${esc(sc.carName)} — интерактивные зоны">
            ${hotspotItems
              .map((u, idx) => {
                const isAct = u.id === activeItem.id;
                const isSel = !checkClosed(u) && selectedIds.includes(u.id);
                return `<button type="button" class="hotspot-pin ${isAct ? "is-active" : ""} ${isSel ? "is-selected-item" : ""}" style="left:${u.hx}%;top:${u.hy}%" data-hotspot-id="${esc(u.id)}" aria-label="${esc(u.zone)}">${isSel ? "✓" : idx + 1}</button>`;
              })
              .join("")}
          </div>

          <div class="hotspot-inspector">
            <div style="display:grid;gap:10px">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap">
                <span class="sla-pill active">${esc(activeItem.zone)}</span>
                <span class="sla-pill ${activeClosed ? "locked" : activeItem.deadlineRule === "always" ? "ok" : "copper"}">
                  ${activeClosed ? "Окно в КНР закрыто" : activeItem.deadlineRule === "china_mod" ? "Успеваем в сервисе КНР" : activeItem.deadlineRule === "before_loading" ? "Дедлайн до погрузки" : "Доступно до выдачи"}
                </span>
              </div>
              <strong style="font-size:18px;line-height:1.25">${esc(activeItem.name)}</strong>
              <div style="font-size:13.5px;color:var(--ink-secondary)">${esc(activeItem.desc)}</div>
            </div>

            <div style="display:grid;gap:12px;padding-top:12px;border-top:1px solid var(--line)">
              <div style="display:flex;justify-content:space-between;align-items:baseline">
                <span style="font-size:13px;color:var(--ink-muted)">Стоимость опции</span>
                <strong class="tnum" style="font-size:22px">${rub(activeItem.price)}</strong>
              </div>
              <button type="button" class="btn ${activeSelected ? "btn-platinum" : "btn-sapphire"}" data-upsell-id="${esc(activeItem.id)}" ${activeClosed ? "disabled" : ""}>
                ${activeClosed ? "Этап в Китае уже пройден" : activeSelected ? "Убрать из пакета ✓" : "Добавить к моему автомобилю"}
              </button>
            </div>
          </div>
        </div>
      </section>

      <section class="atelier-card">
        <div class="filter-pills">
          ${cats.map((c) => `<button type="button" class="filter-pill ${state.upsellCategory === c.id ? "is-active" : ""}" data-upsell-cat="${c.id}">${esc(c.label)}</button>`).join("")}
        </div>

        <div class="upsell-grid">
          ${list
            .map((u) => {
              const closed = checkClosed(u);
              const sel = !closed && selectedIds.includes(u.id);
              return `
              <article class="upsell-card ${sel ? "is-selected" : ""} ${closed ? "is-closed" : ""}">
                <div style="display:grid;gap:6px">
                  <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap">
                    <span style="font-size:12px;font-weight:700;color:var(--ink-muted)">${esc(u.categoryLabel)}</span>
                    <span class="sla-pill ${closed ? "locked" : u.deadlineRule === "always" ? "ok" : "copper"}">
                      ${closed ? "Этап пройден" : u.deadlineRule === "china_mod" ? "До отправки на базу" : u.deadlineRule === "before_loading" ? "До погрузки" : "К выдаче"}
                    </span>
                  </div>
                  <strong style="font-size:15px">${esc(u.name)}</strong>
                  <div style="font-size:13px;color:var(--ink-secondary)">${esc(u.desc)}</div>
                </div>
                <div style="display:flex;justify-content:space-between;align-items:center;padding-top:10px;border-top:1px solid var(--line)">
                  <strong class="tnum" style="font-size:17px">${rub(u.price)}</strong>
                  <button type="button" class="btn btn-sm ${sel ? "btn-sapphire" : "btn-outline"}" data-upsell-id="${esc(u.id)}" ${closed ? "disabled" : ""}>
                    ${closed ? "Закрыто" : sel ? "В пакете ✓" : "Добавить"}
                  </button>
                </div>
              </article>
            `;
            })
            .join("")}
        </div>

        <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:14px;padding:18px 20px;border-radius:18px;background:#0D1017;color:#fff;border:1px solid rgba(255,255,255,0.12)">
          <div style="display:grid;gap:4px">
            <span style="font-size:12.5px;color:#9BA3B4">Выбрано: <strong style="color:#fff">${chosen.length}</strong> · Бонусная скидка: <strong style="color:#2DD488">−${rub(discount)}</strong></span>
            <strong class="tnum" style="font-size:22px">Итого допуслуги: ${rub(net)}</strong>
            <label style="display:inline-flex;align-items:center;gap:7px;font-size:12px;color:#9BA3B4;cursor:pointer">
              <input type="checkbox" id="toggle-bonus-apply" ${state.useBonusesOnUpsell ? "checked" : ""}>
              <span>Списать накопленные бонусы (${rub(bonusBal)})</span>
            </label>
          </div>
          <button type="button" class="btn btn-sapphire" id="confirm-upsell-btn" ${chosen.length === 0 ? "disabled" : ""}>
            ${state.confirmedUpsells[sc.id] ? "Заявка зафиксирована в смете ✓" : "Подтвердить и добавить в смету"}
          </button>
        </div>
      </section>
    `;
  }

  /* ---------- VIEW 5: FINANCE + OWNER GUIDE + CONCIERGE ---------- */

  function renderFinanceConciergeView() {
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
    const segments = [
      { label: "Авто в КНР", val: carRub, color: "#E8E5DE" },
      { label: "Таможня и утиль", val: custRub, color: "#4D84FF" },
      { label: "Логистика и КНР", val: logRub, color: "#2DD488" },
      { label: "Брокер и допы", val: svcRub, color: "#E08256" }
    ];

    const readCount = sc.guides.filter((g) => state.readGuides[g.id]).length;

    return `
      <section class="atelier-card">
        <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:flex-end;gap:12px">
          <div>
            <h1 style="margin:0;font-size:clamp(22px,2.4vw,28px);font-weight:800">Финансовая архитектура сделки</h1>
            <div class="tnum" style="font-size:13.5px;color:var(--ink-muted);margin-top:4px">Цена в КНР: ${cny(fin.cnyPrice)} · Зафиксированный курс: ${fin.rateVtb.toFixed(3)} ₽/¥ от ${esc(fin.rateDate)}</div>
          </div>
          <div style="text-align:right">
            <div style="font-size:12px;color:var(--ink-muted)">Итого под ключ (${esc(city.short)})</div>
            <div class="tnum" style="font-size:32px;font-weight:800;line-height:1.1">${rub(grandTotal)}</div>
          </div>
        </div>

        <div class="cost-bar-track">
          ${segments.map((s) => `<div style="width:${((s.val / segSum) * 100).toFixed(1)}%;background:${s.color}"></div>`).join("")}
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:8px 18px;font-size:12.5px;color:var(--ink-secondary)">
          ${segments.map((s) => `<span style="display:inline-flex;align-items:center;gap:6px"><span style="width:9px;height:9px;border-radius:50%;background:${s.color}"></span>${esc(s.label)}: <strong class="tnum">${rub(s.val)}</strong></span>`).join("")}
        </div>

        <div class="finance-columns">
          <div>
            ${baseItems.map((it) => `<div class="ledger-row"><div><div>${esc(it.label)}</div><div style="font-size:12px;color:var(--ink-muted)">${esc(it.sub)}</div></div><strong class="tnum">${rub(it.rub)}</strong></div>`).join("")}
            ${upsellGross > 0 ? `<div class="ledger-row"><div><div>Выбранные допуслуги (${chosenUpsells.length})</div><div style="font-size:12px;color:var(--ink-muted)">${chosenUpsells.map((u) => esc(u.name)).join(", ")}</div></div><strong class="tnum">+${rub(upsellGross)}</strong></div>` : ""}
            ${appliedBonus > 0 ? `<div class="ledger-row"><div><div>Списание бонусов кабинета</div></div><strong class="tnum" style="color:var(--emerald)">−${rub(appliedBonus)}</strong></div>` : ""}
          </div>

          <div style="display:grid;gap:10px;align-content:start">
            <div style="font-size:14px;font-weight:700">График платежей · Остаток <span class="tnum" style="color:var(--copper)">${rub(remaining)}</span></div>
            ${fin.tranches
              .map((tr) => {
                const paid = tr.status === "paid";
                const amt = tr.id === "tr3" ? remaining : tr.amount;
                return `
                <div style="padding:14px;border-radius:14px;background:var(--surface-2);border:1px solid var(--line);display:grid;gap:6px">
                  <div style="display:flex;justify-content:space-between;align-items:center;gap:8px">
                    <strong style="font-size:13.5px">${esc(tr.title)}</strong>
                    <span class="sla-pill ${paid ? "ok" : "copper"}">${paid ? "Оплачено" : "Предстоит"}</span>
                  </div>
                  <div class="tnum" style="font-size:12px;color:var(--ink-muted)">${esc(formatCityTokens(tr.date))} · ${esc(tr.doc)}</div>
                  <div style="display:flex;justify-content:space-between;align-items:center;padding-top:4px">
                    <strong class="tnum" style="font-size:16px">${rub(amt)}</strong>
                    <button type="button" class="btn btn-outline btn-sm receipt-btn" data-tranche="${esc(tr.id)}">${ICONS.doc}<span>${paid ? "Квитанция" : "Детали"}</span></button>
                  </div>
                </div>
              `;
              })
              .join("")}
          </div>
        </div>
      </section>

      <section class="atelier-card">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap">
          <div>
            <h2 style="margin:0;font-size:20px;font-weight:800">Гид владельца: ${esc(sc.carName)}</h2>
            <div style="font-size:13px;color:var(--ink-muted)">Отмечайте памятки и получайте бонусы на допуслуги</div>
          </div>
          <span class="sla-pill ok tnum">Изучено ${readCount} из ${sc.guides.length}</span>
        </div>
        <div class="two-col">
          ${sc.guides
            .map((g) => {
              const isRead = Boolean(state.readGuides[g.id]);
              return `
              <div style="padding:16px;border-radius:16px;border:1px solid var(--line);background:var(--surface-2);display:grid;gap:10px">
                <strong style="font-size:15px">${esc(g.title)}</strong>
                <div style="font-size:13px;color:var(--ink-secondary)">${esc(formatCityTokens(g.summary))}</div>
                <ul style="margin:0;padding-left:18px;font-size:12.5px;color:var(--ink-muted);display:grid;gap:4px">
                  ${g.bullets.map((b) => `<li>${esc(formatCityTokens(b))}</li>`).join("")}
                </ul>
                <div style="display:flex;justify-content:space-between;align-items:center;padding-top:8px;border-top:1px solid var(--line)">
                  <span style="font-size:12px;color:var(--ink-muted)">${esc(g.readTime)} · +${rub(g.bonus)}</span>
                  <button type="button" class="btn btn-sm ${isRead ? "btn-outline" : "btn-sapphire"}" data-guide-read="${esc(g.id)}" ${isRead ? "disabled" : ""}>${isRead ? "Изучено ✓" : "Отметить"}</button>
                </div>
              </div>
            `;
            })
            .join("")}
        </div>
      </section>

      <section class="atelier-card">
        <div class="two-col">
          <div style="padding:18px;border-radius:16px;background:var(--surface-2);border:1px solid var(--line);display:grid;gap:12px">
            <strong style="font-size:16px">${esc(partner.manager.name)} · ${esc(partner.name)}</strong>
            <div style="font-size:13px;color:var(--ink-secondary)">${esc(partner.manager.role)} · ${esc(partner.manager.hours)}. Документы передаются через ${esc(partner.botName)}.</div>
            <div style="display:flex;flex-wrap:wrap;gap:8px">
              <a class="btn btn-platinum btn-sm" href="tel:${esc(partner.manager.phone.replace(/[^+\d]/g, ""))}">${ICONS.phone}<span>${esc(partner.manager.phone)}</span></a>
              <button type="button" class="btn btn-outline btn-sm" id="copy-tg-btn">${ICONS.telegram}<span>${esc(partner.manager.telegram)}</span></button>
            </div>
          </div>

          <div style="padding:18px;border-radius:16px;background:var(--surface-2);border:1px solid var(--line);display:grid;gap:12px">
            <strong style="font-size:16px">Контроль качества dongchedi.ru</strong>
            <div style="font-size:13px;color:var(--ink-secondary)">Все этапы, накладные CMR и фото из Китая поступают напрямую из экспортной системы. При задержке ответа менеджера запросите прямую сверку статуса.</div>
            <div>
              <button type="button" class="btn btn-sapphire btn-sm" id="open-escalation-btn">${ICONS.alert}<span>Запросить проверку статуса в dongchedi.ru</span></button>
            </div>
          </div>
        </div>
      </section>
    `;
  }

  function renderMain() {
    cancelAnimationFrame(state.radarRafId);
    const main = document.getElementById("lounge-main");
    let html = "";
    if (state.view === "showroom") html = renderShowroomView();
    else if (state.view === "radar") html = renderRadarPassportView();
    else if (state.view === "timeline") html = renderTimelineView();
    else if (state.view === "atelier") html = renderAtelierView();
    else if (state.view === "finance") html = renderFinanceConciergeView();

    main.innerHTML = `<div class="view-fade">${html}</div>`;
    if (state.view === "radar") startRadarAnimation();
  }

  function renderAll() {
    renderTopbar();
    renderStandPopover();
    renderDock();
    renderMain();
  }

  /* ---------- Interactive Physics: 3D Keycard Tilt & Showroom Parallax ---------- */

  document.addEventListener("mousemove", function (e) {
    const card = document.getElementById("titanium-keycard");
    if (card && e.target.closest("#titanium-keycard")) {
      const r = card.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width;
      const py = (e.clientY - r.top) / r.height;
      const rx = (0.5 - py) * 12;
      const ry = (px - 0.5) * 14;
      card.style.transform = `rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
      card.style.setProperty("--mx", `${(px * 100).toFixed(1)}%`);
      card.style.setProperty("--my", `${(py * 100).toFixed(1)}%`);
    } else if (card) {
      card.style.transform = "rotateX(0deg) rotateY(0deg)";
    }

    const stage = document.getElementById("studio-stage");
    const img = document.getElementById("studio-parallax-img");
    if (stage && img && e.target.closest("#studio-stage")) {
      const r = stage.getBoundingClientRect();
      const dx = ((e.clientX - r.left) / r.width - 0.5) * -14;
      const dy = ((e.clientY - r.top) / r.height - 0.5) * -10;
      img.style.transform = `scale(1.03) translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px)`;
    } else if (img) {
      img.style.transform = "scale(1) translate(0px, 0px)";
    }
  });

  /* ---------- Click & Change Delegation ---------- */

  document.addEventListener("click", function (e) {
    const viewBtn = e.target.closest("[data-view]");
    if (viewBtn) {
      state.view = viewBtn.getAttribute("data-view");
      renderDock();
      renderMain();
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    if (e.target.closest("#topbar-bonus-btn")) {
      state.view = "atelier";
      renderDock();
      renderMain();
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    if (e.target.closest("#stand-toggle-btn") || e.target.closest("#stand-close-btn")) {
      state.standOpen = !state.standOpen;
      renderStandPopover();
      return;
    }

    if (e.target.closest("#theme-toggle-btn")) {
      state.theme = state.theme === "dark" ? "light" : "dark";
      renderTopbar();
      return;
    }

    const routeBtn = e.target.closest("[data-route]");
    if (routeBtn) {
      state.routeId = routeBtn.getAttribute("data-route");
      state.angle = "front";
      state.vinJustRevealed = false;
      state.selectedWaypointIdx = null;
      state.highlightedStageCode = null;
      renderAll();
      return;
    }

    const cityBtn = e.target.closest("[data-city]");
    if (cityBtn) {
      state.cityId = cityBtn.getAttribute("data-city");
      renderAll();
      showToast("Маршрут и смета перестроены под таможню: " + getCity().short);
      return;
    }

    const angleBtn = e.target.closest("[data-angle]");
    if (angleBtn) {
      state.angle = angleBtn.getAttribute("data-angle");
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
        state.selectedWaypointIdx = null;
        renderAll();
        showToast(state.vinJustRevealed ? "Завод выпустил авто — присвоен VIN " + sc.vin + "!" : "Этап CRM закрыт — данные обновлены");
      } else {
        showToast("Автомобиль уже выдан владельцу!");
      }
      return;
    }

    if (e.target.closest("#reset-demo-btn")) {
      const sc = getScenario();
      state.cursorByRoute[sc.id] = sc.defaultCursor;
      state.vinJustRevealed = false;
      state.selectedWaypointIdx = null;
      renderAll();
      showToast("Сценарий возвращён к исходной точке");
      return;
    }

    if (e.target.closest("#vin-copy-btn")) {
      const sc = getScenario();
      if (isVinVisible()) {
        if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(sc.vin).catch(() => {});
        showToast("VIN " + sc.vin + " скопирован");
      } else {
        showToast("VIN появится сразу после выпуска авто с завода (нажмите «Следующий этап CRM»)");
      }
      return;
    }

    if (e.target.closest("#hero-open-dispatch-btn")) {
      const st = getUnreadReportStage();
      if (st) {
        state.unwrappedReports[getScenario().id + ":" + st.report.id] = true;
        state.view = "timeline";
        state.stageFilter = "media";
        state.highlightedStageCode = st.code;
        renderDock();
        renderMain();
        setTimeout(() => {
          const el = document.getElementById("stage-" + st.code);
          if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
        }, 40);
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

    const jumpEl = e.target.closest("[data-jump-stage]");
    if (jumpEl) {
      const code = jumpEl.getAttribute("data-jump-stage");
      state.view = "timeline";
      state.stageFilter = "all";
      state.highlightedStageCode = code;
      renderDock();
      renderMain();
      setTimeout(() => {
        const el = document.getElementById("stage-" + code);
        if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
      }, 40);
      return;
    }

    if (e.target.closest("#generate-png-card-btn")) {
      generateShareCardPng();
      return;
    }

    const unwrapBtn = e.target.closest("[data-unwrap]");
    if (unwrapBtn) {
      state.unwrappedReports[unwrapBtn.getAttribute("data-unwrap")] = true;
      renderDock();
      renderMain();
      showToast("Фоторепортаж из Китая раскрыт в режиме кинозала");
      return;
    }

    const cinThumb = e.target.closest("[data-cinema-idx]");
    if (cinThumb) {
      state.cinemaPhotoIdx[cinThumb.getAttribute("data-cinema-rep")] = Number(cinThumb.getAttribute("data-cinema-idx"));
      renderMain();
      return;
    }

    const vidChap = e.target.closest("[data-video-chap]");
    if (vidChap) {
      state.activeVideoChapter[vidChap.getAttribute("data-video-rep")] = vidChap.getAttribute("data-video-chap");
      renderMain();
      return;
    }

    const vidToggle = e.target.closest("[data-video-toggle]");
    if (vidToggle) {
      const repKey = vidToggle.getAttribute("data-video-toggle");
      state.videoPlaying[repKey] = !state.videoPlaying[repKey];
      clearInterval(state.videoTimerId);
      if (state.videoPlaying[repKey]) {
        state.videoTimerId = setInterval(() => {
          if (!state.videoPlaying[repKey] || state.view !== "timeline") {
            clearInterval(state.videoTimerId);
            return;
          }
          const curId = state.activeVideoChapter[repKey] || "c1";
          const nextIdx = (VIDEO_CHAPTERS.findIndex((c) => c.id === curId) + 1) % VIDEO_CHAPTERS.length;
          state.activeVideoChapter[repKey] = VIDEO_CHAPTERS[nextIdx].id;
          renderMain();
        }, 1800);
      }
      renderMain();
      return;
    }

    const paintPart = e.target.closest("[data-paint-part]");
    if (paintPart) {
      state.selectedPaintPart = paintPart.getAttribute("data-paint-part");
      renderMain();
      return;
    }

    const stFilter = e.target.closest("[data-stage-filter]");
    if (stFilter) {
      state.stageFilter = stFilter.getAttribute("data-stage-filter");
      renderMain();
      return;
    }

    const hotspotBtn = e.target.closest("[data-hotspot-id]");
    if (hotspotBtn) {
      state.activeHotspotId = hotspotBtn.getAttribute("data-hotspot-id");
      renderMain();
      return;
    }

    const upsellCat = e.target.closest("[data-upsell-cat]");
    if (upsellCat) {
      state.upsellCategory = upsellCat.getAttribute("data-upsell-cat");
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
      renderDock();
      renderMain();
      return;
    }

    if (e.target.closest("#confirm-upsell-btn")) {
      state.confirmedUpsells[getScenario().id] = true;
      renderMain();
      showToast("Пакет допуслуг зафиксирован и передан в работу");
      return;
    }

    const guideRead = e.target.closest("[data-guide-read]");
    if (guideRead && !guideRead.disabled) {
      state.readGuides[guideRead.getAttribute("data-guide-read")] = true;
      renderTopbar();
      renderMain();
      showToast("Памятка изучена — бонусы зачислены");
      return;
    }

    const receiptBtn = e.target.closest("[data-tranche]");
    if (receiptBtn) {
      const tr = getScenario().finance.tranches.find((t) => t.id === receiptBtn.getAttribute("data-tranche"));
      if (tr) {
        openDialog(
          tr.title,
          `<div style="display:grid;gap:8px">
            <div class="ledger-row"><span>Сделка</span><strong class="mono">${esc(getScenario().dealNumber)}</strong></div>
            <div class="ledger-row"><span>Документ</span><span>${esc(tr.doc)}</span></div>
            <div class="ledger-row"><span>Дата / Условие</span><span class="tnum">${esc(formatCityTokens(tr.date))}</span></div>
            <div class="ledger-row"><span>Сумма</span><strong class="tnum" style="font-size:18px">${rub(tr.amount)}</strong></div>
          </div>`
        );
      }
      return;
    }

    if (e.target.closest("#open-escalation-btn")) {
      const sc = getScenario();
      openDialog(
        "Прямой запрос в контроль качества dongchedi.ru",
        `<form id="escalation-form" style="display:grid;gap:12px">
          <div style="font-size:13.5px;color:var(--ink-secondary)">Сделка <strong class="mono">${esc(sc.dealNumber)}</strong> (${esc(sc.carName)}). Мы проверим фактический статус машины в Китае и свяжемся с вами.</div>
          <select class="form-input" id="esc-topic">
            <option>Менеджер партнёра не отвечает более 4 часов</option>
            <option>Уточнить фактическую дату погрузки / границы</option>
            <option>Вопрос по фото- или видеоотчёту</option>
          </select>
          <textarea class="form-input" rows="3" placeholder="Опишите вопрос..."></textarea>
          <div style="display:flex;justify-content:flex-end;gap:8px">
            <button type="button" class="btn btn-outline btn-sm" id="esc-cancel-btn">Отмена</button>
            <button type="submit" class="btn btn-sapphire btn-sm">Отправить в dongchedi.ru</button>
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

    if (e.target.closest("#dialog-close-btn") || e.target.closest("#esc-cancel-btn")) closeDialog();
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
      showToast("Обращение принято — контроль качества Dongchedi проверяет статус");
    }
  });

  document.getElementById("lounge-dialog").addEventListener("click", function (e) {
    if (e.target === this) closeDialog();
  });

  renderAll();
})();
