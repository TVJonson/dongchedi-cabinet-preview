(function () {
  "use strict";

  const DATA = window.CABINET_DATA;

  const ICONS = {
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
    share: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" x2="15.42" y1="13.51" y2="17.49"/><line x1="15.41" x2="8.59" y1="6.51" y2="10.49"/></svg>',
    play: '<svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><polygon points="6 3 20 12 6 21 6 3"/></svg>',
    sliders: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="4" x2="4" y1="21" y2="14"/><line x1="4" x2="4" y1="10" y2="3"/><line x1="12" x2="12" y1="21" y2="12"/><line x1="12" x2="12" y1="8" y2="3"/><line x1="20" x2="20" y1="21" y2="16"/><line x1="20" x2="20" y1="12" y2="3"/><line x1="2" x2="6" y1="14" y2="14"/><line x1="10" x2="14" y1="8" y2="8"/><line x1="18" x2="22" y1="16" y2="16"/></svg>',
    chevronDown: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>'
  };

  const state = {
    activeTab: "journey",
    routeId: "dealer",
    cityId: "moscow",
    partnerId: "autozakaz",
    theme: "light",
    angle: "front",
    stageFilter: "all",
    upsellCategory: "all",
    useBonusesOnUpsell: true,
    demoOpen: false,
    selectedWaypointIdx: null,
    selectedPaintPart: "fender_fr",
    activeVideoChapter: {},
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
    toastTimer: null
  };

  const VIDEO_CHAPTERS = [
    { id: "c1", time: "0:00", label: "Обход кузова 360°", note: "Зазоры, оптика, маркировка стёкол" },
    { id: "c2", time: "0:24", label: "Табличка VIN", note: "Крупный план номера кузова и даты выпуска" },
    { id: "c3", time: "0:48", label: "Салон и экран", note: "Осмотр кожи, пробега и тестового запуска" },
    { id: "c4", time: "1:12", label: "Багажник и ключи", note: "Два ключа, штатный компрессор, документы" }
  ];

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

  function getScenario() {
    return DATA.scenarios[state.routeId];
  }

  function getCity() {
    return DATA.customsCities[state.cityId];
  }

  function getPartner() {
    return DATA.partners[state.partnerId];
  }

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
    const stages = computeStages();
    const gate = stages.find((s) => s.code === sc.vinStageCode);
    return gate ? gate.computedStatus === "done" : false;
  }

  function computeBonusBalance() {
    const sc = getScenario();
    let total = 0;
    sc.clientTasks.forEach((t) => {
      const done = t.status === "done" || Boolean(state.completedClientTasks[sc.id + ":" + t.id]);
      if (done) total += t.bonus;
    });
    sc.guides.forEach((g) => {
      if (state.readGuides[g.id]) total += g.bonus;
    });
    return total;
  }

  function computeStageCapabilities() {
    const stages = computeStages();
    const doneCodes = new Set(stages.filter((s) => s.computedStatus === "done").map((s) => s.code));
    const hasChinaMod = stages.some((s) => s.code === "modification");
    const chinaModClosed = !hasChinaMod || doneCodes.has("border_dispatch") || doneCodes.has("loading_queue");
    const loadingClosed = doneCodes.has("loading_transit") || doneCodes.has("exit");
    return { chinaModClosed, loadingClosed, doneCodes };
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

  function showToast(msg) {
    const el = document.getElementById("toast-banner");
    el.innerHTML = ICONS.shield + "<span>" + esc(msg) + "</span>";
    el.classList.add("is-visible");
    clearTimeout(state.toastTimer);
    state.toastTimer = setTimeout(() => el.classList.remove("is-visible"), 3400);
  }

  function openDialog(title, htmlContent) {
    const dlg = document.getElementById("app-dialog");
    document.getElementById("dialog-title").textContent = title;
    document.getElementById("dialog-body").innerHTML = htmlContent;
    if (typeof dlg.showModal === "function") {
      dlg.showModal();
    } else {
      dlg.setAttribute("open", "open");
    }
  }

  function closeDialog() {
    const dlg = document.getElementById("app-dialog");
    if (typeof dlg.close === "function" && dlg.open) {
      dlg.close();
    } else {
      dlg.removeAttribute("open");
    }
  }

  /* ---------- Header & Floating Demo Dock ---------- */

  function renderHeader() {
    const partner = getPartner();
    document.getElementById("header-partner").innerHTML = `
      <div class="partner-badge" style="background:${esc(partner.color)}">${esc(partner.badge)}</div>
      <div class="partner-meta">
        <span class="partner-name">${esc(partner.name)}</span>
        <span class="partner-divider" aria-hidden="true">/</span>
        <span class="dongchedi-tag">
          ${ICONS.shield}
          <span>Логистика</span>
          <strong>dongchedi.ru</strong>
        </span>
      </div>
    `;

    const unread = countUnreadReports();
    const chosenCount = getSelectedUpsellItems().length;

    const tabs = [
      { id: "journey", label: "Путешествие" },
      { id: "stages", label: "Этапы и репортажи", badge: unread > 0 ? unread : null, badgeAccent: true },
      { id: "finance", label: "Финансы" },
      { id: "upsells", label: "Допуслуги", badge: chosenCount > 0 ? chosenCount : null, badgeAccent: false },
      { id: "guide", label: "Гид и поддержка" }
    ];

    const renderTabsHtml = () =>
      tabs
        .map(
          (t) => `
        <button type="button" role="tab" aria-selected="${state.activeTab === t.id}" class="tab-btn ${state.activeTab === t.id ? "is-active" : ""}" data-tab="${t.id}">
          <span>${esc(t.label)}</span>
          ${t.badge ? `<span class="tab-count ${t.badgeAccent ? "" : "subtle"} tnum">${t.badge}</span>` : ""}
        </button>
      `
        )
        .join("");

    document.getElementById("main-tab-nav").innerHTML = renderTabsHtml();
    document.getElementById("mobile-tab-nav").innerHTML = renderTabsHtml();

    const bonus = computeBonusBalance();
    document.getElementById("header-bonus-pill").innerHTML = `
      ${ICONS.gift}
      <span><span class="bonus-label-text">Бонусы: </span>${rub(bonus)}</span>
    `;

    const themeBtn = document.getElementById("theme-toggle");
    themeBtn.innerHTML = state.theme === "dark" ? ICONS.sun : ICONS.moon;
    document.documentElement.setAttribute("data-theme", state.theme);
    document.getElementById("footer-left").textContent = `© 2026 ${partner.name} · Платформа и логистика dongchedi.ru`;
  }

  function renderDemoDock() {
    const sc = getScenario();
    const city = getCity();
    const trigger = document.getElementById("demo-trigger");
    trigger.setAttribute("aria-expanded", String(state.demoOpen));
    trigger.innerHTML = `
      ${ICONS.sliders}
      <span>Стенд CRM · ${esc(sc.routeLabel)} · ${esc(city.short)}</span>
      <span style="opacity:0.6">${state.demoOpen ? "▾" : "▴"}</span>
    `;

    const pop = document.getElementById("demo-popover");
    pop.hidden = !state.demoOpen;

    document.getElementById("route-switcher").innerHTML = Object.values(DATA.scenarios)
      .map(
        (r) =>
          `<button type="button" class="demo-chip ${r.id === state.routeId ? "is-active" : ""}" data-route="${r.id}">${esc(r.routeLabel)}</button>`
      )
      .join("");

    document.getElementById("city-switcher").innerHTML = Object.values(DATA.customsCities)
      .map(
        (c) =>
          `<button type="button" class="demo-chip ${c.id === state.cityId ? "is-active" : ""}" data-city="${c.id}">${esc(c.short)}</button>`
      )
      .join("");

    document.getElementById("partner-select").innerHTML = Object.values(DATA.partners)
      .map((p) => `<option value="${p.id}" ${p.id === state.partnerId ? "selected" : ""}>${esc(p.name)}</option>`)
      .join("");
  }

  /* ---------- TAB 1: JOURNEY (Full-Bleed Hero + Carto Map + Ink Passport + Action Split) ---------- */

  function renderHeroShowroom() {
    const sc = getScenario();
    const city = getCity();
    const stages = computeStages();
    const doneCount = stages.filter((s) => s.computedStatus === "done").length;
    const pct = Math.round((doneCount / stages.length) * 100);
    const activeStage = stages.find((s) => s.computedStatus === "active") || stages[stages.length - 1];
    const vinVisible = isVinVisible();
    const unread = countUnreadReports();

    const remainingDaysBase = Math.max(
      2,
      Math.round(((stages.length - doneCount) / stages.length) * (sc.id === "production" ? 82 : sc.id === "stock" ? 24 : 38))
    );
    const etaDays = Math.max(2, remainingDaysBase + city.etaDeltaDays);

    const angles = [
      { key: "front", label: "Спереди" },
      { key: "side", label: "Сбоку" },
      { key: "rear", label: "Сзади" },
      { key: "interior", label: "Салон" }
    ];
    const photoSrc = sc.media[state.angle] || sc.media.front;

    const primaryHeroCta =
      unread > 0
        ? `<button type="button" class="btn btn-cobalt btn-sm" id="hero-open-unread-btn">${ICONS.camera}<span>Новый отчёт из КНР (${unread})</span></button>`
        : `<button type="button" class="btn btn-ghost-dark btn-sm" data-tab="stages"><span>Этапы CRM</span></button>`;

    return `
      <section class="hero-showroom" style="--car-glow:${esc(sc.carGlow)}" aria-label="Ваш автомобиль">
        <div class="hero-bg-layer">
          <img class="hero-car-img ${vinVisible ? "" : "is-preorder"}" src="${esc(photoSrc)}" alt="${esc(sc.carName)}">
          <div class="hero-scrim"></div>
        </div>

        <div class="hero-top-bar">
          <div class="hero-identity">
            <h1 class="hero-title">${esc(sc.carName)}</h1>
            <div class="hero-subtitle">
              <span>${esc(sc.trimName)}</span>
              <span class="swatch"><span class="swatch-dot" style="background:${esc(sc.exteriorHex)}"></span>${esc(sc.exteriorColor)}</span>
              <span class="swatch"><span class="swatch-dot" style="background:${esc(sc.interiorHex)}"></span>${esc(sc.interiorColor)}</span>
            </div>
            <div class="hero-plates-row">
              <button type="button" class="vin-plate ${vinVisible ? (state.vinJustRevealed ? "is-revealed" : "") : "is-pending"}" id="vin-copy-btn">
                <span class="mono">${vinVisible ? "VIN " + esc(sc.vin) : "Заводская линия · VIN ожидается"}</span>
                ${vinVisible ? ICONS.copy : ICONS.clock}
              </button>
              <span class="deal-plate mono">${esc(sc.dealNumber)}</span>
              <span class="deal-plate">${esc(sc.routeLabel)} · ${esc(sc.baseName)}</span>
            </div>
          </div>

          <div class="hero-live-cluster">
            <div class="live-telemetry-pill">
              <span class="pulse-dot" aria-hidden="true"></span>
              <span>${esc(formatCityTokens(activeStage.title))}</span>
            </div>
            <div class="deal-plate tnum">До выдачи в ${esc(city.prep)}: ориентир ~${etaDays} дн.</div>
          </div>
        </div>

        <div class="hero-bottom-bar">
          <div class="angle-switcher" role="group" aria-label="Ракурсы автомобиля">
            ${angles
              .map(
                (a) =>
                  `<button type="button" class="angle-btn ${state.angle === a.key ? "is-active" : ""}" data-angle="${a.key}">${a.label}</button>`
              )
              .join("")}
          </div>

          <div class="hero-progress-capsule">
            <div class="capsule-stat">
              <span class="capsule-k">Пройдено по CRM</span>
              <span class="capsule-v tnum">${pct}% · ${doneCount}/${stages.length}</span>
              <div class="capsule-bar"><div class="capsule-fill" style="width:${pct}%"></div></div>
            </div>
            ${primaryHeroCta}
          </div>
        </div>
      </section>
    `;
  }

  function getProjectedWaypoints(sc, stages) {
    const city = getCity();
    return sc.waypoints.map((wp, idx) => {
      let mx = wp.mx;
      let my = wp.my;
      if (city.id === "ussuriysk") {
        if (wp.code === "customs") {
          mx = 964;
          my = 186;
        } else if (wp.code === "handover") {
          mx = 988;
          my = 198;
        }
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

  function renderCartoMap() {
    const sc = getScenario();
    const stages = computeStages();
    const points = getProjectedWaypoints(sc, stages);

    let activeIdx = points.findIndex((p) => p.status === "active");
    if (activeIdx < 0) {
      const doneIndices = points.map((p, i) => (p.status === "done" ? i : -1)).filter((i) => i >= 0);
      activeIdx = doneIndices.length ? doneIndices[doneIndices.length - 1] : 0;
    }
    const ratio = points.length > 1 ? Math.min(1, Math.max(0.06, activeIdx / (points.length - 1))) : 0.25;
    const totalKm = points[points.length - 1].km;
    const passedKm = Math.round(totalKm * ratio);
    const remainingKm = Math.max(0, totalKm - passedKm);

    const activePoint = points[activeIdx];
    const nextPoint = points[Math.min(points.length - 1, activeIdx + 1)];
    const inspectedIdx = state.selectedWaypointIdx !== null && points[state.selectedWaypointIdx] ? state.selectedWaypointIdx : activeIdx;
    const inspected = points[inspectedIdx];

    // Smooth curved route path across geographic points
    let pathD = `M ${points[0].mx} ${points[0].my}`;
    for (let i = 1; i < points.length; i++) {
      const a = points[i - 1];
      const b = points[i];
      const cx = (a.mx + b.mx) / 2;
      const cy = Math.min(a.my, b.my) - Math.abs(a.mx - b.mx) * 0.08;
      pathD += ` Q ${cx} ${cy}, ${b.mx} ${b.my}`;
    }

    const marker = points[activeIdx];

    const nodesSvg = points
      .map((p, idx) => {
        const isDone = p.status === "done";
        const isActive = idx === activeIdx;
        const isInspected = idx === inspectedIdx;
        const fill = isDone ? "#32C482" : isActive ? "#5B89FF" : "#1C2330";
        const stroke = isInspected ? "#FFFFFF" : isDone ? "#32C482" : isActive ? "#FFFFFF" : "#4E5B70";
        const labelY = idx % 2 === 0 ? p.my - 18 : p.my + 26;
        return `
          <g class="carto-node" data-waypoint-idx="${idx}" tabindex="0" role="button" aria-label="${esc(p.title)}">
            <circle class="node-ring" cx="${p.mx}" cy="${p.my}" r="${isActive ? 10 : 7}" fill="${fill}" stroke="${stroke}" stroke-width="${isInspected ? 3 : 2}"></circle>
            <text x="${p.mx}" y="${labelY}" text-anchor="middle" font-size="11.5" font-weight="700" fill="#F5F7FA">${esc(p.title)}</text>
          </g>
        `;
      })
      .join("");

    return `
      <section class="carto-card" aria-label="Карта маршрута Китай — Россия">
        <div class="carto-head">
          <div>
            <h2 class="section-title" style="color:#FFFFFF">Карта маршрута доставки</h2>
            <p class="section-desc" style="color:var(--obsidian-muted)">Нажмите на любой узел на карте, чтобы увидеть статус точки, погоду на площадке и перейти к этапу.</p>
          </div>
          <span class="deal-plate tnum">Пройдено ${new Intl.NumberFormat("ru-RU").format(passedKm)} из ${new Intl.NumberFormat("ru-RU").format(totalKm)} км</span>
        </div>

        <div class="carto-telemetry">
          <div>
            <div class="carto-stat-k">Текущий узел</div>
            <div class="carto-stat-v">${esc(activePoint.title)}</div>
          </div>
          <div>
            <div class="carto-stat-k">Локация</div>
            <div class="carto-stat-v">${esc(activePoint.city)}</div>
          </div>
          <div>
            <div class="carto-stat-k">Следующая веха</div>
            <div class="carto-stat-v">${esc(nextPoint.title)}</div>
          </div>
          <div>
            <div class="carto-stat-k">Осталось пути</div>
            <div class="carto-stat-v tnum">${new Intl.NumberFormat("ru-RU").format(remainingKm)} км</div>
          </div>
        </div>

        <div class="carto-svg-wrap">
          <svg class="carto-svg" viewBox="0 0 1120 400" role="img" aria-label="Трансконтинентальная карта Китай — Россия">
            <defs>
              <linearGradient id="routeGrad" x1="100%" y1="0%" x2="0%" y2="0%">
                <stop offset="0%" stop-color="#32C482"/>
                <stop offset="100%" stop-color="#5B89FF"/>
              </linearGradient>
            </defs>

            <!-- Subtle Latitude / Longitude Grid -->
            <g stroke="rgba(255,255,255,0.05)" stroke-width="1">
              <line x1="0" y1="90" x2="1120" y2="90"/>
              <line x1="0" y1="190" x2="1120" y2="190"/>
              <line x1="0" y1="290" x2="1120" y2="290"/>
              <line x1="200" y1="0" x2="200" y2="400"/>
              <line x1="480" y1="0" x2="480" y2="400"/>
              <line x1="760" y1="0" x2="760" y2="400"/>
              <line x1="980" y1="0" x2="980" y2="400"/>
            </g>

            <!-- Stylized Landmass Silhouettes: Russia + Siberia + Far East -->
            <path d="M 70 85 L 180 54 L 360 44 L 580 38 L 830 48 L 1030 74 L 1060 120 L 1015 170 L 980 228 L 932 212 L 885 178 L 760 158 L 620 162 L 470 152 L 320 144 L 185 152 L 95 142 Z" fill="rgba(255,255,255,0.035)" stroke="rgba(255,255,255,0.09)" stroke-width="1.2"/>
            <!-- Mongolia -->
            <path d="M 520 168 L 700 165 L 770 198 L 690 226 L 545 215 Z" fill="rgba(255,255,255,0.025)" stroke="rgba(255,255,255,0.07)" stroke-width="1"/>
            <!-- China -->
            <path d="M 505 225 L 745 210 L 895 192 L 925 235 L 860 278 L 845 348 L 730 375 L 590 364 L 515 315 Z" fill="rgba(91,137,255,0.06)" stroke="rgba(255,255,255,0.10)" stroke-width="1.2"/>

            <!-- Regional Map Captions -->
            <g fill="rgba(255,255,255,0.22)" font-size="11" font-weight="700" letter-spacing="2">
              <text x="160" y="76">ЕВРОПЕЙСКАЯ РФ</text>
              <text x="530" y="102">СИБИРЬ</text>
              <text x="895" y="135">ПРИМОРЬЕ</text>
              <text x="670" y="295">КИТАЙ</text>
            </g>

            <!-- Route Trajectory: Dashed Remaining + Solid Completed -->
            <path d="${pathD}" fill="none" stroke="rgba(255,255,255,0.20)" stroke-width="2.5" stroke-dasharray="6 7" stroke-linecap="round"/>
            <path d="${pathD}" fill="none" stroke="url(#routeGrad)" stroke-width="3.5" stroke-linecap="round" pathLength="100" stroke-dasharray="${Math.round(ratio * 100)} 100"/>

            <!-- Waypoint Nodes -->
            ${nodesSvg}

            <!-- Live Pulsing Vehicle Halo -->
            <g transform="translate(${marker.mx}, ${marker.my})" pointer-events="none">
              <circle r="18" fill="#5B89FF" opacity="0.24"></circle>
              <circle r="11" fill="#5B89FF" opacity="0.35"></circle>
            </g>
          </svg>
        </div>

        <div class="carto-inspector">
          <div>
            <strong>${esc(inspected.title)}</strong> · <span style="color:var(--obsidian-muted)">${esc(inspected.city)} · ${esc(inspected.weather)}</span>
          </div>
          <div style="display:flex;align-items:center;gap:10px">
            <span class="tnum" style="color:var(--obsidian-muted)">${esc(inspected.date || "По графику")}</span>
            <button type="button" class="btn btn-ghost-dark btn-sm" data-jump-stage="${esc(inspected.stageCode)}">Перейти к этапу</button>
          </div>
        </div>
      </section>
    `;
  }

  function renderPassport() {
    const sc = getScenario();
    const stages = computeStages();
    const doneCodes = new Set(stages.filter((s) => s.computedStatus === "done").map((s) => s.code));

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
        const cls = isDone ? "is-stamped" : isActive ? "is-active" : "";
        const ink = isDone ? item.color : isActive ? "var(--cobalt)" : "var(--paper-muted)";
        const dateText = st ? st.date : "Ожидается";

        // Alternate circular vs octagonal vector ink seal
        const svgSeal =
          idx % 2 === 0
            ? `
          <svg class="stamp-seal-svg" viewBox="0 0 80 80" style="transform:rotate(${isDone ? item.tilt : "0deg"});opacity:${isDone ? 1 : isActive ? 0.88 : 0.35}" aria-hidden="true">
            <circle cx="40" cy="40" r="34" fill="none" stroke="${ink}" stroke-width="2.2" ${isDone ? "" : 'stroke-dasharray="4 4"'}/>
            <circle cx="40" cy="40" r="28" fill="none" stroke="${ink}" stroke-width="1"/>
            <text x="40" y="34" text-anchor="middle" font-size="9.5" font-weight="800" fill="${ink}" letter-spacing="0.8">${esc(item.seal)}</text>
            <line x1="18" y1="40" x2="62" y2="40" stroke="${ink}" stroke-width="0.9"/>
            <text x="40" y="51" text-anchor="middle" font-size="7" font-weight="700" fill="${ink}">${esc(item.sub.slice(0, 11))}</text>
          </svg>
        `
            : `
          <svg class="stamp-seal-svg" viewBox="0 0 80 80" style="transform:rotate(${isDone ? item.tilt : "0deg"});opacity:${isDone ? 1 : isActive ? 0.88 : 0.35}" aria-hidden="true">
            <rect x="8" y="16" width="64" height="48" rx="8" fill="none" stroke="${ink}" stroke-width="2.2" ${isDone ? "" : 'stroke-dasharray="4 4"'}/>
            <rect x="13" y="21" width="54" height="38" rx="5" fill="none" stroke="${ink}" stroke-width="1"/>
            <text x="40" y="37" text-anchor="middle" font-size="9.5" font-weight="800" fill="${ink}" letter-spacing="0.8">${esc(item.seal)}</text>
            <text x="40" y="49" text-anchor="middle" font-size="7" font-weight="700" fill="${ink}">${esc(item.sub.slice(0, 11))}</text>
          </svg>
        `;

        return `
          <button type="button" class="ink-stamp-card ${cls}" data-jump-stage="${esc(item.code)}">
            ${svgSeal}
            <span class="stamp-title">${esc(item.title)}</span>
            <span class="stamp-date tnum">${esc(dateText)}</span>
          </button>
        `;
      })
      .join("");

    return `
      <section class="passport-folio" aria-label="Паспорт путешествия автомобиля">
        <div class="passport-top">
          <div>
            <div class="passport-serial">EXPORT PASSPORT · № ${esc(sc.dealNumber)}</div>
            <h2 class="section-title" style="margin-top:4px">Паспорт путешествия автомобиля</h2>
          </div>
          <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap">
            <span class="sla-pill ok tnum">Открыто печатей: ${stampedCount} из ${available.length}</span>
            <button type="button" class="btn btn-outline btn-sm" id="share-passport-btn">
              ${ICONS.share}
              <span>Карточка для отправки</span>
            </button>
          </div>
        </div>
        <div class="stamps-grid">${stampsHtml}</div>
      </section>
    `;
  }

  function renderJourneyActionSplit() {
    const sc = getScenario();
    const partner = getPartner();
    const waitingTasks = sc.clientTasks.filter(
      (t) => t.status === "waiting" && !state.completedClientTasks[sc.id + ":" + t.id]
    );

    const tasksHtml = sc.clientTasks
      .map((t) => {
        const isDone = t.status === "done" || Boolean(state.completedClientTasks[sc.id + ":" + t.id]);
        return `
          <div class="check-row ${isDone ? "is-done" : "is-waiting"}">
            <div class="check-left">
              <div class="check-icon ${isDone ? "done" : "wait"}">${isDone ? ICONS.check : ICONS.clock}</div>
              <div class="check-text">
                <span class="check-name">${esc(t.title)}</span>
                <span class="check-meta">${esc(isDone ? (t.status === "done" ? t.meta : "Принято из Telegram-бота партнёра ✓") : t.meta)}</span>
              </div>
            </div>
            <span class="reward-chip tnum">+${rub(t.bonus)}</span>
          </div>
        `;
      })
      .join("");

    return `
      <section class="overview-split" aria-label="Задачи клиента и менеджер">
        <div class="card">
          <div class="card-head">
            <div>
              <h2 class="section-title" style="font-size:19px">Что ждёт система от вас</h2>
              <p class="section-desc">Статус подтягивается по API из CRM: отправьте скан в Telegram-бот партнёра, и галочка с бонусами появится автоматически.</p>
            </div>
          </div>
          <div class="checklist-items">${tasksHtml}</div>
          <div style="display:flex;flex-wrap:wrap;gap:8px;padding-top:4px">
            ${
              waitingTasks.length > 0
                ? `
              <button type="button" class="btn btn-primary" data-tab="guide">
                ${ICONS.telegram}
                <span>Отправить в ${esc(partner.botName)}</span>
              </button>
              <button type="button" class="btn btn-outline" id="simulate-bot-btn">
                Симулировать API: бот принял ✓
              </button>
            `
                : `
              <div class="verified-stamp" style="padding:8px 14px;font-size:13px">
                ${ICONS.check}
                <span>Все обязательные документы уже переданы в CRM</span>
              </div>
            `
            }
          </div>
        </div>

        <div class="card manager-box">
          <div style="display:grid;gap:12px">
            <h2 class="section-title" style="font-size:19px">Ваш партнёр и контроль качества</h2>
            <div class="manager-person">
              <div class="avatar-circle" style="background:${esc(partner.color)};color:#fff;border-color:transparent">${esc(partner.manager.initials)}</div>
              <div class="check-text">
                <strong style="font-size:15px">${esc(partner.manager.name)} · ${esc(partner.name)}</strong>
                <span class="check-meta">${esc(partner.manager.role)} · ${esc(partner.manager.hours)}</span>
              </div>
            </div>
            <div style="display:flex;flex-wrap:wrap;gap:8px">
              <a class="btn btn-outline btn-sm" href="tel:${esc(partner.manager.phone.replace(/[^+\d]/g, ""))}">${ICONS.phone}<span>${esc(partner.manager.phone)}</span></a>
              <button type="button" class="btn btn-outline btn-sm" id="copy-tg-btn">${ICONS.telegram}<span>${esc(partner.manager.telegram)}</span></button>
            </div>
          </div>

          <button type="button" class="escalation-strip" id="open-escalation-btn">
            <span>Менеджер долго не отвечает? Запросить прямую сверку в dongchedi.ru</span>
            ${ICONS.alert}
          </button>
        </div>
      </section>
    `;
  }

  /* ---------- TAB 2: STAGES, FROSTED DISPATCH, VIDEO CHAPTERS & SVG BODY DIAGRAM ---------- */

  function renderBodyInspectionDiagram(readings) {
    const byId = {};
    readings.forEach((r) => {
      byId[r.id] = r;
    });
    const sel = byId[state.selectedPaintPart] || readings[0];

    const partFill = (id) => {
      const r = byId[id];
      const active = state.selectedPaintPart === id;
      if (!r) return active ? "var(--cobalt-soft)" : "var(--surface)";
      if (r.status === "warn") return active ? "rgba(184,90,52,0.42)" : "rgba(184,90,52,0.24)";
      return active ? "rgba(14,131,84,0.34)" : "rgba(14,131,84,0.16)";
    };
    const partStroke = (id) => {
      const r = byId[id];
      if (state.selectedPaintPart === id) return "var(--cobalt)";
      if (r && r.status === "warn") return "var(--copper)";
      return "var(--ok)";
    };

    return `
      <div class="inspection-layout">
        <svg class="body-svg" viewBox="0 0 220 340" role="img" aria-label="Интерактивная схема замеров толщиномером">
          <!-- Outer body silhouette -->
          <rect x="44" y="22" width="132" height="296" rx="34" fill="var(--surface)" stroke="var(--line-strong)" stroke-width="2"/>
          <!-- Hood -->
          <path class="body-part" data-paint-part="hood" d="M 56 36 Q 110 26 164 36 L 158 100 L 62 100 Z" fill="${partFill("hood")}" stroke="${partStroke("hood")}" stroke-width="2"/>
          <text x="110" y="72" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--ink)">Капот</text>
          <!-- Windshield -->
          <path d="M 64 104 L 156 104 L 150 134 L 70 134 Z" fill="var(--sunken)" stroke="var(--line-strong)" stroke-width="1"/>
          <!-- Roof -->
          <rect class="body-part" data-paint-part="roof" x="68" y="138" width="84" height="92" rx="10" fill="${partFill("roof")}" stroke="${partStroke("roof")}" stroke-width="2"/>
          <text x="110" y="187" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--ink)">Крыша</text>
          <!-- Front Left Door -->
          <path class="body-part" data-paint-part="door_fl" d="M 46 112 L 64 116 L 64 218 L 46 218 Z" fill="${partFill("door_fl")}" stroke="${partStroke("door_fl")}" stroke-width="2"/>
          <!-- Front Right Door -->
          <path class="body-part" data-paint-part="door_fr" d="M 156 116 L 174 112 L 174 218 L 156 218 Z" fill="${partFill("door_fr")}" stroke="${partStroke("door_fr")}" stroke-width="2"/>
          <!-- Front Right Fender -->
          <path class="body-part" data-paint-part="fender_fr" d="M 164 42 L 176 48 L 176 108 L 158 104 Z" fill="${partFill("fender_fr")}" stroke="${partStroke("fender_fr")}" stroke-width="2"/>
          <!-- Trunk / Tailgate -->
          <path class="body-part" data-paint-part="trunk" d="M 64 252 L 156 252 L 164 304 Q 110 314 56 304 Z" fill="${partFill("trunk")}" stroke="${partStroke("trunk")}" stroke-width="2"/>
          <text x="110" y="284" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--ink)">Багажник</text>
        </svg>

        <div style="display:grid;gap:12px">
          <div style="display:flex;justify-content:space-between;align-items:baseline;gap:8px;flex-wrap:wrap">
            <strong style="font-size:14.5px">${esc(sel.part)} · <span class="mono">${esc(sel.value)}</span></strong>
            <span class="sla-pill ${sel.status === "warn" ? "copper" : "ok"}">${sel.status === "warn" ? "Локальный окрас" : "Заводское ЛКП"}</span>
          </div>
          <div style="font-size:13px;color:var(--ink-secondary)">${esc(sel.note || "")}</div>
          <div class="paint-grid">
            ${readings
              .map(
                (p) => `
              <button type="button" class="paint-cell ${state.selectedPaintPart === p.id ? "is-selected" : ""}" data-paint-part="${esc(p.id)}">
                <span>${esc(p.part)}</span>
                <span class="paint-val ${p.status === "warn" ? "warn" : ""}">${esc(p.value)}</span>
              </button>
            `
              )
              .join("")}
          </div>
        </div>
      </div>
    `;
  }

  function renderStageRow(st) {
    const sc = getScenario();
    const deptName = DATA.departments[st.dept] || st.dept;
    const isHighlighted = state.highlightedStageCode === st.code;
    const icon = st.computedStatus === "done" ? ICONS.check : st.computedStatus === "active" ? ICONS.clock : ICONS.lock;
    const dotCls = st.computedStatus === "done" ? "done" : st.computedStatus === "active" ? "active" : "locked";
    const slaCls = st.computedStatus === "done" ? "ok" : st.computedStatus === "active" ? "active" : "locked";
    const statusText = st.computedStatus === "done" ? "Выполнено" : st.computedStatus === "active" ? "В работе" : "Ожидает";

    let reportBlock = "";
    if (st.report && st.computedStatus === "done") {
      const repKey = sc.id + ":" + st.report.id;
      const isSealed = st.sealedByDefault && !state.unwrappedReports[repKey];

      if (isSealed) {
        const previewImgs = st.report.photos.slice(0, 3);
        while (previewImgs.length < 3 && st.report.photos.length > 0) {
          previewImgs.push(st.report.photos[0]);
        }
        reportBlock = `
          <div class="frosted-dispatch">
            <div class="frosted-preview-strip" aria-hidden="true">
              ${previewImgs.map((ph) => `<img src="${esc(ph.src)}" alt="">`).join("")}
            </div>
            <div class="frosted-overlay">
              <div style="display:grid;gap:6px">
                <span class="dispatch-badge">${ICONS.camera}<span>Новый фоторепортаж из КНР · ${st.report.photos.length} снимка</span></span>
                <strong style="font-size:16px">${esc(st.report.title)}</strong>
                <span style="font-size:12.5px;color:rgba(255,255,255,0.78)">${esc(st.report.location)} · ${esc(st.report.timestamp)}</span>
              </div>
              <button type="button" class="btn btn-cobalt unwrap-btn" data-unwrap="${esc(repKey)}">
                <span>Раскрыть фоторепортаж</span>
              </button>
            </div>
          </div>
        `;
      } else {
        const activeChapId = state.activeVideoChapter[repKey] || "c1";
        const activeChap = VIDEO_CHAPTERS.find((c) => c.id === activeChapId) || VIDEO_CHAPTERS[0];
        const inspectionHtml = st.report.paintReadings ? renderBodyInspectionDiagram(st.report.paintReadings) : "";

        reportBlock = `
          <div class="report-unwrapped">
            <div class="report-header-bar">
              <span>${esc(st.report.location)} · ${esc(st.report.timestamp)}</span>
              <span class="verified-stamp">${ICONS.shield}<span>Проверено Dongchedi</span></span>
            </div>
            <div style="font-size:13.5px;color:var(--ink-secondary)">${esc(st.report.summary)}</div>
            ${inspectionHtml}
            <div class="report-media-grid">
              ${st.report.photos
                .map(
                  (ph) => `
                <button type="button" class="report-thumb" data-lightbox-src="${esc(ph.src)}" data-lightbox-cap="${esc(ph.caption)}" data-lightbox-meta="${esc(st.report.location + " · " + st.report.timestamp)}">
                  <img src="${esc(ph.src)}" alt="${esc(ph.caption)}" loading="lazy">
                  <span class="thumb-caption">${esc(ph.caption)}</span>
                </button>
              `
                )
                .join("")}
            </div>
            <div class="video-chapter-bar">
              <div style="display:flex;align-items:center;gap:8px;font-size:12.5px">
                <span class="sla-pill active">${ICONS.play} Видеообзор · ${esc(activeChap.time)}</span>
                <span style="color:var(--ink-secondary)">${esc(activeChap.note)}</span>
              </div>
              <div class="chapter-pills">
                ${VIDEO_CHAPTERS.map(
                  (ch) =>
                    `<button type="button" class="chapter-btn ${ch.id === activeChapId ? "is-active" : ""}" data-video-rep="${esc(repKey)}" data-video-chap="${ch.id}">${esc(ch.time)} ${esc(ch.label)}</button>`
                ).join("")}
              </div>
            </div>
          </div>
        `;
      }
    } else if (st.futureArtifact && st.computedStatus !== "done") {
      reportBlock = `
        <div class="future-artifact-slot">
          ${ICONS.lock}
          <span>После завершения откроется артефакт: ${esc(st.futureArtifact)}</span>
        </div>
      `;
    }

    return `
      <div class="stage-row is-${st.computedStatus}" id="stage-${esc(st.code)}" ${isHighlighted ? 'style="border-color:var(--cobalt);box-shadow:0 0 0 3px var(--cobalt-soft)"' : ""}>
        <div class="stage-main">
          <div class="stage-left">
            <div class="stage-state-dot ${dotCls}">${icon}</div>
            <div class="stage-info">
              <div class="stage-title">${esc(formatCityTokens(st.title))}</div>
              <div class="stage-meta-line">
                <span>${esc(deptName)}</span>
                <span>·</span>
                <span class="mono">${esc(st.code)}</span>
                ${st.note ? `<span>· ${esc(st.note)}</span>` : ""}
              </div>
            </div>
          </div>
          <div class="stage-right">
            <span class="sla-pill ${slaCls}">${esc(statusText)} · SLA ${esc(st.sla)}</span>
            <span class="check-meta tnum">${esc(formatCityTokens(st.date))}</span>
          </div>
        </div>
        ${reportBlock}
      </div>
    `;
  }

  function renderStagesTab() {
    const stages = computeStages();
    const filters = [
      { id: "all", label: `Все этапы (${stages.length})` },
      { id: "active", label: "Активные и следующие" },
      { id: "media", label: "С фото и инспекцией" },
      { id: "done", label: "Завершённые" }
    ];

    const filtered = stages.filter((st) => {
      if (state.stageFilter === "active") return st.computedStatus === "active" || st.computedStatus === "locked";
      if (state.stageFilter === "media") return Boolean(st.report || st.futureArtifact);
      if (state.stageFilter === "done") return st.computedStatus === "done";
      return true;
    });

    const phaseMeta = {
      1: "Бронирование, инвойс и расчёты",
      2: "Логистика в Китае, подготовка и база",
      3: "Погрузка, граница и международный транзит",
      4: "Таможня РФ, СБКТС, ЭПТС и выдача"
    };

    const phasesHtml = [1, 2, 3, 4]
      .map((phaseNum) => {
        const items = filtered.filter((s) => s.phase === phaseNum);
        if (items.length === 0) return "";
        const doneInPhase = stages.filter((s) => s.phase === phaseNum && s.computedStatus === "done").length;
        const totalInPhase = stages.filter((s) => s.phase === phaseNum).length;

        const blocks = [];
        let i = 0;
        while (i < items.length) {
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
                  <div class="parallel-tag">${ICONS.branch}<span>Параллельные процессы CRM (идут одновременно без ожидания друг друга)</span></div>
                  <div class="parallel-grid">${grp.map(renderStageRow).join("")}</div>
                </div>
              `);
            } else {
              blocks.push(renderStageRow(cur));
            }
          } else {
            blocks.push(renderStageRow(cur));
          }
          i++;
        }

        return `
          <div class="phase-block">
            <div class="phase-header">
              <div class="phase-name">
                <span>${esc(phaseMeta[phaseNum])}</span>
                <span class="phase-count tnum">${doneInPhase}/${totalInPhase}</span>
              </div>
            </div>
            <div class="phase-rows">${blocks.join("")}</div>
          </div>
        `;
      })
      .join("");

    return `
      <section class="card" aria-label="Этапы сделки CRM и фотоотчёты">
        <div class="card-head">
          <div>
            <h1 class="section-title">Ход сделки по этапам CRM и репортажи</h1>
            <p class="section-desc">Полная структура графа из вашей экспортной системы: параллельные ветки, контрольные сроки SLA и запечатанные фоторепортажи из КНР.</p>
          </div>
          <div class="filter-pills">
            ${filters
              .map(
                (f) =>
                  `<button type="button" class="filter-pill ${state.stageFilter === f.id ? "is-active" : ""}" data-stage-filter="${f.id}">${esc(f.label)}</button>`
              )
              .join("")}
          </div>
        </div>
        <div class="phases-list">${phasesHtml || '<div class="check-meta">По выбранному фильтру этапов нет.</div>'}</div>
      </section>
    `;
  }

  /* ---------- TAB 3: FINANCE ---------- */

  function renderFinanceTab() {
    const sc = getScenario();
    const city = getCity();
    const fin = sc.finance;

    const baseItems = fin.items.map((item) => ({
      label: item.label,
      sub: formatCityTokens(item.sub),
      rub: item.adjustsWithCity ? Math.max(85000, item.rub + city.transitDeltaRub) : item.rub
    }));

    const baseTotal = baseItems.reduce((acc, x) => acc + x.rub, 0);
    const chosenUpsells = getSelectedUpsellItems();
    const upsellGross = chosenUpsells.reduce((acc, u) => acc + u.price, 0);
    const bonusBalance = computeBonusBalance();
    const appliedBonus = state.useBonusesOnUpsell ? Math.min(bonusBalance, upsellGross) : 0;
    const grandTotal = baseTotal + upsellGross - appliedBonus;

    const paidSum = fin.tranches.filter((t) => t.status === "paid").reduce((a, t) => a + t.amount, 0);
    const remainingToPay = Math.max(0, grandTotal - paidSum);

    // Group cost composition for visual horizontal bar
    const carRub = baseItems[0].rub;
    const chinaLogisticsRub = baseItems[1].rub + baseItems[2].rub + baseItems[3].rub;
    const customsRub = baseItems[4].rub + baseItems[5].rub;
    const serviceRub = baseItems[6].rub + baseItems[7].rub + Math.max(0, upsellGross - appliedBonus);
    const segSum = carRub + chinaLogisticsRub + customsRub + serviceRub;

    const segments = [
      { label: "Авто в КНР", val: carRub, color: "#111317" },
      { label: "Таможня и утильсбор", val: customsRub, color: "#1E50DC" },
      { label: "Логистика и КНР", val: chinaLogisticsRub, color: "#0E8354" },
      { label: "Брокер, партнёр и допы", val: serviceRub, color: "#B85A34" }
    ];

    return `
      <section class="card" aria-label="Финансовая детализация">
        <div class="card-head">
          <div>
            <h1 class="section-title">Финансовая детализация и расчёты</h1>
            <p class="section-desc">Полная структура сметы с зафиксированным курсом оплаты, графиком траншей и квитанциями.</p>
          </div>
          <button type="button" class="btn btn-outline btn-sm" data-tab="upsells">Настроить допуслуги →</button>
        </div>

        <div class="finance-hero">
          <div class="finance-hero-top">
            <div>
              <div class="check-meta">Итоговая стоимость под ключ (${esc(city.short)})</div>
              <div class="finance-big-num tnum">${rub(grandTotal)}</div>
              <div class="check-meta tnum" style="margin-top:4px">Цена автомобиля в Китае: ${cny(fin.cnyPrice)} · Курс расчёта: ${fin.rateVtb.toFixed(3)} ₽/¥ от ${esc(fin.rateDate)}</div>
            </div>
            <div style="text-align:right">
              <div class="check-meta">Оплачено / Остаток по договору</div>
              <div class="tnum" style="font-size:17px;font-weight:800;margin-top:2px">${rub(paidSum)} · <span style="color:var(--copper)">осталось ${rub(remainingToPay)}</span></div>
            </div>
          </div>

          <div class="cost-bar-track" aria-label="Структура стоимости автомобиля">
            ${segments.map((s) => `<div class="cost-seg" style="width:${((s.val / segSum) * 100).toFixed(1)}%;background:${s.color}" title="${esc(s.label)}: ${rub(s.val)}"></div>`).join("")}
          </div>

          <div class="cost-legend">
            ${segments
              .map(
                (s) =>
                  `<span class="legend-item"><span class="legend-dot" style="background:${s.color}"></span><span>${esc(s.label)}: <strong class="tnum">${rub(s.val)}</strong></span></span>`
              )
              .join("")}
          </div>
        </div>

        <div class="finance-columns">
          <div>
            <h2 style="font-size:16px;margin:0 0 8px">Статьи расходов по договору</h2>
            <div class="ledger-table">
              ${baseItems
                .map(
                  (it) => `
                <div class="ledger-row">
                  <div class="ledger-label">
                    <span>${esc(it.label)}</span>
                    <span class="ledger-sub">${esc(it.sub)}</span>
                  </div>
                  <div class="ledger-amount tnum">${rub(it.rub)}</div>
                </div>
              `
                )
                .join("")}
              ${
                upsellGross > 0
                  ? `
                <div class="ledger-row">
                  <div class="ledger-label">
                    <span>Пакет допуслуг к выдаче (${chosenUpsells.length})</span>
                    <span class="ledger-sub">${chosenUpsells.map((u) => esc(u.name)).join(", ")}</span>
                  </div>
                  <div class="ledger-amount tnum">+${rub(upsellGross)}</div>
                </div>
              `
                  : ""
              }
              ${
                appliedBonus > 0
                  ? `
                <div class="ledger-row is-bonus">
                  <div class="ledger-label">
                    <span>Списание бонусов личного кабинета</span>
                    <span class="ledger-sub">Применено к пакету допуслуг</span>
                  </div>
                  <div class="ledger-amount tnum">−${rub(appliedBonus)}</div>
                </div>
              `
                  : ""
              }
            </div>
          </div>

          <div class="payment-schedule">
            <h2 style="font-size:16px;margin:0">График платежей и квитанции</h2>
            ${fin.tranches
              .map((tr) => {
                const isPaid = tr.status === "paid";
                const amount = tr.id === "tr3" ? remainingToPay : tr.amount;
                return `
                  <div class="payment-tranche">
                    <div class="tranche-top">
                      <strong style="font-size:13.5px">${esc(tr.title)}</strong>
                      <span class="sla-pill ${isPaid ? "ok" : "copper"}">${isPaid ? "Оплачено" : "Предстоит"}</span>
                    </div>
                    <div class="check-meta tnum">${esc(formatCityTokens(tr.date))} · ${esc(tr.doc)}</div>
                    <div class="tranche-bottom">
                      <strong class="tnum" style="font-size:16px">${rub(amount)}</strong>
                      <button type="button" class="btn btn-outline btn-sm receipt-btn" data-tranche="${esc(tr.id)}">
                        ${ICONS.doc}<span>${isPaid ? "Смотреть квитанцию" : "Детали счёта"}</span>
                      </button>
                    </div>
                  </div>
                `;
              })
              .join("")}
          </div>
        </div>
      </section>
    `;
  }

  /* ---------- TAB 4: UPSELLS ---------- */

  function renderUpsellsTab() {
    const sc = getScenario();
    const caps = computeStageCapabilities();
    const cats = [
      { id: "all", label: "Все категории" },
      { id: "china_mod", label: "Дооборудование в КНР" },
      { id: "rus_media", label: "Русификация и SIM" },
      { id: "detailing", label: "Детейлинг и резина" },
      { id: "insurance", label: "Страхование" },
      { id: "logistics_rf", label: "Логистика и ГИБДД" }
    ];

    const selectedIds = state.selectedUpsells[sc.id] || [];
    const list = DATA.upsells.filter((u) => state.upsellCategory === "all" || u.category === state.upsellCategory);

    const cardsHtml = list
      .map((u) => {
        const isClosed =
          (u.deadlineRule === "china_mod" && caps.chinaModClosed) ||
          (u.deadlineRule === "before_loading" && caps.loadingClosed);
        const isSelected = !isClosed && selectedIds.includes(u.id);

        let tagText = "Доступно до выдачи";
        let tagCls = "ok";
        if (u.deadlineRule === "china_mod") {
          tagText = isClosed ? "Окно модификации в КНР закрыто" : "Успеваем установить в Китае";
          tagCls = isClosed ? "locked" : "copper";
        } else if (u.deadlineRule === "before_loading") {
          tagText = isClosed ? "Авто погружен — недоступно" : "Дедлайн до погрузки";
          tagCls = isClosed ? "locked" : "copper";
        }

        return `
          <article class="upsell-card ${isSelected ? "is-selected" : ""} ${isClosed ? "is-closed" : ""}">
            <div style="display:grid;gap:8px">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap">
                <span class="check-meta" style="font-weight:700">${esc(u.categoryLabel)}</span>
                <span class="sla-pill ${tagCls}">${esc(tagText)}</span>
              </div>
              <strong style="font-size:15px;line-height:1.3">${esc(u.name)}</strong>
              <div style="font-size:13px;color:var(--ink-secondary);line-height:1.45">${esc(u.desc)}</div>
            </div>
            <div class="upsell-card-foot">
              <strong class="tnum" style="font-size:17px">${rub(u.price)}</strong>
              <button type="button" class="btn btn-sm ${isSelected ? "btn-cobalt" : "btn-outline"} toggle-upsell-btn" data-upsell-id="${esc(u.id)}" ${isClosed ? "disabled" : ""}>
                ${isClosed ? "Этап пройден" : isSelected ? "В пакете ✓" : "Добавить"}
              </button>
            </div>
          </article>
        `;
      })
      .join("");

    const chosen = getSelectedUpsellItems();
    const gross = chosen.reduce((a, u) => a + u.price, 0);
    const bonusBal = computeBonusBalance();
    const discount = state.useBonusesOnUpsell ? Math.min(bonusBal, gross) : 0;
    const net = Math.max(0, gross - discount);
    const isConfirmed = Boolean(state.confirmedUpsells[sc.id]);

    return `
      <section class="card" aria-label="Сборка пакета дополнительных услуг">
        <div class="card-head">
          <div>
            <h1 class="section-title">Собрать пакет к выдаче</h1>
            <p class="section-desc">Услуги с установкой в Китае автоматически закрываются, когда автомобиль выезжает на границу. Накопленные бонусы сразу уменьшают сумму заказа.</p>
          </div>
        </div>

        <div class="filter-pills">
          ${cats
            .map(
              (c) =>
                `<button type="button" class="filter-pill ${state.upsellCategory === c.id ? "is-active" : ""}" data-upsell-cat="${c.id}">${esc(c.label)}</button>`
            )
            .join("")}
        </div>

        <div class="upsell-grid">${cardsHtml}</div>

        <div class="upsell-checkout-bar">
          <div style="display:grid;gap:5px">
            <div style="font-size:13px;color:var(--obsidian-muted)">
              Выбрано услуг: <strong style="color:#fff">${chosen.length}</strong> · Скидка бонусами: <strong style="color:#32C482">−${rub(discount)}</strong>
            </div>
            <div class="tnum" style="font-size:22px;font-weight:800;color:#fff">Итого к пакету выдачи: ${rub(net)}</div>
            <label style="display:inline-flex;align-items:center;gap:7px;font-size:12.5px;color:var(--obsidian-muted);cursor:pointer">
              <input type="checkbox" id="toggle-bonus-apply" ${state.useBonusesOnUpsell ? "checked" : ""}>
              <span>Списать доступные бонусы (${rub(bonusBal)})</span>
            </label>
          </div>
          <button type="button" class="btn btn-cobalt" id="confirm-upsell-btn" ${chosen.length === 0 ? "disabled" : ""}>
            <span>${isConfirmed ? "Заявка зафиксирована в смете ✓" : "Подтвердить пакет допуслуг"}</span>
          </button>
        </div>
      </section>
    `;
  }

  /* ---------- TAB 5: GUIDE & SUPPORT ---------- */

  function renderGuideTab() {
    const sc = getScenario();
    const partner = getPartner();
    const readCount = sc.guides.filter((g) => state.readGuides[g.id]).length;

    const guidesHtml = sc.guides
      .map((g) => {
        const isRead = Boolean(state.readGuides[g.id]);
        const isOpen = Boolean(state.expandedGuides[g.id]);
        return `
          <article class="guide-card ${isRead ? "is-read" : ""}">
            <div class="guide-head">
              <div style="display:grid;gap:3px">
                <strong style="font-size:15.5px;line-height:1.3">${esc(g.title)}</strong>
                <span class="check-meta">${esc(g.readTime)} чтения · Бонус за изучение +${rub(g.bonus)}</span>
              </div>
              <button type="button" class="btn btn-outline btn-sm" data-guide-toggle="${esc(g.id)}" aria-expanded="${isOpen}">
                ${ICONS.chevronDown}
              </button>
            </div>
            <div style="display:${isOpen ? "grid" : "none"};gap:8px">
              <div style="font-size:13.5px;color:var(--ink-secondary)">${esc(formatCityTokens(g.summary))}</div>
              <ul class="guide-bullets">
                ${g.bullets.map((b) => `<li>${esc(formatCityTokens(b))}</li>`).join("")}
              </ul>
            </div>
            <div class="guide-footer">
              <span class="check-meta">${isRead ? "Изучено · бонус начислен" : "Откройте и отметьте после прочтения"}</span>
              <button type="button" class="btn btn-sm ${isRead ? "btn-outline" : "btn-primary"}" data-guide-read="${esc(g.id)}" ${isRead ? "disabled" : ""}>
                ${isRead ? "Изучено ✓" : "Отметить (+ " + rub(g.bonus) + ")"}
              </button>
            </div>
          </article>
        `;
      })
      .join("");

    return `
      <section class="card" aria-label="Гид владельца в пути">
        <div class="card-head">
          <div>
            <h1 class="section-title">Гид владельца: ${esc(sc.carName)}</h1>
            <p class="section-desc">Практические памятки под вашу комплектацию и маршрут. Отмечайте изученные карточки, чтобы подготовиться к выдаче и получить бонусы на допы.</p>
          </div>
          <span class="sla-pill ok tnum">Изучено ${readCount} из ${sc.guides.length}</span>
        </div>
        <div class="guide-grid">${guidesHtml}</div>
      </section>

      <section class="card" aria-label="Поддержка и контроль качества">
        <div class="card-head">
          <div>
            <h2 class="section-title">Сопровождение сделки и контроль качества</h2>
            <p class="section-desc">Документы для таможни передаются через Telegram-бот партнёра, а все данные по движению машины приходят напрямую из CRM Dongchedi.</p>
          </div>
        </div>
        <div class="support-grid">
          <div class="support-panel">
            <div class="manager-person">
              <div class="avatar-circle" style="background:${esc(partner.color)};color:#fff;border-color:transparent">${esc(partner.badge)}</div>
              <div class="check-text">
                <strong style="font-size:15px">${esc(partner.manager.name)} · ${esc(partner.name)}</strong>
                <span class="check-meta">${esc(partner.manager.role)} · ${esc(partner.manager.hours)}</span>
              </div>
            </div>
            <div style="font-size:13.5px;color:var(--ink-secondary)">
              Отправка паспорта РФ, ИНН, СНИЛС и согласование спецификации идут в <strong>${esc(partner.botTitle)}</strong> (${esc(partner.botName)}). После загрузки статус и бонусы обновляются в кабинете автоматически.
            </div>
            <div style="display:flex;flex-wrap:wrap;gap:8px">
              <a class="btn btn-primary btn-sm" href="tel:${esc(partner.manager.phone.replace(/[^+\d]/g, ""))}">${ICONS.phone}<span>${esc(partner.manager.phone)}</span></a>
              <button type="button" class="btn btn-outline btn-sm" id="copy-tg-btn">${ICONS.telegram}<span>Скопировать ${esc(partner.manager.telegram)}</span></button>
            </div>
          </div>

          <div class="support-panel">
            <div style="display:flex;align-items:center;gap:8px">
              ${ICONS.shield}
              <strong style="font-size:15px">Прямой контроль качества dongchedi.ru</strong>
            </div>
            <div style="font-size:13.5px;color:var(--ink-secondary)">
              Если менеджер партнёра задерживается с ответом или вы хотите перепроверить фактическое положение автомобиля ${esc(sc.carName)} (${esc(sc.dealNumber)}), отправьте запрос в операционный центр.
            </div>
            <div>
              <button type="button" class="btn btn-cobalt btn-sm" id="open-support-escalation-btn">
                ${ICONS.alert}
                <span>Запросить проверку статуса в dongchedi.ru</span>
              </button>
            </div>
          </div>
        </div>
      </section>
    `;
  }

  function renderMain() {
    const main = document.getElementById("app-main");
    let content = "";
    if (state.activeTab === "journey") {
      content = renderHeroShowroom() + renderCartoMap() + renderPassport() + renderJourneyActionSplit();
    } else if (state.activeTab === "stages") {
      content = renderStagesTab();
    } else if (state.activeTab === "finance") {
      content = renderFinanceTab();
    } else if (state.activeTab === "upsells") {
      content = renderUpsellsTab();
    } else if (state.activeTab === "guide") {
      content = renderGuideTab();
    }
    main.innerHTML = `<div class="tab-panel-anim">${content}</div>`;
  }

  function renderAll() {
    renderHeader();
    renderDemoDock();
    renderMain();
  }

  /* ---------- Event Delegation ---------- */

  document.addEventListener("click", function (e) {
    const tabBtn = e.target.closest("[data-tab]");
    if (tabBtn) {
      state.activeTab = tabBtn.getAttribute("data-tab");
      renderHeader();
      renderMain();
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    if (e.target.closest("#header-bonus-pill")) {
      state.activeTab = "upsells";
      renderHeader();
      renderMain();
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    if (e.target.closest("#demo-trigger") || e.target.closest("#demo-close-btn")) {
      state.demoOpen = !state.demoOpen;
      renderDemoDock();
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

    if (e.target.closest("#theme-toggle")) {
      state.theme = state.theme === "light" ? "dark" : "light";
      renderHeader();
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
        showToast(
          state.vinJustRevealed
            ? "Завод завершил сборку — присвоен и подтверждён VIN " + sc.vin + "!"
            : "Этап CRM закрыт — карта, паспорт и смета обновлены"
        );
      } else {
        showToast("Сделка уже дошла до финальной выдачи ключей!");
      }
      return;
    }

    if (e.target.closest("#reset-demo-btn")) {
      const sc = getScenario();
      state.cursorByRoute[sc.id] = sc.defaultCursor;
      state.vinJustRevealed = false;
      state.selectedWaypointIdx = null;
      state.highlightedStageCode = null;
      renderAll();
      showToast("Сценарий сброшен к исходной точке");
      return;
    }

    if (e.target.closest("#vin-copy-btn")) {
      const sc = getScenario();
      if (isVinVisible()) {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(sc.vin).catch(() => {});
        }
        showToast("VIN " + sc.vin + " скопирован");
      } else {
        showToast("VIN появится после этапа выпуска с завода (проверьте через «Следующий этап CRM»)");
      }
      return;
    }

    if (e.target.closest("#hero-open-unread-btn")) {
      const sc = getScenario();
      const repStage = computeStages().find(
        (s) => s.computedStatus === "done" && s.report && s.sealedByDefault && !state.unwrappedReports[sc.id + ":" + s.report.id]
      );
      state.activeTab = "stages";
      state.stageFilter = "media";
      state.highlightedStageCode = repStage ? repStage.code : null;
      renderHeader();
      renderMain();
      if (repStage) {
        const el = document.getElementById("stage-" + repStage.code);
        if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
      }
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
      state.activeTab = "stages";
      state.stageFilter = "all";
      state.highlightedStageCode = code;
      renderHeader();
      renderMain();
      setTimeout(() => {
        const target = document.getElementById("stage-" + code);
        if (target) target.scrollIntoView({ behavior: "smooth", block: "center" });
      }, 40);
      return;
    }

    if (e.target.closest("#share-passport-btn")) {
      const sc = getScenario();
      const stages = computeStages();
      const doneCount = stages.filter((s) => s.computedStatus === "done").length;
      const pct = Math.round((doneCount / stages.length) * 100);
      openDialog(
        "Карточка путешествия для отправки",
        `
        <div style="border-radius:18px;overflow:hidden;background:var(--obsidian);color:#fff;border:1px solid var(--obsidian-line)">
          <img src="${esc(sc.media.front)}" alt="${esc(sc.carName)}" style="width:100%;height:240px;object-fit:cover">
          <div style="padding:18px;display:grid;gap:10px">
            <div style="display:flex;justify-content:space-between;align-items:center">
              <strong style="font-size:20px">${esc(sc.carName)}</strong>
              <span class="sla-pill ok">${pct}% пути</span>
            </div>
            <div style="font-size:13px;color:var(--obsidian-muted)">${esc(sc.trimName)} · ${esc(sc.exteriorColor)}</div>
            <div style="display:flex;justify-content:space-between;font-size:12.5px;padding-top:10px;border-top:1px solid rgba(255,255,255,0.12)">
              <span class="mono">${isVinVisible() ? "VIN " + esc(sc.vin) : "Заводская линия"}</span>
              <span>Маршрут: ${esc(sc.baseName)} → ${esc(getCity().short)}</span>
            </div>
          </div>
        </div>
        <div style="display:flex;justify-content:flex-end;gap:8px">
          <button type="button" class="btn btn-primary btn-sm" id="copy-share-link-btn">Скопировать ссылку-открытку</button>
        </div>
      `
      );
      return;
    }

    if (e.target.closest("#copy-share-link-btn")) {
      showToast("Ссылка на карточку путешествия скопирована");
      closeDialog();
      return;
    }

    if (e.target.closest("#simulate-bot-btn")) {
      const sc = getScenario();
      const waiting = sc.clientTasks.filter(
        (t) => t.status === "waiting" && !state.completedClientTasks[sc.id + ":" + t.id]
      );
      if (waiting.length > 0) {
        const nextTask = waiting[0];
        state.completedClientTasks[sc.id + ":" + nextTask.id] = true;
        renderAll();
        showToast("API: Telegram-бот передал документ в CRM (+ " + rub(nextTask.bonus) + " бонусов)");
      }
      return;
    }

    const unwrapBtn = e.target.closest("[data-unwrap]");
    if (unwrapBtn) {
      const key = unwrapBtn.getAttribute("data-unwrap");
      state.unwrappedReports[key] = true;
      renderHeader();
      renderMain();
      showToast("Фоторепортаж из Китая раскрыт и сохранён в истории сделки");
      return;
    }

    const vidBtn = e.target.closest("[data-video-chap]");
    if (vidBtn) {
      const repKey = vidBtn.getAttribute("data-video-rep");
      const chapId = vidBtn.getAttribute("data-video-chap");
      state.activeVideoChapter[repKey] = chapId;
      renderMain();
      return;
    }

    const paintPart = e.target.closest("[data-paint-part]");
    if (paintPart) {
      state.selectedPaintPart = paintPart.getAttribute("data-paint-part");
      renderMain();
      return;
    }

    const thumbBtn = e.target.closest("[data-lightbox-src]");
    if (thumbBtn) {
      const src = thumbBtn.getAttribute("data-lightbox-src");
      const cap = thumbBtn.getAttribute("data-lightbox-cap");
      const meta = thumbBtn.getAttribute("data-lightbox-meta");
      openDialog(
        cap,
        `
        <img src="${esc(src)}" alt="${esc(cap)}" style="width:100%;border-radius:12px;max-height:64vh;object-fit:contain;background:#0c0e12">
        <div class="check-meta">${esc(meta)} · Оригинал из базы медиаконтроля Dongchedi</div>
      `
      );
      return;
    }

    const stageFilterBtn = e.target.closest("[data-stage-filter]");
    if (stageFilterBtn) {
      state.stageFilter = stageFilterBtn.getAttribute("data-stage-filter");
      renderMain();
      return;
    }

    const upsellCatBtn = e.target.closest("[data-upsell-cat]");
    if (upsellCatBtn) {
      state.upsellCategory = upsellCatBtn.getAttribute("data-upsell-cat");
      renderMain();
      return;
    }

    const toggleUpsellBtn = e.target.closest("[data-upsell-id]");
    if (toggleUpsellBtn && !toggleUpsellBtn.disabled) {
      const id = toggleUpsellBtn.getAttribute("data-upsell-id");
      const scId = getScenario().id;
      const cur = state.selectedUpsells[scId] || [];
      state.selectedUpsells[scId] = cur.includes(id) ? cur.filter((x) => x !== id) : [...cur, id];
      state.confirmedUpsells[scId] = false;
      renderHeader();
      renderMain();
      return;
    }

    if (e.target.closest("#confirm-upsell-btn")) {
      state.confirmedUpsells[getScenario().id] = true;
      renderMain();
      showToast("Пакет допуслуг зафиксирован в смете сделки");
      return;
    }

    const guideToggleBtn = e.target.closest("[data-guide-toggle]");
    if (guideToggleBtn) {
      const gid = guideToggleBtn.getAttribute("data-guide-toggle");
      state.expandedGuides[gid] = !state.expandedGuides[gid];
      renderMain();
      return;
    }

    const guideReadBtn = e.target.closest("[data-guide-read]");
    if (guideReadBtn && !guideReadBtn.disabled) {
      const gid = guideReadBtn.getAttribute("data-guide-read");
      state.readGuides[gid] = true;
      renderHeader();
      renderMain();
      showToast("Памятка отмечена — бонусы начислены на ваш счёт");
      return;
    }

    const receiptBtn = e.target.closest("[data-tranche]");
    if (receiptBtn) {
      const trId = receiptBtn.getAttribute("data-tranche");
      const sc = getScenario();
      const tr = sc.finance.tranches.find((t) => t.id === trId);
      if (tr) {
        openDialog(
          tr.title,
          `
          <div style="display:grid;gap:8px">
            <div class="ledger-row"><span>Сделка</span><strong class="mono">${esc(sc.dealNumber)}</strong></div>
            <div class="ledger-row"><span>Автомобиль</span><strong>${esc(sc.carName)}</strong></div>
            <div class="ledger-row"><span>Документ</span><span>${esc(tr.doc)}</span></div>
            <div class="ledger-row"><span>Дата / Условие</span><span class="tnum">${esc(formatCityTokens(tr.date))}</span></div>
            <div class="ledger-row"><span>Статус</span><span class="sla-pill ${tr.status === "paid" ? "ok" : "copper"}">${tr.status === "paid" ? "Оплачено и сверено" : "Ожидает этапа"}</span></div>
            <div class="ledger-row"><span>Сумма</span><strong class="tnum" style="font-size:18px">${rub(tr.amount)}</strong></div>
          </div>
        `
        );
      }
      return;
    }

    if (e.target.closest("#open-escalation-btn") || e.target.closest("#open-support-escalation-btn")) {
      const sc = getScenario();
      const partner = getPartner();
      openDialog(
        "Запрос прямой сверки статуса в dongchedi.ru",
        `
        <form id="escalation-form" style="display:grid;gap:12px">
          <div style="font-size:13.5px;color:var(--ink-secondary)">
            Сделка <strong class="mono">${esc(sc.dealNumber)}</strong> (${esc(sc.carName)}) · Партнёр: <strong>${esc(partner.name)}</strong>.
            Операционный центр проверит фактическое движение автомобиля в КНР и ответит в течение 30 минут.
          </div>
          <div class="form-field">
            <label for="esc-topic">Причина обращения</label>
            <select class="form-input" id="esc-topic">
              <option>Менеджер партнёра не отвечает более 4 часов</option>
              <option>Уточнить фактическую дату погрузки или границы</option>
              <option>Вопрос по фото/видео-отчёту из Китая</option>
              <option>Сверка платежа или стоимости допуслуг</option>
            </select>
          </div>
          <div class="form-field">
            <label for="esc-comment">Комментарий</label>
            <textarea class="form-input" id="esc-comment" rows="3" placeholder="Опишите ваш вопрос..."></textarea>
          </div>
          <div style="display:flex;justify-content:flex-end;gap:8px">
            <button type="button" class="btn btn-outline btn-sm" id="esc-cancel-btn">Отмена</button>
            <button type="submit" class="btn btn-cobalt btn-sm">Отправить запрос</button>
          </div>
        </form>
      `
      );
      return;
    }

    if (e.target.closest("#copy-tg-btn")) {
      const tg = getPartner().manager.telegram;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(tg).catch(() => {});
      }
      showToast("Контакт " + tg + " скопирован");
      return;
    }

    if (e.target.closest("#dialog-close-btn") || e.target.closest("#esc-cancel-btn")) {
      closeDialog();
    }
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
      showToast("Запрос зарегистрирован — контроль качества Dongchedi уже проверяет сделку");
    }
  });

  document.getElementById("app-dialog").addEventListener("click", function (e) {
    if (e.target === this) closeDialog();
  });

  renderAll();
})();
