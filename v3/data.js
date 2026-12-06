window.CABINET_DATA = {
  departments: {
    procurement: "Отдел закупки",
    international_settlements: "Международные расчёты",
    logistics: "Отдел логистики",
    media: "Фото и доп. оборудование",
    transit: "Транзит и брокер",
    customs_rf: "Таможня РФ и выдача"
  },

  partners: {
    autozakaz: {
      id: "autozakaz",
      name: "АвтоЗаказ Про",
      badge: "АЗ",
      color: "#0F4C81",
      subtitle: "Личный кабинет сделки",
      botName: "@autozakaz_pro_bot",
      botTitle: "Telegram-бот АвтоЗаказ Про",
      manager: {
        name: "Дмитрий Соколов",
        initials: "ДС",
        role: "Персональный менеджер партнёра",
        phone: "+7 (926) 418-22-90",
        telegram: "@sokolov_autozakaz",
        hours: "Ежедневно 09:00–20:00 МСК"
      }
    },
    prime: {
      id: "prime",
      name: "Prime Import Motors",
      badge: "PI",
      color: "#1B5E4A",
      subtitle: "White-label портал выдачи",
      botName: "@prime_import_bot",
      botTitle: "Telegram-бот Prime Import",
      manager: {
        name: "Алексей Громов",
        initials: "АГ",
        role: "Ведущий специалист сопровождения",
        phone: "+7 (903) 774-15-08",
        telegram: "@gromov_prime",
        hours: "Пн–Сб 10:00–19:00 МСК"
      }
    },
    dongchedi: {
      id: "dongchedi",
      name: "dongchedi.ru",
      badge: "DC",
      color: "#111820",
      subtitle: "Прямое сопровождение",
      botName: "@dongchedi_deal_bot",
      botTitle: "Telegram-бот dongchedi.ru",
      manager: {
        name: "Полина Захарова",
        initials: "ПЗ",
        role: "Руководитель отдела логистики и транзита",
        phone: "+86 181 8283 0055",
        telegram: "@dongchedi_support",
        hours: "09:00–19:00 (Владивосток / Суйфэньхэ)"
      }
    }
  },

  customsCities: {
    ussuriysk: {
      id: "ussuriysk",
      label: "Уссурийск",
      short: "Уссурийск",
      prep: "Уссурийске",
      acc: "Уссурийск",
      deliveryCity: "Уссурийск (выдача на терминале) или автовоз по РФ",
      customsPoint: "Таможенный пост Уссурийский",
      etaDeltaDays: -6,
      transitDeltaRub: -145000
    },
    moscow: {
      id: "moscow",
      label: "Москва",
      short: "Москва",
      prep: "Москве",
      acc: "Москву",
      deliveryCity: "Москва, ТЛЦ Белый Раст / выдача в центре",
      customsPoint: "ЦЭД / Таможенный пост Москва",
      etaDeltaDays: 0,
      transitDeltaRub: 0
    }
  },

  upsells: [
    {
      id: "ppf_front",
      category: "china_mod",
      categoryLabel: "В Китае (модификация)",
      name: "Оклейка зон риска полиуретаном (капот, бампер, фары, стойки)",
      desc: "Плёнка XPEL / GSWF 200 мкм в сервисе модификации в Китае — дешевле РФ на 38% и сразу в фотоотчёте.",
      price: 68000,
      deadlineRule: "china_mod",
      badge: "Выгода в КНР",
      hx: 31, hy: 58, zone: "Капот и фары"
    },
    {
      id: "electric_steps",
      category: "china_mod",
      categoryLabel: "В Китае (модификация)",
      name: "Выдвижные электрические пороги с подсветкой",
      desc: "Штатная установка в сервис-центре перед отправкой на приграничную базу с подключением к CAN-шине.",
      price: 86170,
      deadlineRule: "china_mod",
      badge: "Штатная шина",
      hx: 61, hy: 70, zone: "Пороги и двери"
    },
    {
      id: "gbt_charger",
      category: "china_mod",
      categoryLabel: "В Китае (модификация)",
      name: "Зарядная станция 7 кВт + переходник Type 2 → GB/T",
      desc: "Укладывается в багажник до пломбировки на автовоз, проверена на совместимость с электросетью РФ.",
      price: 34500,
      deadlineRule: "before_loading",
      badge: "Кладём в авто",
      hx: 79, hy: 57, zone: "Багажник и зарядка"
    },
    {
      id: "rus_multimedia",
      category: "rus_media",
      categoryLabel: "Русификация и SIM",
      name: "Полная русификация мультимедиа + Яндекс Навигатор и eSIM",
      desc: "Прошивка без следов вмешательства, голосовой ассистент, магазин приложений и передача мастер-аккаунта.",
      price: 49000,
      deadlineRule: "always",
      badge: "Хит выдачи",
      hx: 46, hy: 45, zone: "Мультимедиа и экран"
    },
    {
      id: "master_account",
      category: "rus_media",
      categoryLabel: "Русификация и SIM",
      name: "Оформление китайского мастер-аккаунта и телематики в приложении",
      desc: "Управление климатом, открытием дверей и контролем заряда со смартфона на постоянный номер владельца.",
      price: 18500,
      deadlineRule: "always",
      badge: "Для EV / EREV"
    },
    {
      id: "ceramic_rf",
      category: "detailing",
      categoryLabel: "Детейлинг в РФ",
      name: "Керамика кузова 2 слоя + защитная пропитка кожи салона",
      desc: "Выполняется после выгрузки с автовоза и мойки перед торжественной выдачей ключей.",
      price: 54000,
      deadlineRule: "always",
      badge: "Перед выдачей"
    },
    {
      id: "winter_tires",
      category: "detailing",
      categoryLabel: "Детейлинг в РФ",
      name: "Комплект зимней резины R20/R21 + шиномонтаж к дате выдачи",
      desc: "Подбираем по типоразмеру комплектации и переобуваем машину заранее к вашему приезду.",
      price: 112000,
      deadlineRule: "always",
      badge: "Сезонно",
      hx: 49, hy: 76, zone: "Колёса и шины"
    },
    {
      id: "cargo_insurance",
      category: "insurance",
      categoryLabel: "Страхование и ТО",
      name: "Расширенное страхование груза по всей трассе КНР → РФ",
      desc: "Покрытие на 100% рыночной стоимости автомобиля на период ж/д и автовозной перевозки до акта приёма.",
      price: 39000,
      deadlineRule: "before_loading",
      badge: "До погрузки",
      hx: 59, hy: 41, zone: "Кузов и защита в пути"
    },
    {
      id: "kasko_prep",
      category: "insurance",
      categoryLabel: "Страхование и ТО",
      name: "Подбор КАСКО + ОСАГО к дню выдачи ЭПТС",
      desc: "Расчёт по 6 страховым компаниям РФ с учётом китайского бренда и реальной стоимости восстановления.",
      price: 12000,
      deadlineRule: "always",
      badge: "Оформление"
    },
    {
      id: "covered_truck",
      category: "logistics_rf",
      categoryLabel: "Логистика и ГИБДД",
      name: "Крытый автовоз «до двери» + сопровождение постановки в ГИБДД",
      desc: "Индивидуальная доставка от терминала таможни до вашего адреса и прохождение осмотра без очередей.",
      price: 78000,
      deadlineRule: "always",
      badge: "Под ключ"
    }
  ],

  scenarios: {
    dealer: {
      id: "dealer",
      routeLabel: "Новый от дилера",
      crmCode: "dealer",
      dealNumber: "DCD-2026-4812",
      clientName: "Михаил Волков",
      carName: "AITO Wenjie M7",
      trimName: "Max 5 мест · Последовательный гибрид 192-LiDAR · 2026",
      year: 2026,
      mileage: "Новый (0 км)",
      powerSpec: "309 л.с. · Полный привод",
      batterySpec: "Запас хода 710 км CLTC",
      exteriorColor: "Винный металлик",
      exteriorHex: "#5E1926",
      carGlow: "rgba(138, 34, 56, 0.34)",
      interiorColor: "Бордовая кожа Nappa",
      interiorHex: "#7B2432",
      baseName: "Суйфэньхэ",
      geoLabel: "СУЙФЭНЬХЭ · 44.39°N 131.16°E · −7°C",
      paymentMethod: "ВТБ (5 кал. дней)",
      vin: "LVZZ74A98TC041892",
      vinAssigned: true,
      vinStageCode: "china_movement_start",
      defaultCursor: 11, // border_arrival done, base_media ready to unwrap, export_certificate in parallel!
      media: {
        front: "../assets/aito-front.webp",
        side: "../assets/aito-side.webp",
        rear: "../assets/aito-rear.webp",
        interior: "../assets/aito-interior.webp",
        extra: "../assets/aito-extra.webp"
      },
      waypoints: [
        { code: "start", title: "Дилер AITO", city: "Чунцин, КНР", stageCode: "vehicle_assignment", km: 0, mx: 615, my: 325, weather: "+14°C · Ясно" },
        { code: "mod", title: "Сервис модификации", city: "Шэньян", stageCode: "modification", km: 2340, mx: 805, my: 235, weather: "−4°C · Сухо" },
        { code: "base", title: "База Суйфэньхэ", city: "Приграничный склад", stageCode: "border_arrival", km: 3090, mx: 882, my: 196, weather: "−7°C · Охраняемый склад" },
        { code: "border", title: "Граница / Погрузка", city: "Пограничный → РФ", stageCode: "loading_transit", km: 3210, mx: 922, my: 184, weather: "−8°C · Таможенный коридор" },
        { code: "customs", title: "Таможня и СБКТС", city: "{CUSTOMS}", stageCode: "rf_customs", km: 6840, mx: 188, my: 108, weather: "−3°C · Терминал РФ" },
        { code: "handover", title: "Выдача ключей", city: "{DELIVERY}", stageCode: "rf_handover", km: 6890, mx: 158, my: 112, weather: "Готов к приёмке" }
      ],
      finance: {
        cnyPrice: 320000,
        rateVtb: 12.611,
        rateDate: "14.11.2026",
        items: [
          { label: "Выкуп автомобиля у дилера в КНР", sub: "320 000 CNY × 12,611 ₽ (курс ВТБ зафиксирован)", rub: 4035520 },
          { label: "Банковская комиссия за международный перевод", sub: "Канал ВТБ, 2,0%", rub: 80710 },
          { label: "Расходы на территории Китая", sub: "Автовоз до сервиса, стоянка, экспортная очистка КНР", rub: 208651 },
          { label: "Доставка и транзит до терминала выдачи", sub: "Приграничная база Суйфэньхэ → {CUSTOMS}", rub: 250381, adjustsWithCity: true },
          { label: "Таможенные платежи (пошлина и сборы)", sub: "Без учёта утилизационного сбора", rub: 1617389 },
          { label: "Утилизационный сбор РФ", sub: "Расчёт по ставке категории M1", rub: 1560000 },
          { label: "Брокер, СВХ, лаборатория СБКТС и ЭПТС", sub: "Полный пакет документов для постановки на учёт", rub: 95000 },
          { label: "Комиссия партнёра и сопровождение сделки", sub: "Включает проверку и фото/видео-контроль Dongchedi", rub: 129764 }
        ],
        tranches: [
          { id: "tr1", title: "Транш 1 · Задаток и бронирование", date: "10.11.2026", amount: 300000, status: "paid", doc: "Квитанция № 4812-01" },
          { id: "tr2", title: "Транш 2 · Инвойс и расходы в КНР (ВТБ)", date: "15.11.2026", amount: 4324881, status: "paid", doc: "Платёжное поручение ВТБ № 90412" },
          { id: "tr3", title: "Транш 3 · Таможня РФ, СБКТС и выдача", date: "По прибытии в {CUSTOMS_ACC}", amount: 3352534, status: "upcoming", doc: "Счёт сформируется после выхода CMR" }
        ]
      },
      clientTasks: [
        { id: "t_contract", title: "Договор подбора и спецификация подписаны", meta: "Подтверждено в Telegram-боте 10.11.2026", status: "done", bonus: 2000 },
        { id: "t_vin", title: "VIN-номер сверен с инвойсом", meta: "LVZZ74A98TC041892 подтверждён", status: "done", bonus: 3000 },
        { id: "t_passport", title: "Паспорт РФ, ИНН и СНИЛС для таможни и ЭПТС", meta: "Ожидается загрузка в Telegram-боте партнёра", status: "waiting", bonus: 5000 }
      ],
      guides: [
        {
          id: "g_aito_1",
          title: "Как работает 192-линейный LiDAR и ассистенты в РФ",
          readTime: "2 мин",
          bonus: 1500,
          summary: "Адаптивный круиз, удержание в полосе и автопарковка работают в России без геоограничений.",
          bullets: [
            "Навигационные карты встроенного штатного комплекса в РФ требуют установки Яндекс Навигатора при русификации.",
            "Камеры кругового обзора 540° с режимом «прозрачный капот» доступны сразу с завода."
          ]
        },
        {
          id: "g_aito_2",
          title: "Зарядка GB/T и топливный режим генератора",
          readTime: "3 мин",
          bonus: 1500,
          summary: "На борту два порта китайского стандарта GB/T (медленный AC и быстрый DC).",
          bullets: [
            "Для публичных станций Type 2 / CCS2 в РФ понадобится переходник — его можно положить в багажник до погрузки.",
            "Рекомендованное топливо для ДВС-генератора — АИ-95."
          ]
        },
        {
          id: "g_aito_3",
          title: "Что происходит на этапе «Экспортный сертификат + База»",
          readTime: "2 мин",
          bonus: 1000,
          summary: "Почему этапы в Китае идут параллельно и не задерживают друг друга.",
          bullets: [
            "Пока машина едет на базу Суйфэньхэ и проходит фотосъёмку, логисты параллельно оформляют экспортный сертификат (10–20 дней).",
            "Как только оба документа готовы — автомобиль встаёт в очередь на погрузку."
          ]
        },
        {
          id: "g_aito_4",
          title: "Чек-лист документов для быстрого выпуска ЭПТС",
          readTime: "2 мин",
          bonus: 1000,
          summary: "Подготовьте доступ к «Системе электронных паспортов» заранее, чтобы не терять 2–3 дня на выдаче.",
          bullets: [
            "Зарегистрируйтесь на portal.elpts.ru через Госуслуги до прибытия авто на таможню.",
            "Проверьте совпадение прописки в паспорте и загруженного в Telegram-бот файла."
          ]
        }
      ],
      stages: [
        { code: "vehicle_assignment", phase: 1, title: "Присвоение автомобиля у дилера", dept: "procurement", sla: "1 дн", status: "done", date: "10.11.2026", parallelGroup: null, note: "Закреплена квота дилера, комплектация Max подтверждена." },
        { code: "invoice", phase: 1, title: "Подготовка и загрузка инвойса", dept: "international_settlements", sla: "1–2 дн", status: "done", date: "12.11.2026", parallelGroup: "p1_pay", note: "Инвойс выставлен и проверен валютным контролем." },
        { code: "payment", phase: 1, title: "Подтверждение оплаты через ВТБ", dept: "international_settlements", sla: "до 5 дн", status: "done", date: "15.11.2026", parallelGroup: "p1_pay", note: "Китайский дилер подтвердил зачисление юаней." },
        { code: "booking_video", phase: 1, title: "Видео бронирования автомобиля", dept: "media", sla: "3 дн", status: "done", date: "13.11.2026", parallelGroup: "p1_media", report: {
          id: "rep_aito_book",
          title: "Видео-фиксация бронирования у дилера",
          location: "Чунцин, дилерский центр AITO",
          timestamp: "13.11.2026 · 14:18 (Владивосток)",
          summary: "Показана машина, сверены шильдики даты выпуска (2026) и отсутствие дефектов ЛКП на выдаче дилера.",
          photos: [
            { src: "../assets/aito-front.webp", caption: "Дилерская площадка · общий вид" },
            { src: "../assets/aito-interior.webp", caption: "Салон бордовая кожа Nappa" }
          ]
        }},
        { code: "china_movement_start", phase: 2, title: "Начало движения от дилера по КНР", dept: "logistics", sla: "1 дн", status: "done", date: "17.11.2026", parallelGroup: null, note: "Погружен на автовоз до сервиса модификации, VIN присвоен." },
        { code: "modification_arrival", phase: 2, title: "Прибытие в сервис модификации", dept: "logistics", sla: "7 дн", status: "done", date: "22.11.2026", parallelGroup: null, note: "Автомобиль принят на площадку сервиса без замечаний." },
        { code: "modification", phase: 2, title: "Модификация и доп. оборудование", dept: "media", sla: "10–15 дн", status: "done", date: "29.11.2026", parallelGroup: null, report: {
          id: "rep_aito_mod",
          title: "Фотоотчёт выполненных работ в КНР",
          location: "Сервис модификации, Шэньян",
          timestamp: "29.11.2026 · 16:40 (Владивосток)",
          summary: "Проведена предэкспортная подготовка, проверен заряд тяговой батареи (84%) и сохранность кузова.",
          photos: [
            { src: "../assets/aito-side.webp", caption: "Проверка кузова сбоку" },
            { src: "../assets/aito-extra.webp", caption: "Контроль дисков и оптики" }
          ]
        }},
        { code: "border_dispatch", phase: 2, title: "Отправка к приграничной базе Суйфэньхэ", dept: "logistics", sla: "1 дн", status: "done", date: "30.11.2026", parallelGroup: null, note: "Отправлен автовозом в сторону границы КНР/РФ." },
        { code: "border_arrival", phase: 2, title: "Прибытие на приграничную базу Суйфэньхэ", dept: "logistics", sla: "7–9 дн", status: "done", date: "05.12.2026", parallelGroup: "p2_parallel", note: "Разгружен на охраняемой площадке Dongchedi в Суйфэньхэ." },
        { code: "base_media", phase: 2, title: "Фото и сверка VIN на приграничной базе", dept: "media", sla: "3 дн", status: "done", date: "06.12.2026", parallelGroup: "p2_parallel", sealedByDefault: true, report: {
          id: "rep_aito_base",
          title: "Репортаж со склада в Суйфэньхэ и сверка VIN",
          location: "База Dongchedi · Суйфэньхэ",
          timestamp: "06.12.2026 · 11:25 (Владивосток)",
          summary: "Сняты 4 ракурса кузова и салона на базе, проверен VIN LVZZ74A98TC041892, оба ключа в наличии.",
          photos: [
            { src: "../assets/aito-front.webp", caption: "Спереди · Суйфэньхэ" },
            { src: "../assets/aito-side.webp", caption: "Левый борт" },
            { src: "../assets/aito-rear.webp", caption: "Задняя часть и оптика" },
            { src: "../assets/aito-interior.webp", caption: "Салон и панель приборов" }
          ]
        }},
        { code: "export_certificate", phase: 2, title: "Оформление экспортного сертификата КНР", dept: "logistics", sla: "10–20 дн (идёт сейчас)", status: "active", date: "Ожидается ~10.12.2026", parallelGroup: "p2_parallel", note: "Документ подан в экспортное окно одновременно с перегоном на базу." },
        { code: "loading_queue", phase: 3, title: "Постановка в очередь на погрузку", dept: "transit", sla: "7–10 дн", status: "locked", date: "После сертификата", parallelGroup: null, futureArtifact: "Подтверждение слота на автовоз / трал" },
        { code: "loading_transit", phase: 3, title: "Погрузка и передача в транзит", dept: "transit", sla: "По графику", status: "locked", date: "Ожидается", parallelGroup: null },
        { code: "loading_photo", phase: 3, title: "Фотоотчёт погрузки на автовоз", dept: "media", sla: "3 дн", status: "locked", date: "Ожидается", parallelGroup: "p3_final", futureArtifact: "4 фото погрузки и крепления на платформе" },
        { code: "cmr", phase: 3, title: "Выпуск международной накладной CMR", dept: "transit", sla: "1–2 дн", status: "locked", date: "Ожидается", parallelGroup: "p3_final", futureArtifact: "Скан CMR и дата перехода" },
        { code: "exit", phase: 3, title: "Выезд через границу КНР → РФ", dept: "transit", sla: "По графику", status: "locked", date: "Ожидается", parallelGroup: "p3_final" },
        { code: "unloading", phase: 3, title: "Выгрузка на терминале в РФ", dept: "logistics", sla: "По графику", status: "locked", date: "Ожидается", parallelGroup: "p3_final" },
        { code: "unloading_video", phase: 3, title: "Видео выгрузки на терминале", dept: "media", sla: "3 дн", status: "locked", date: "Ожидается", parallelGroup: "p3_final", futureArtifact: "Видео осмотра после доставки" },
        { code: "rf_customs", phase: 4, title: "Таможенное оформление и оплата ТПО ({CUSTOMS})", dept: "customs_rf", sla: "4–6 дн", status: "locked", date: "Ожидается", parallelGroup: null, futureArtifact: "Таможенный приходный ордер (ТПО) и утильсбор" },
        { code: "rf_epts", phase: 4, title: "Лаборатория, СБКТС и выпуск действующего ЭПТС", dept: "customs_rf", sla: "3–5 дн", status: "locked", date: "Ожидается", parallelGroup: null, futureArtifact: "Выписка СБКТС и активный статус ЭПТС" },
        { code: "rf_handover", phase: 4, title: "Финальная подготовка и выдача ключей ({DELIVERY})", dept: "customs_rf", sla: "1 дн", status: "locked", date: "Финиш", parallelGroup: null }
      ]
    },

    production: {
      id: "production",
      routeLabel: "Под производство",
      crmCode: "production",
      dealNumber: "DCD-2026-5039",
      clientName: "Елена Сафронова",
      carName: "Li Auto L9 Ultra",
      trimName: "Ultra 6 мест · Рестайлинг 2026 · Пневмоподвеска",
      year: 2026,
      mileage: "Заказ на завод (0 км)",
      powerSpec: "449 л.с. · Полный привод",
      batterySpec: "Запас хода 1 412 км CLTC",
      exteriorColor: "Титановый серый",
      exteriorHex: "#8C929C",
      carGlow: "rgba(91, 137, 255, 0.28)",
      interiorColor: "Светло-бежевая кожа",
      interiorHex: "#DDD6CC",
      baseName: "Хуньчунь",
      geoLabel: "ЧАНЧЖОУ · 31.81°N 119.97°E · +11°C",
      paymentMethod: "Платёжный агент (Киргизия, до 15 дн)",
      vin: "HLX792A46TD088314",
      vinAssigned: false,
      vinStageCode: "factory_production",
      defaultCursor: 4, // factory_production active (waiting 60-75d, VIN pending!)
      media: {
        front: "../assets/li-front.webp",
        side: "../assets/li-side.webp",
        rear: "../assets/li-rear.webp",
        interior: "../assets/li-interior.webp",
        extra: "../assets/li-front.webp"
      },
      waypoints: [
        { code: "start", title: "Завод Li Auto", city: "Чанчжоу, КНР", stageCode: "factory_production", km: 0, mx: 785, my: 318, weather: "+11°C · Сборочный цех" },
        { code: "mod", title: "Сервис доп. опций", city: "Шэньян", stageCode: "modification", km: 1980, mx: 808, my: 236, weather: "−4°C · Сервис-бокс" },
        { code: "base", title: "База Хуньчунь", city: "Граница Приморье", stageCode: "border_arrival", km: 2860, mx: 896, my: 212, weather: "−6°C · Приграничный склад" },
        { code: "border", title: "Переход и транзит", city: "Краскино → РФ", stageCode: "loading_transit", km: 2940, mx: 932, my: 198, weather: "−5°C · Транзит" },
        { code: "customs", title: "Таможня и СБКТС", city: "{CUSTOMS}", stageCode: "rf_customs", km: 6620, mx: 188, my: 108, weather: "Терминал РФ" },
        { code: "handover", title: "Выдача ключей", city: "{DELIVERY}", stageCode: "rf_handover", km: 6680, mx: 158, my: 112, weather: "Выдача" }
      ],
      finance: {
        cnyPrice: 439800,
        rateVtb: 12.74,
        rateDate: "28.11.2026",
        items: [
          { label: "Заказ комплектации на заводе Li Auto", sub: "439 800 CNY × 12,74 ₽ (платёжный агент)", rub: 5603052 },
          { label: "Комиссия платёжного агента (Киргизия)", sub: "Фиксированный расчётный коридор", rub: 168090 },
          { label: "Внутрикитайская логистика и экспорт", sub: "Завод → сервис модификации → база Хуньчунь", rub: 215400 },
          { label: "Доставка и транзит до терминала выдачи", sub: "База Хуньчунь → {CUSTOMS}", rub: 265000, adjustsWithCity: true },
          { label: "Таможенные платежи (пошлина и сборы)", sub: "Расчёт на физическое лицо / коммерческий утиль", rub: 2140000 },
          { label: "Утилизационный сбор РФ", sub: "Актуальная ставка категории M1", rub: 1560000 },
          { label: "Брокер, СВХ, СБКТС и ЭПТС", sub: "Полное оформление в РФ", rub: 98000 },
          { label: "Комиссия партнёра и сопровождение", sub: "Включает контроль завода и инспекцию Dongchedi", rub: 145000 }
        ],
        tranches: [
          { id: "tr1", title: "Транш 1 · Бронь квоты на заводе", date: "19.11.2026", amount: 500000, status: "paid", doc: "Квитанция № 5039-01" },
          { id: "tr2", title: "Транш 2 · Заводской инвойс (Киргизия)", date: "28.11.2026", amount: 5486542, status: "paid", doc: "Агентский акт № KG-782" },
          { id: "tr3", title: "Транш 3 · Таможня, СБКТС и доставка", date: "По прибытии в {CUSTOMS_ACC}", amount: 4208000, status: "upcoming", doc: "Будет выставлен после отгрузки с завода" }
        ]
      },
      clientTasks: [
        { id: "t_order", title: "Заводская заявка и цвет кузова согласованы", meta: "Номер слота завода #LZ-26-9914", status: "done", bonus: 2500 },
        { id: "t_passport", title: "Паспорт РФ и ИНН для таможни", meta: "Ожидается в Telegram-боте (можно сдать заранее)", status: "waiting", bonus: 5000 },
        { id: "t_addons", title: "Согласовать допы до выхода с завода", meta: "Сервис модификации впереди — окно открыто", status: "waiting", bonus: 2500 }
      ],
      guides: [
        {
          id: "g_li_1",
          title: "Почему производство занимает 60–75 дней и как появляется VIN",
          readTime: "2 мин",
          bonus: 2000,
          summary: "VIN формируется на сборочной линии за 4–6 дней до отгрузки с завода.",
          bullets: [
            "Сразу после присвоения VIN карточка в этом кабинете переключится из режима предзаказа и откроет инвойс с номером кузова.",
            "Нажмите наверху «Следующий этап CRM», чтобы в демо увидеть момент присвоения VIN."
          ]
        },
        {
          id: "g_li_2",
          title: "Мастер-аккаунт Li Auto: что нужно подготовить заранее",
          readTime: "3 мин",
          bonus: 1500,
          summary: "Без привязки мастер-аккаунта на этапе выдачи часть функций телематики недоступна.",
          bullets: [
            "Можно заказать настройку мастер-аккаунта и eSIM в витрине допуслуг ниже — команда сделает всё до передачи ключей."
          ]
        },
        {
          id: "g_li_3",
          title: "Когда выгоднее всего заказывать оклейку плёнкой",
          readTime: "2 мин",
          bonus: 1000,
          summary: "После завода машина по пути на границу заезжает в наш сервис модификации.",
          bullets: [
            "Пока идёт сборка на заводе — окно модификации в Китае полностью открыто, стоимость на 35–40% ниже российских детейлингов."
          ]
        },
        {
          id: "g_li_4",
          title: "Платёж через платёжного агента: как проверяется сверка",
          readTime: "2 мин",
          bonus: 1000,
          summary: "Средства зачисляются на завод через расчётный узел в течение до 15 дней и подтверждаются квитанцией.",
          bullets: [
            "Ваше поступление от 28.11.2026 уже подтверждено — завод принял заказ в производственную очередь."
          ]
        }
      ],
      stages: [
        { code: "vehicle_assignment", phase: 1, title: "Формирование заявки на завод Li Auto", dept: "procurement", sla: "1 дн", status: "done", date: "19.11.2026", parallelGroup: null, note: "Производственный слот #LZ-26-9914 подтверждён." },
        { code: "invoice", phase: 1, title: "Подготовка и загрузка заводского инвойса", dept: "international_settlements", sla: "1–2 дн", status: "done", date: "20.11.2026", parallelGroup: "p1_pay" },
        { code: "payment", phase: 1, title: "Подтверждение средств через платёжного агента", dept: "international_settlements", sla: "до 15 дн", status: "done", date: "28.11.2026", parallelGroup: "p1_pay", note: "Оплата получена заводом без задержек." },
        { code: "booking_video", phase: 1, title: "Подтверждение бронирования производственного слота", dept: "media", sla: "3 дн", status: "done", date: "21.11.2026", parallelGroup: "p1_media", sealedByDefault: true, report: {
          id: "rep_li_book",
          title: "Скринкаст и подтверждение заявки из дилерской системы КНР",
          location: "Офис закупки · Чанчжоу",
          timestamp: "21.11.2026 · 12:10 (Владивосток)",
          summary: "Подтверждены цвет Титановый серый, светлый салон, 21-дюймовые диски и статус в производственном плане.",
          photos: [
            { src: "../assets/li-front.webp", caption: "Эталонная конфигурация Ultra" },
            { src: "../assets/li-interior.webp", caption: "Светло-бежевая кожа" }
          ]
        }},
        { code: "factory_production", phase: 2, title: "Выпуск автомобиля с завода Li Auto", dept: "procurement", sla: "60–75 дн (идёт сейчас)", status: "active", date: "Сборка на линии · ориентир январь 2027", parallelGroup: null, note: "Ожидается присвоение заводского VIN-номера и отгрузка на автовоз." },
        { code: "china_movement_start", phase: 2, title: "Начало движения с завода + фиксация VIN", dept: "logistics", sla: "1 дн", status: "locked", date: "После выпуска", parallelGroup: null },
        { code: "modification_arrival", phase: 2, title: "Прибытие в сервис модификации", dept: "logistics", sla: "7 дн", status: "locked", date: "Ожидается", parallelGroup: null },
        { code: "modification", phase: 2, title: "Выполнение модификации автомобиля", dept: "media", sla: "10–15 дн", status: "locked", date: "Ожидается", parallelGroup: null, futureArtifact: "Фото и видео установленного доп. оборудования" },
        { code: "border_dispatch", phase: 2, title: "Отправка к приграничной базе Хуньчунь", dept: "logistics", sla: "1 дн", status: "locked", date: "Ожидается", parallelGroup: null },
        { code: "border_arrival", phase: 2, title: "Прибытие на приграничную базу Хуньчунь", dept: "logistics", sla: "7–9 дн", status: "locked", date: "Ожидается", parallelGroup: "p2_border" },
        { code: "base_media", phase: 2, title: "Фото и видео после прибытия на базу", dept: "media", sla: "3 дн", status: "locked", date: "Ожидается", parallelGroup: "p2_border", futureArtifact: "Живые фото кузова, салона и шильдика VIN" },
        { code: "export_certificate", phase: 2, title: "Экспортный сертификат в пути", dept: "logistics", sla: "10–20 дн", status: "locked", date: "Ожидается", parallelGroup: "p2_export", futureArtifact: "Скан экспортного сертификата КНР" },
        { code: "loading_queue", phase: 3, title: "Очередь на погрузку в транзит", dept: "transit", sla: "7–10 дн", status: "locked", date: "Ожидается", parallelGroup: null },
        { code: "loading_transit", phase: 3, title: "Погрузка и передача в транзит", dept: "transit", sla: "По графику", status: "locked", date: "Ожидается", parallelGroup: null },
        { code: "loading_photo", phase: 3, title: "Фото погрузки", dept: "media", sla: "3 дн", status: "locked", date: "Ожидается", parallelGroup: "p3_final" },
        { code: "cmr", phase: 3, title: "Получение CMR после погрузки", dept: "transit", sla: "1–2 дн", status: "locked", date: "Ожидается", parallelGroup: "p3_final" },
        { code: "exit", phase: 3, title: "Выезд автомобиля через границу", dept: "transit", sla: "По графику", status: "locked", date: "Ожидается", parallelGroup: "p3_final" },
        { code: "unloading", phase: 3, title: "Выгрузка на терминале", dept: "logistics", sla: "По графику", status: "locked", date: "Ожидается", parallelGroup: "p3_final" },
        { code: "unloading_video", phase: 3, title: "Видео выгрузки", dept: "media", sla: "3 дн", status: "locked", date: "Ожидается", parallelGroup: "p3_final" },
        { code: "rf_customs", phase: 4, title: "Таможня РФ и оплата ТПО ({CUSTOMS})", dept: "customs_rf", sla: "4–6 дн", status: "locked", date: "Ожидается", parallelGroup: null },
        { code: "rf_epts", phase: 4, title: "СБКТС и выпуск ЭПТС", dept: "customs_rf", sla: "3–5 дн", status: "locked", date: "Ожидается", parallelGroup: null },
        { code: "rf_handover", phase: 4, title: "Выдача ключей владельцу ({DELIVERY})", dept: "customs_rf", sla: "1 дн", status: "locked", date: "Финиш", parallelGroup: null }
      ]
    },

    stock: {
      id: "stock",
      routeLabel: "В наличии на базе",
      crmCode: "stock",
      dealNumber: "DCD-2026-4705",
      clientName: "Артём Кузнецов",
      carName: "Zeekr 001 Max",
      trimName: "95 кВт·ч · Полный привод · Пневма + двери с доводчиками · 2026",
      year: 2026,
      mileage: "Новый · на базе (14 км)",
      powerSpec: "789 л.с. · Полный привод",
      batterySpec: "Запас хода 705 км CLTC",
      exteriorColor: "Обсидиан чёрный",
      exteriorHex: "#17191D",
      carGlow: "rgba(56, 114, 240, 0.28)",
      interiorColor: "Кремовый салон",
      interiorHex: "#E5DFD4",
      baseName: "Суйфэньхэ",
      geoLabel: "СУЙФЭНЬХЭ · ТЕРМИНАЛ · −7°C",
      paymentMethod: "ВТБ (5 кал. дней)",
      vin: "L6T79T2E8TN019442",
      vinAssigned: true,
      vinStageCode: "vehicle_assignment",
      defaultCursor: 7, // loading_transit active, loading_photo sealed report ready!
      media: {
        front: "../assets/zeekr-front.webp",
        side: "../assets/zeekr-side.webp",
        rear: "../assets/zeekr-rear.webp",
        interior: "../assets/zeekr-interior.webp",
        extra: "../assets/zeekr-front.webp"
      },
      waypoints: [
        { code: "base", title: "База Суйфэньхэ", city: "Автомобиль в наличии", stageCode: "vehicle_assignment", km: 0, mx: 882, my: 196, weather: "−7°C · Склад КНР" },
        { code: "loading", title: "Погрузка на трал", city: "Терминал Суйфэньхэ", stageCode: "loading_transit", km: 15, mx: 904, my: 189, weather: "−7°C · Погрузка" },
        { code: "border", title: "Погранпереход", city: "Суйфэньхэ → Пограничный", stageCode: "exit", km: 140, mx: 938, my: 180, weather: "Граница КНР/РФ" },
        { code: "customs", title: "Таможня и СБКТС", city: "{CUSTOMS}", stageCode: "rf_customs", km: 3770, mx: 188, my: 108, weather: "Терминал РФ" },
        { code: "handover", title: "Выдача ключей", city: "{DELIVERY}", stageCode: "rf_handover", km: 3820, mx: 158, my: 112, weather: "Выдача" }
      ],
      finance: {
        cnyPrice: 289000,
        rateVtb: 12.611,
        rateDate: "22.11.2026",
        items: [
          { label: "Выкуп автомобиля с приграничной базы", sub: "289 000 CNY × 12,611 ₽ (курс ВТБ)", rub: 3644579 },
          { label: "Банковская комиссия за оплату", sub: "ВТБ 2,0%", rub: 72892 },
          { label: "Стоянка, предпродажный осмотр и экспорт КНР", sub: "База Суйфэньхэ", rub: 142000 },
          { label: "Доставка и транзит до терминала выдачи", sub: "Суйфэньхэ → {CUSTOMS}", rub: 245000, adjustsWithCity: true },
          { label: "Таможенные платежи (пошлина электромобиля)", sub: "15% + НДС + сбор", rub: 1412000 },
          { label: "Утилизационный сбор РФ", sub: "Действующая ставка электромобиля", rub: 1560000 },
          { label: "Брокер, СВХ, лаборатория СБКТС и ЭПТС", sub: "Полный пакет документов", rub: 95000 },
          { label: "Комиссия партнёра и сервис Dongchedi", sub: "Ускоренный выпуск со склада", rub: 120000 }
        ],
        tranches: [
          { id: "tr1", title: "Транш 1 · Бронь со склада в Суйфэньхэ", date: "20.11.2026", amount: 300000, status: "paid", doc: "Квитанция № 4705-01" },
          { id: "tr2", title: "Транш 2 · Полная оплата авто в КНР (ВТБ)", date: "25.11.2026", amount: 3559471, status: "paid", doc: "Платёж ВТБ № 88120" },
          { id: "tr3", title: "Транш 3 · Таможня РФ, СБКТС и логистика", date: "При подаче декларации", amount: 3432000, status: "upcoming", doc: "Счёт готовится по факту выезда" }
        ]
      },
      clientTasks: [
        { id: "t_contract", title: "Договор и бронь склада подтверждены", meta: "Авто закреплён за вами 20.11.2026", status: "done", bonus: 2000 },
        { id: "t_passport", title: "Паспорт РФ, ИНН и СНИЛС приняты ботом", meta: "Проверены брокером — готовы к таможне", status: "done", bonus: 5000 },
        { id: "t_elpts", title: "Подтвердить адрес личного кабинета на elpts.ru", meta: "Укажите email в Telegram-боте для выпуска ЭПТС", status: "waiting", bonus: 3000 }
      ],
      guides: [
        {
          id: "g_zk_1",
          title: "Экспресс-маршрут «Из наличия»: почему он быстрее на 3–4 недели",
          readTime: "2 мин",
          bonus: 1500,
          summary: "Автомобиль уже находился на нашей приграничной базе в Суйфэньхэ в день брони.",
          bullets: [
            "Исключены перегон от дилера по Китаю и ожидание завода.",
            "Экспортный сертификат и фото на базе делались параллельно с подтверждением платежа ВТБ."
          ]
        },
        {
          id: "g_zk_2",
          title: "Как читать накладную CMR после погрузки",
          readTime: "2 мин",
          bonus: 1500,
          summary: "В CMR указаны госномер тягача, VIN-номер, маршрут и точный вес автомобиля.",
          bullets: [
            "Сразу после выхода CMR брокер подаёт предварительную декларацию на таможню в {CUSTOMS}."
          ]
        },
        {
          id: "g_zk_3",
          title: "Подготовка к зарядке Zeekr 001 дома и на трассе",
          readTime: "3 мин",
          bonus: 1000,
          summary: "Платформа 800В принимает быструю зарядку до 400 кВт (в РФ через переходник CCS2–GB/T).",
          bullets: [
            "При заказе в витрине ниже переходник кладём в машину до пересечения границы или выдаём на терминале."
          ]
        },
        {
          id: "g_zk_4",
          title: "Что проверить в день получения ключей",
          readTime: "2 мин",
          bonus: 1000,
          summary: "Сверка VIN, два ключ-брелока + NFC-карта, зарядный кабель, статус ЭПТС «Действующий».",
          bullets: [
            "Все отчёты до и после выгрузки сохраняются в этом кабинете навсегда."
          ]
        }
      ],
      stages: [
        { code: "vehicle_assignment", phase: 1, title: "Присвоение автомобиля со склада Суйфэньхэ", dept: "procurement", sla: "1 дн", status: "done", date: "20.11.2026", parallelGroup: null, note: "VIN L6T79T2E8TN019442 снят с открытой продажи." },
        { code: "invoice", phase: 1, title: "Подготовка инвойса", dept: "international_settlements", sla: "2 дн", status: "done", date: "21.11.2026", parallelGroup: "p1_pay" },
        { code: "payment", phase: 1, title: "Подтверждение оплаты ВТБ", dept: "international_settlements", sla: "5 дн", status: "done", date: "25.11.2026", parallelGroup: "p1_pay" },
        { code: "booking_video", phase: 1, title: "Видео бронирования на базе", dept: "media", sla: "3 дн", status: "done", date: "21.11.2026", parallelGroup: "p1_media", report: {
          id: "rep_zk_book",
          title: "Видео бронирования на стоянке в Суйфэньхэ",
          location: "База Dongchedi · Суйфэньхэ",
          timestamp: "21.11.2026 · 15:02 (Владивосток)",
          summary: "Зафиксированы пробег 14 км, обход по кругу и сверка таблички VIN.",
          photos: [
            { src: "../assets/zeekr-front.webp", caption: "Обсидиан чёрный · Спереди" },
            { src: "../assets/zeekr-interior.webp", caption: "Кремовый салон" }
          ]
        }},
        { code: "export_certificate", phase: 2, title: "Экспортный сертификат КНР", dept: "logistics", sla: "10–20 дн", status: "done", date: "02.12.2026", parallelGroup: "p2_stock" },
        { code: "base_media", phase: 2, title: "Фото и сверка VIN на базе", dept: "media", sla: "3 дн", status: "done", date: "23.11.2026", parallelGroup: "p2_stock", report: {
          id: "rep_zk_base",
          title: "Полная фотосъёмка на приграничном складе",
          location: "База Dongchedi · Суйфэньхэ",
          timestamp: "23.11.2026 · 10:40 (Владивосток)",
          summary: "Сняты 4 ракурса кузова, оптика и проверка электроники.",
          photos: [
            { src: "../assets/zeekr-side.webp", caption: "Профиль кузова" },
            { src: "../assets/zeekr-rear.webp", caption: "Задний диффузор" }
          ]
        }},
        { code: "loading_queue", phase: 3, title: "Очередь на погрузку", dept: "transit", sla: "7–10 дн", status: "done", date: "04.12.2026", parallelGroup: null },
        { code: "loading_transit", phase: 3, title: "Погрузка на автовоз и старт транзита", dept: "transit", sla: "В пути", status: "active", date: "06.12.2026", parallelGroup: null, note: "Автомобиль закреплён на платформе автовоза." },
        { code: "loading_photo", phase: 3, title: "Фотоотчёт погрузки на автовоз", dept: "media", sla: "3 дн", status: "done", date: "06.12.2026", parallelGroup: "p3_final", sealedByDefault: true, report: {
          id: "rep_zk_load",
          title: "Свежий репортаж погрузки на трал",
          location: "Погрузочный терминал · Суйфэньхэ",
          timestamp: "06.12.2026 · 17:15 (Владивосток)",
          summary: "Фиксация креплений колёс, защитных чехлов в салоне и номера тягача.",
          photos: [
            { src: "../assets/zeekr-front.webp", caption: "Перед погрузкой на платформу" },
            { src: "../assets/zeekr-side.webp", caption: "Контроль клиренса и зазоров" },
            { src: "../assets/zeekr-rear.webp", caption: "Пломба и задняя часть" }
          ]
        }},
        { code: "cmr", phase: 3, title: "Оформление накладной CMR", dept: "transit", sla: "1–2 дн", status: "active", date: "Формируется сегодня", parallelGroup: "p3_final" },
        { code: "exit", phase: 3, title: "Выезд через границу", dept: "transit", sla: "По графику", status: "locked", date: "Ожидается", parallelGroup: "p3_final" },
        { code: "unloading", phase: 3, title: "Выгрузка на терминале в РФ", dept: "logistics", sla: "По графику", status: "locked", date: "Ожидается", parallelGroup: "p3_final" },
        { code: "unloading_video", phase: 3, title: "Видео выгрузки", dept: "media", sla: "3 дн", status: "locked", date: "Ожидается", parallelGroup: "p3_final", futureArtifact: "Видео приёмки на российском терминале" },
        { code: "rf_customs", phase: 4, title: "Таможня РФ и оплата ТПО ({CUSTOMS})", dept: "customs_rf", sla: "4–6 дн", status: "locked", date: "Ожидается", parallelGroup: null },
        { code: "rf_epts", phase: 4, title: "Лаборатория СБКТС и выпуск ЭПТС", dept: "customs_rf", sla: "3–5 дн", status: "locked", date: "Ожидается", parallelGroup: null },
        { code: "rf_handover", phase: 4, title: "Выдача ключей ({DELIVERY})", dept: "customs_rf", sla: "1 дн", status: "locked", date: "Финиш", parallelGroup: null }
      ]
    },

    used: {
      id: "used",
      routeLabel: "С пробегом (Б/У)",
      crmCode: "used",
      dealNumber: "DCD-2026-4920",
      clientName: "Игорь Петров",
      carName: "Tank 300 Conqueror",
      trimName: "2.0T 4WD · Блокировки дифференциалов · 2023",
      year: 2023,
      mileage: "24 800 км · Проверен",
      powerSpec: "227 л.с. · Полный привод",
      batterySpec: "Бензин 2.0T · АКПП 8 ст.",
      exteriorColor: "Пламенный красный",
      exteriorHex: "#DC2626",
      carGlow: "rgba(210, 48, 48, 0.32)",
      interiorColor: "Чёрная кожа",
      interiorHex: "#202328",
      baseName: "Хэбэй → Суйфэньхэ",
      geoLabel: "ШИЦЗЯЧЖУАН, ХЭБЭЙ · 38.04°N 114.51°E · +4°C",
      paymentMethod: "ВТБ (5 кал. дней)",
      vin: "LGWEF6A51PH604218",
      vinAssigned: true,
      vinStageCode: "purchase_to_base",
      defaultCursor: 8, // final_media after presale_preparation ready to unwrap with paint thickness measurements!
      media: {
        front: "../assets/tank-front.webp",
        side: "../assets/tank-side.webp",
        rear: "../assets/tank-rear.webp",
        interior: "../assets/tank-interior.webp",
        extra: "../assets/tank-front.webp"
      },
      waypoints: [
        { code: "start", title: "Первичная база", city: "Шицзячжуан, Хэбэй", stageCode: "purchase_to_base", km: 0, mx: 718, my: 274, weather: "+4°C · Диагностика" },
        { code: "prep", title: "Предпродажка и ЛКП", city: "База Хэбэй", stageCode: "presale_preparation", km: 10, mx: 734, my: 268, weather: "+4°C · Детейлинг" },
        { code: "base", title: "База Суйфэньхэ", city: "Граница КНР", stageCode: "border_arrival", km: 1920, mx: 882, my: 196, weather: "−7°C · Граница" },
        { code: "border", title: "Погрузка и транзит", city: "Граница → РФ", stageCode: "loading_transit", km: 2040, mx: 924, my: 184, weather: "Транзит" },
        { code: "customs", title: "Таможня и СБКТС", city: "{CUSTOMS}", stageCode: "rf_customs", km: 5680, mx: 188, my: 108, weather: "Терминал РФ" },
        { code: "handover", title: "Выдача ключей", city: "{DELIVERY}", stageCode: "rf_handover", km: 5730, mx: 158, my: 112, weather: "Выдача" }
      ],
      finance: {
        cnyPrice: 162000,
        rateVtb: 12.611,
        rateDate: "18.11.2026",
        items: [
          { label: "Выкуп автомобиля с пробегом в КНР", sub: "162 000 CNY × 12,611 ₽ (курс ВТБ)", rub: 2042982 },
          { label: "Комиссия за международный перевод", sub: "ВТБ 2,0%", rub: 40860 },
          { label: "Диагностика, предпродажка и логистика в КНР", sub: "База Хэбэй → Суйфэньхэ, переоформление ПТС КНР", rub: 218000 },
          { label: "Доставка и транзит до терминала выдачи", sub: "Суйфэньхэ → {CUSTOMS}", rub: 235000, adjustsWithCity: true },
          { label: "Таможенные платежи на проходной 3-летний ДВС", sub: "Единая ставка 2.0 л (1998 см³)", rub: 584000 },
          { label: "Утилизационный сбор РФ", sub: "Льготная / коммерческая ставка по договору", rub: 300000 },
          { label: "Брокер, СВХ, СБКТС и ЭПТС", sub: "Комплекс оформления в РФ", rub: 95000 },
          { label: "Комиссия партнёра и подбор с выездной инспекцией", sub: "Включает эндоскопию и замеры толщиномером", rub: 110000 }
        ],
        tranches: [
          { id: "tr1", title: "Транш 1 · Задаток на осмотр и выкуп", date: "16.11.2026", amount: 250000, status: "paid", doc: "Квитанция № 4920-01" },
          { id: "tr2", title: "Транш 2 · Инвойс и подготовка в КНР", date: "19.11.2026", amount: 2051842, status: "paid", doc: "Платёж ВТБ № 85301" },
          { id: "tr3", title: "Транш 3 · Таможня РФ, СБКТС и доставка", date: "По прибытии в {CUSTOMS_ACC}", amount: 1324000, status: "upcoming", doc: "Ожидает перехода границы" }
        ]
      },
      clientTasks: [
        { id: "t_insp", title: "Лист осмотра Б/У и эндоскопия согласованы", meta: "Одобрено вами 17.11.2026", status: "done", bonus: 2500 },
        { id: "t_vin", title: "VIN и номер двигателя сверены", meta: "LGWEF6A51PH604218 подтверждён", status: "done", bonus: 2500 },
        { id: "t_passport", title: "Паспорт РФ, ИНН и СНИЛС для СБКТС", meta: "Загрузите в Telegram-бот партнёра до выезда", status: "waiting", bonus: 5000 }
      ],
      guides: [
        {
          id: "g_tk_1",
          title: "Как проверяют авто с пробегом в Китае до выезда",
          readTime: "3 мин",
          bonus: 1500,
          summary: "Сначала выкуп и первичная база Хэбэй, далее параллельно документы КНР, предпродажка и чистый фотоотчёт.",
          bullets: [
            "Проверяются толщина ЛКП по 12 точкам, компьютерная диагностика без ошибок и реальный пробег по базам страховых КНР.",
            "Дополнительно снимаются чистые фото и видео уже после мойки и детейлинг-подготовки."
          ]
        },
        {
          id: "g_tk_2",
          title: "Почему на проходной ДВС 2.0 л выгодная таможня",
          readTime: "2 мин",
          bonus: 1500,
          summary: "Автомобили 3–5 лет с объёмом 1998 см³ проходят по фиксированной ставке за см³.",
          bullets: [
            "Итоговая пошлина заранее известна и зафиксирована в вашей финансовой разбивке."
          ]
        },
        {
          id: "g_tk_3",
          title: "Рекомендуемое ТО сразу после выдачи в России",
          readTime: "2 мин",
          bonus: 1000,
          summary: "Хотя в Китае проведена предпродажка, после длинного автовоза полезно сделать контрольный осмотр.",
          bullets: [
            "Проверьте давление в шинах, уровень масла в редукторах и адаптацию 8-ступенчатой АКПП."
          ]
        },
        {
          id: "g_tk_4",
          title: "Постановка на учёт в ГИБДД с ЭПТС",
          readTime: "2 мин",
          bonus: 1000,
          summary: "Вы получаете договор купли-продажи, ТПО, СБКТС и выписку ЭПТС со статусом «Действующий».",
          bullets: [
            "Запись через Госуслуги открывается сразу после перехода права собственности в системе ЭПТС."
          ]
        }
      ],
      stages: [
        { code: "vehicle_assignment", phase: 1, title: "Подбор и резерв Б/У автомобиля", dept: "procurement", sla: "1 дн", status: "done", date: "16.11.2026", parallelGroup: null },
        { code: "invoice", phase: 1, title: "Инвойс на выкуп Б/У авто", dept: "international_settlements", sla: "2 дн", status: "done", date: "17.11.2026", parallelGroup: "p1_pay" },
        { code: "payment", phase: 1, title: "Подтверждение оплаты ВТБ", dept: "international_settlements", sla: "5 дн", status: "done", date: "19.11.2026", parallelGroup: "p1_pay" },
        { code: "booking_video", phase: 1, title: "Видео осмотра и бронирования", dept: "media", sla: "3 дн", status: "done", date: "17.11.2026", parallelGroup: "p1_media" },
        { code: "purchase_to_base", phase: 2, title: "Выкуп и доставка на первичную базу Хэбэй", dept: "procurement", sla: "7–10 дн", status: "done", date: "25.11.2026", parallelGroup: null, note: "Авто принят на базу, VIN LGWEF6A51PH604218 зафиксирован." },
        { code: "arrival_media", phase: 2, title: "Фото прибытия на первичную базу", dept: "media", sla: "3 дн", status: "done", date: "26.11.2026", parallelGroup: "p2_used" },
        { code: "vehicle_documents", phase: 2, title: "Оформление документов снятия с учёта КНР", dept: "procurement", sla: "5–8 дн", status: "done", date: "02.12.2026", parallelGroup: "p2_used" },
        { code: "presale_preparation", phase: 2, title: "Предпродажная подготовка и замер ЛКП", dept: "procurement", sla: "8–10 дн", status: "done", date: "04.12.2026", parallelGroup: "p2_used" },
        { code: "final_media", phase: 2, title: "Чистые фото, видео и карта толщиномера", dept: "media", sla: "3 дн", status: "done", date: "06.12.2026", parallelGroup: "p2_used", sealedByDefault: true, report: {
          id: "rep_tank_clean",
          title: "Итоговый отчёт Б/У после подготовки (Хэбэй)",
          location: "Первичная база · Хэбэй",
          timestamp: "06.12.2026 · 13:50 (Владивосток)",
          summary: "Заводской окрас по всем силовым элементам (102–118 мкм), локальная полировка скола на правом крыле.",
          paintReadings: [
            { id: "hood", part: "Капот", value: "108 мкм", status: "ok", note: "Заводской окрас без вторичных следов" },
            { id: "roof", part: "Крыша", value: "104 мкм", status: "ok", note: "Заводской окрас, люк проверен" },
            { id: "door_fl", part: "Дверь пер. лев.", value: "112 мкм", status: "ok", note: "Заводской окрас, болты не крутились" },
            { id: "door_fr", part: "Дверь пер. прав.", value: "114 мкм", status: "ok", note: "Заводской окрас" },
            { id: "fender_fr", part: "Крыло пер. прав.", value: "148 мкм", status: "warn", note: "Косметический подкрас скола в КНР (без шпаклёвки)" },
            { id: "trunk", part: "Крышка багажника", value: "110 мкм", status: "ok", note: "Заводской окрас, запасное колесо на штатном креплении" }
          ],
          photos: [
            { src: "../assets/tank-front.webp", caption: "После предпродажной мойки" },
            { src: "../assets/tank-side.webp", caption: "Боковой профиль и пороги" },
            { src: "../assets/tank-rear.webp", caption: "Запасное колесо и корма" },
            { src: "../assets/tank-interior.webp", caption: "Салон после химчистки" }
          ]
        }},
        { code: "loading_queue", phase: 2, title: "Бронь очереди на магистральную погрузку", dept: "transit", sla: "7–10 дн (идёт сейчас)", status: "active", date: "Слот согласуется", parallelGroup: "p2_used" },
        { code: "border_dispatch", phase: 2, title: "Отправка к приграничной базе Суйфэньхэ", dept: "logistics", sla: "1 дн", status: "locked", date: "После документов", parallelGroup: null },
        { code: "border_arrival", phase: 2, title: "Прибытие на приграничную базу", dept: "logistics", sla: "7 дн", status: "locked", date: "Ожидается", parallelGroup: "p2_b2" },
        { code: "export_certificate", phase: 2, title: "Экспортный сертификат КНР", dept: "logistics", sla: "3–5 дн", status: "locked", date: "Ожидается", parallelGroup: "p2_b2" },
        { code: "loading_transit", phase: 3, title: "Погрузка и транзит через границу", dept: "transit", sla: "По графику", status: "locked", date: "Ожидается", parallelGroup: null },
        { code: "loading_photo", phase: 3, title: "Фото погрузки", dept: "media", sla: "3 дн", status: "locked", date: "Ожидается", parallelGroup: "p3_final" },
        { code: "cmr", phase: 3, title: "Получение CMR", dept: "transit", sla: "1–2 дн", status: "locked", date: "Ожидается", parallelGroup: "p3_final" },
        { code: "exit", phase: 3, title: "Выезд из КНР", dept: "transit", sla: "По графику", status: "locked", date: "Ожидается", parallelGroup: "p3_final" },
        { code: "unloading", phase: 3, title: "Выгрузка на терминале", dept: "logistics", sla: "По графику", status: "locked", date: "Ожидается", parallelGroup: "p3_final" },
        { code: "unloading_video", phase: 3, title: "Видео выгрузки", dept: "media", sla: "3 дн", status: "locked", date: "Ожидается", parallelGroup: "p3_final" },
        { code: "rf_customs", phase: 4, title: "Таможня РФ ({CUSTOMS})", dept: "customs_rf", sla: "4–6 дн", status: "locked", date: "Ожидается", parallelGroup: null },
        { code: "rf_epts", phase: 4, title: "СБКТС и ЭПТС", dept: "customs_rf", sla: "3–5 дн", status: "locked", date: "Ожидается", parallelGroup: null },
        { code: "rf_handover", phase: 4, title: "Выдача ключей ({DELIVERY})", dept: "customs_rf", sla: "1 дн", status: "locked", date: "Финиш", parallelGroup: null }
      ]
    }
  }
};
