/* ==========================================================================
   Family Tree & Archival Atlas — Interactive Spatial Application (EN | РУС)
   Views: Tree (Fan Chart / Pedigree / Wildcards) · Artifacts · Timeline ·
          Places (Interactive Map) · Summary (Illustrated Book)
   ========================================================================== */
(() => {
  'use strict';

  const appEl = document.getElementById('genealogy-app');
  if (!appEl) return;

  const BASEURL = (appEl.dataset.baseurl || '').replace(/\/$/, '');
  const URL_EN = appEl.dataset.url || './data.json';
  const URL_RU = appEl.dataset.urlRu || './data.ru.json';
  const URL_ATLAS = appEl.dataset.atlas || './atlas.json';
  const URL_EVIDENCE = appEl.dataset.evidence || './evidence.json';

  const I18N = {
    en: {
      evOpen: 'How we reached this conclusion',
      evTitle: 'How we reached this conclusion',
      evStep: 'Step',
      evConclusion: 'Conclusion',
      evNames: 'Same name, different person',
      evEnlarge: 'Enlarge',
      evOriginal: 'Open the source',
      evClose: 'Close',
      evZoomIn: 'Zoom in',
      evZoomOut: 'Zoom out',
      evKinds: { document: 'Document', stone: 'Headstone', index: 'Index only', family: 'Family account' },
      evLevels: { document: 'Shown by documents', family: 'Known from the family', probable: 'Probable', lead: 'Unproven lead' },
      evLead: 'This card is a lead or background, not a proven relative. It is here so the research is not lost.',
      evEvent: 'This card is about an event or a place. It does not by itself prove kinship.',
      brand: 'Family Tree',
      treesLabel: 'Family Trees',
      treeVeng: 'Vengrovski · Kondratovich · Kuznetsov',
      treeVengSub: '7 generations · Belarus & Lithuania',
      treeBuk: 'Bukantas · Jankauskaitė · Malinowski',
      treeBukSub: '5 generations · Šiauliai → Boston & Brooklyn',
      treeWc: 'Wildcards & Archival Mysteries',
      treeWcSub: '7 disconnected investigative clusters',
      backBlog: '← Back to Blog',
      search: 'Search',
      searchPlaceholder: 'Search people, villages, years, documents…',
      loading: 'Loading archival family atlas…',
      navTree: 'Tree',
      navArtifacts: 'Artifacts',
      navTimeline: 'Timeline',
      navPlaces: 'Places',
      navSummary: 'Summary',
      gallery: 'Gallery',
      index: 'Index',
      stories: 'Stories',
      allEvents: 'All events',
      directLineage: 'Direct Lineage',
      withSiblings: 'With Siblings',
      fanChart: 'Fan chart',
      pedigreeChart: 'Pedigree chart',
      wildcardsOpt: 'Wildcards & mysteries',
      generations: (n) => `${n} generations`,
      allYears: 'All years',
      pre1900: 'Before 1900',
      y1900_1950: '1900 – 1950',
      post1950: '1950 – Present',
      printPdf: 'Print / PDF',
      showInTree: 'Show in tree',
      map: 'Map',
      tabStory: 'Story',
      tabFamily: 'Family',
      tabSources: 'Sources',
      tabNotes: 'Notes',
      artifactsTitle: 'Artifacts',
      keyFacts: 'Key facts',
      childLabel: 'child',
      connectedPeople: 'Connected people & leads',
      primarySources: 'Primary sources & archive links',
      noSources: 'No external links attached to this record yet.',
      noNotes: 'All documented archival details appear under Story and Family.',
      parsedText: 'Parsed text & translation',
      sourceLabel: 'Source',
      linkedPeople: 'Linked people',
      calloutsLabel: 'Annotated details (click to zoom)',
      peopleEvents: 'People & events',
      placeFilter: 'Filter by name, year or event…',
      placeCount: (p, a) => `${p} people · ${a} artifacts`,
      bookTitle: 'The Vengrovski & Kuznetsov Families',
      bookSub: 'Seven generations across Belarus, Lithuania, and the Atlantic (1528–2026)',
      wcHeading: 'Wildcards & Archival Mysteries',
      wcSub: 'Disconnected clusters, parallel borderland records, and active investigative leads.',
      allTopics: 'All topics',
      tiers: { confirmed: 'Confirmed', probable: 'Probable', candidate: 'Candidate', wildcard: 'Wildcard', context: 'Context' },
      branches: { paternal: 'Paternal', maternal: 'Maternal', bukantas: 'Bukantas', wildcard: 'Mystery' },
      relToRoot: (gen, branch) => {
        if (gen === 0) return 'Root · Present';
        if (gen === 1) return branch === 'maternal' ? 'Mother' : 'Father';
        if (gen === 2) return branch === 'maternal' ? 'Maternal grandparent' : 'Paternal grandparent';
        if (gen === 3) return 'Great-grandparent';
        if (gen === 4) return '2nd great-grandparent';
        if (gen === 5) return '3rd great-grandparent';
        return `${gen - 2}th great-grandparent`;
      },
      srKinds: { person: 'Person', artifact: 'Artifact', place: 'Place', story: 'Story' },
      noResults: 'No matching records found.',
      corridorCaption: 'The 25-km Polish–Lithuanian–Belarusian borderland corridor uniting Mindyany, Smilgi, Kołoboryszki, Šumskas, and Ostrovets.',
      oldBelieverCaption: 'Eastern Lithuania’s Pomorian Old Believer belt: Nečėnai (Konstantinov & Babakhin) and Aukštakalniai (Kuznetsov & Ragozin), 30 km apart.'
    },
    ru: {
      evOpen: 'Как мы пришли к этому выводу',
      evTitle: 'Как мы пришли к этому выводу',
      evStep: 'Шаг',
      evConclusion: 'Вывод',
      evNames: 'Тёзки, но не наши',
      evEnlarge: 'Увеличить',
      evOriginal: 'Открыть источник',
      evClose: 'Закрыть',
      evZoomIn: 'Крупнее',
      evZoomOut: 'Мельче',
      evKinds: { document: 'Документ', stone: 'Памятник', index: 'Только указатель', family: 'Рассказ семьи' },
      evLevels: { document: 'Подтверждено документами', family: 'Известно от семьи', probable: 'Вероятно', lead: 'Не доказано' },
      evLead: 'Эта карточка – зацепка или фон, а не доказанный родственник. Она здесь, чтобы поиск не потерялся.',
      evEvent: 'Эта карточка о событии или месте. Сама по себе она не доказывает родство.',
      brand: 'Родословная',
      treesLabel: 'Семейные древа',
      treeVeng: 'Венгровские · Кондратовичи · Кузнецовы',
      treeVengSub: '7 поколений · Беларусь и Литва',
      treeBuk: 'Букантас · Янкаускайте · Малиновские',
      treeBukSub: '5 поколений · Шяуляй → Бостон и Бруклин',
      treeWc: 'Загадки и архивные зацепки',
      treeWcSub: '7 независимых исследовательских узлов',
      backBlog: '← Назад в блог',
      search: 'Поиск',
      searchPlaceholder: 'Поиск по именам, деревням, годам, документам…',
      loading: 'Загрузка семейного архивного атласа…',
      navTree: 'Древо',
      navArtifacts: 'Артефакты',
      navTimeline: 'Хронология',
      navPlaces: 'Места',
      navSummary: 'История',
      gallery: 'Галерея',
      index: 'Каталог',
      stories: 'Истории',
      allEvents: 'Все события',
      directLineage: 'Прямая линия',
      withSiblings: 'С братьями и сёстрами',
      fanChart: 'Веерное древо',
      pedigreeChart: 'Схема поколений',
      wildcardsOpt: 'Загадки и зацепки',
      generations: (n) => `${n} поколений`,
      allYears: 'Все годы',
      pre1900: 'До 1900 года',
      y1900_1950: '1900 – 1950',
      post1950: '1950 – наши дни',
      printPdf: 'Печать / PDF',
      showInTree: 'Показать в древе',
      map: 'Карта',
      tabStory: 'История',
      tabFamily: 'Семья',
      tabSources: 'Источники',
      tabNotes: 'Заметки',
      artifactsTitle: 'Артефакты',
      keyFacts: 'Ключевые факты',
      childLabel: 'ребёнок',
      connectedPeople: 'Связанные лица и зацепки',
      primarySources: 'Первоисточники и ссылки',
      noSources: 'Внешние ссылки для этой записи пока не добавлены.',
      noNotes: 'Все подтверждённые архивные сведения приведены во вкладках «История» и «Семья».',
      parsedText: 'Расшифровка и перевод',
      sourceLabel: 'Источник',
      linkedPeople: 'Упомянутые лица',
      calloutsLabel: 'Аннотации (нажмите для приближения)',
      peopleEvents: 'Люди и события',
      placeFilter: 'Фильтр по имени, году или событию…',
      placeCount: (p, a) => `${p} персон · ${a} артефактов`,
      bookTitle: 'История родов Венгровских и Кузнецовых',
      bookSub: 'Семь поколений между Беларусью, Литвой и Америкой (1528–2026)',
      wcHeading: 'Загадки и архивные зацепки',
      wcSub: 'Непривязанные ветви, параллельные пограничные записи и активные направления поиска.',
      allTopics: 'Все темы',
      tiers: { confirmed: 'Подтверждено', probable: 'Вероятно', candidate: 'Кандидат', wildcard: 'Зацепка', context: 'Контекст' },
      branches: { paternal: 'Отцовская', maternal: 'Материнская', bukantas: 'Букантас', wildcard: 'Загадка' },
      relToRoot: (gen, branch) => {
        if (gen === 0) return 'Корень древа';
        if (gen === 1) return branch === 'maternal' ? 'Мать' : 'Отец';
        if (gen === 2) return branch === 'maternal' ? 'Дед / бабушка (по матери)' : 'Дед / бабушка (по отцу)';
        if (gen === 3) return 'Прадед / прабабушка';
        if (gen === 4) return 'Прапрадед / прапрабабушка';
        return `${gen}-е поколение`;
      },
      srKinds: { person: 'Персона', artifact: 'Артефакт', place: 'Место', story: 'История' },
      noResults: 'Ничего не найдено.',
      corridorCaption: '25-километровый пограничный коридор между Беларусью и Литвой: Миндяны, Смилги, Колоборышки, Шумскас и Островец.',
      oldBelieverCaption: 'Восточнолитовский пояс старообрядцев-поморцев: Неченай (Константиновы и Бабахины) и Аукштакальняй (Кузнецовы и Рагозины).'
    }
  };

  function detectLang() {
    try {
      const p = new URLSearchParams(window.location.search).get('lang');
      if (p === 'ru' || p === 'en') return p;
      const saved = localStorage.getItem('ft_lang');
      if (saved === 'ru' || saved === 'en') return saved;
    } catch {}
    return 'en';
  }

  const state = {
    lang: detectLang(),
    view: 'tree',         // tree | artifacts | timeline | places | summary
    activeTree: 'core-vengrovski', // core-vengrovski | core-bukantas
    treeLayout: 'fan',    // fan | pedigree | wildcards
    pedScope: 'direct',   // direct | all
    maxGens: 7,
    artMode: 'gallery',   // gallery | index
    tlMode: 'stories',    // stories | all
    mapEra: 'all',        // all | pre1900 | 1900-1950 | post1950
    wcFilter: 'all',
    selectedNodeId: null,
    dossierTab: 'story',
    selectedPlaceId: null,
    viewerIndex: -1,
    viewerZoom: 1,
    viewerPanX: 0,
    viewerPanY: 0,
    fanZoom: 1,
    fanTx: 0,
    fanTy: 0,
    dataByLang: {},
    atlas: null,
    evidence: null,
    evZoom: 1,
    evReturn: null,
    nodeMap: new Map(),
    edges: [],
    adj: new Map(),
    compMap: new Map(),
    leafletMap: null,
    leafletMarkers: new Map()
  };

  const els = {
    loading: document.getElementById('ft-loading'),
    loadingText: document.getElementById('ft-loading-text'),
    brandLabel: document.getElementById('ft-brand-label'),
    familyBtn: document.getElementById('ft-family-btn'),
    familyMenu: document.getElementById('ft-family-menu'),
    submodePill: document.getElementById('ft-submode-pill'),
    submodeA: document.getElementById('ft-submode-a'),
    submodeB: document.getElementById('ft-submode-b'),
    btnLangEn: document.getElementById('btn-lang-en'),
    btnLangRu: document.getElementById('btn-lang-ru'),
    searchTrigger: document.getElementById('ft-search-trigger'),
    searchModal: document.getElementById('ft-search-modal'),
    searchBackdrop: document.getElementById('ft-search-backdrop'),
    searchInput: document.getElementById('ft-search-input'),
    searchResults: document.getElementById('ft-search-results'),
    searchClose: document.getElementById('ft-search-close'),
    views: {
      tree: document.getElementById('view-tree'),
      artifacts: document.getElementById('view-artifacts'),
      timeline: document.getElementById('view-timeline'),
      places: document.getElementById('view-places'),
      summary: document.getElementById('view-summary')
    },
    navBtns: Array.from(document.querySelectorAll('.ft-nav-btn')),
    ctrlTree: document.getElementById('ft-ctrl-tree'),
    ctrlPlaces: document.getElementById('ft-ctrl-places'),
    ctrlSummary: document.getElementById('ft-ctrl-summary'),
    fanStage: document.getElementById('ft-fan-stage'),
    fanSvg: document.getElementById('ft-fan-svg'),
    fanTooltip: document.getElementById('ft-fan-tooltip'),
    pedStage: document.getElementById('ft-pedigree-stage'),
    pedScroll: document.getElementById('ft-pedigree-scroll'),
    pedCanvas: document.getElementById('ft-pedigree-canvas'),
    pedBands: document.getElementById('ft-pedigree-bands'),
    pedEdges: document.getElementById('ft-pedigree-edges'),
    pedNodes: document.getElementById('ft-pedigree-nodes'),
    wcStage: document.getElementById('ft-wildcards-stage'),
    wcHeader: document.getElementById('ft-wc-header'),
    wcPills: document.getElementById('ft-wc-pills'),
    wcSections: document.getElementById('ft-wc-sections'),
    artGallery: document.getElementById('ft-artifacts-gallery'),
    artIndex: document.getElementById('ft-artifacts-index'),
    tlStream: document.getElementById('ft-timeline-stream'),
    mapCanvas: document.getElementById('ft-map-canvas'),
    placeSheet: document.getElementById('ft-place-sheet'),
    placeClose: document.getElementById('ft-place-close'),
    placeNearby: document.getElementById('ft-place-nearby'),
    placeTitle: document.getElementById('ft-place-title'),
    placeMeta: document.getElementById('ft-place-meta'),
    placeThumbs: document.getElementById('ft-place-thumbs'),
    placeFilter: document.getElementById('ft-place-filter'),
    placeList: document.getElementById('ft-place-list'),
    chapterTicks: document.getElementById('ft-chapter-ticks'),
    book: document.getElementById('ft-book'),
    dossierBackdrop: document.getElementById('ft-dossier-backdrop'),
    dossier: document.getElementById('ft-dossier'),
    dossierClose: document.getElementById('dossier-close'),
    dossierTier: document.getElementById('dossier-tier'),
    dossierBranch: document.getElementById('dossier-branch'),
    dossierAvatarBtn: document.getElementById('dossier-avatar-btn'),
    dossierAvatarImg: document.getElementById('dossier-avatar-img'),
    dossierAvatarInitials: document.getElementById('dossier-avatar-initials'),
    dossierName: document.getElementById('dossier-name'),
    dossierRelation: document.getElementById('dossier-relation'),
    dossierAlt: document.getElementById('dossier-altnames'),
    dossierShowTree: document.getElementById('dossier-show-tree'),
    dossierShowMap: document.getElementById('dossier-show-map'),
    dossierTabs: Array.from(document.querySelectorAll('.ft-dtab')),
    dossierBody: document.getElementById('dossier-body'),
    dossierEvidence: document.getElementById('dossier-evidence'),
    ev: document.getElementById('ft-evidence'),
    evTitle: document.getElementById('ft-evidence-title'),
    evName: document.getElementById('ft-evidence-name'),
    evBody: document.getElementById('ft-evidence-body'),
    evClose: document.getElementById('ft-evidence-close'),
    evBig: document.getElementById('ft-evbig'),
    evBigScroll: document.getElementById('ft-evbig-scroll'),
    evBigIn: document.getElementById('ft-evbig-in'),
    evBigOut: document.getElementById('ft-evbig-out'),
    evBigClose: document.getElementById('ft-evbig-close'),
    viewer: document.getElementById('ft-viewer'),
    viewerCounter: document.getElementById('ft-viewer-counter'),
    viewerOpenRaw: document.getElementById('ft-viewer-open-raw'),
    viewerClose: document.getElementById('ft-viewer-close'),
    viewerPrev: document.getElementById('ft-viewer-prev'),
    viewerNext: document.getElementById('ft-viewer-next'),
    viewerCanvas: document.getElementById('ft-viewer-canvas'),
    viewerImgWrap: document.getElementById('ft-viewer-img-wrap'),
    viewerImg: document.getElementById('ft-viewer-img'),
    viewerPins: document.getElementById('ft-viewer-pins'),
    viewerBottomTitle: document.getElementById('ft-viewer-bottom-title'),
    viewerBottomSub: document.getElementById('ft-viewer-bottom-sub'),
    viewerInspector: document.getElementById('ft-viewer-inspector'),
    vzoomOut: document.getElementById('ft-vzoom-out'),
    vzoomReset: document.getElementById('ft-vzoom-reset'),
    vzoomIn: document.getElementById('ft-vzoom-in'),
    genBtn: document.getElementById('ft-gen-btn'),
    genLabel: document.getElementById('ft-gen-label'),
    genMenu: document.getElementById('ft-gen-menu'),
    layoutBtn: document.getElementById('ft-layout-btn'),
    layoutLabel: document.getElementById('ft-layout-label'),
    layoutMenu: document.getElementById('ft-layout-menu'),
    zoomOut: document.getElementById('btn-zoom-out'),
    zoomReadout: document.getElementById('btn-zoom-readout'),
    zoomIn: document.getElementById('btn-zoom-in'),
    recenter: document.getElementById('btn-recenter'),
    eraBtn: document.getElementById('ft-era-btn'),
    eraLabel: document.getElementById('ft-era-label'),
    eraMenu: document.getElementById('ft-era-menu'),
    mapOut: document.getElementById('btn-map-out'),
    mapFit: document.getElementById('btn-map-fit'),
    mapIn: document.getElementById('btn-map-in'),
    printBook: document.getElementById('btn-print-book')
  };

  function tr() { return I18N[state.lang] || I18N.en; }
  function esc(s) {
    return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function mediaUrl(p) {
    if (!p) return '';
    if (/^https?:\/\//i.test(p)) return p;
    return BASEURL + (p.startsWith('/') ? p : '/' + p);
  }
  function initials(name) {
    const parts = String(name || '?').replace(/[()]/g, '').trim().split(/\s+/).filter(Boolean);
    return parts.slice(0, 2).map(w => w[0].toUpperCase()).join('') || '?';
  }
  function pickLang(obj, key) {
    return obj[`${key}_${state.lang}`] || obj[`${key}_en`] || obj[key] || '';
  }

  /* ---------- Data Ingestion ---------- */
  function ingestLangData(raw) {
    state.nodeMap.clear();
    state.compMap.clear();
    state.adj.clear();
    state.edges = [];
    for (const c of raw.components || []) state.compMap.set(c.id, c);
    for (const n of raw.nodes || []) {
      state.nodeMap.set(n.id, n);
      state.adj.set(n.id, []);
    }
    for (const e of raw.edges || []) {
      if (!state.nodeMap.has(e.source) || !state.nodeMap.has(e.target)) continue;
      state.edges.push(e);
      state.adj.get(e.source).push({ peerId: e.target, edge: e, dir: 'out' });
      state.adj.get(e.target).push({ peerId: e.source, edge: e, dir: 'in' });
    }
  }

  function getParentsOf(nodeId, compId) {
    const out = [];
    for (const item of state.adj.get(nodeId) || []) {
      if (item.dir === 'in' && (item.edge.kind === 'parent' || item.edge.kind === 'candidate')) {
        const p = state.nodeMap.get(item.peerId);
        if (p && (!compId || p.component === compId) && p.tier !== 'context') out.push(p);
      }
    }
    // Order: paternal/father first, then mother
    out.sort((a, b) => {
      const la = (state.adj.get(nodeId).find(x => x.peerId === a.id)?.edge.label || '').toLowerCase();
      const lb = (state.adj.get(nodeId).find(x => x.peerId === b.id)?.edge.label || '').toLowerCase();
      const sa = /father|отец|paternal/.test(la) || a.branch === 'paternal' ? 0 : 1;
      const sb = /father|отец|paternal/.test(lb) || b.branch === 'paternal' ? 0 : 1;
      return sa - sb;
    });
    return out;
  }

  /* ---------- Apply Bilingual UI Strings ---------- */
  function syncChromeLabels() {
    const t = tr();
    document.documentElement.lang = state.lang;
    els.brandLabel.textContent = t.brand;
    document.getElementById('ft-menu-trees-label').textContent = t.treesLabel;
    document.getElementById('ft-menu-vengrovski').textContent = t.treeVeng;
    document.getElementById('ft-menu-vengrovski-sub').textContent = t.treeVengSub;
    document.getElementById('ft-menu-bukantas').textContent = t.treeBuk;
    document.getElementById('ft-menu-bukantas-sub').textContent = t.treeBukSub;
    document.getElementById('ft-menu-wildcards').textContent = t.treeWc;
    document.getElementById('ft-menu-wildcards-sub').textContent = t.treeWcSub;
    document.getElementById('ft-menu-blog').textContent = t.backBlog;
    document.getElementById('ft-search-label').textContent = t.search;
    els.searchInput.placeholder = t.searchPlaceholder;
    document.getElementById('nav-tree').textContent = t.navTree;
    document.getElementById('nav-artifacts').textContent = t.navArtifacts;
    document.getElementById('nav-timeline').textContent = t.navTimeline;
    document.getElementById('nav-places').textContent = t.navPlaces;
    document.getElementById('nav-summary').textContent = t.navSummary;
    document.getElementById('btn-scope-direct').textContent = t.directLineage;
    document.getElementById('btn-scope-all').textContent = t.withSiblings;
    document.getElementById('ft-opt-fan').textContent = t.fanChart;
    document.getElementById('ft-opt-pedigree').textContent = t.pedigreeChart;
    document.getElementById('ft-opt-wildcards').textContent = t.wildcardsOpt;
    document.getElementById('ft-download-label').textContent = t.printPdf;
    document.getElementById('dossier-show-tree-lbl').textContent = t.showInTree;
    document.getElementById('dossier-show-map-lbl').textContent = t.map;
    document.getElementById('dossier-evidence-lbl').textContent = t.evOpen;
    document.getElementById('dtab-story').textContent = t.tabStory;
    document.getElementById('dtab-family').textContent = t.tabFamily;
    document.getElementById('dtab-sources').textContent = t.tabSources;
    document.getElementById('dtab-notes').textContent = t.tabNotes;
    document.getElementById('ft-place-list-h3').textContent = t.peopleEvents;
    els.placeFilter.placeholder = t.placeFilter;

    els.genLabel.textContent = t.generations(state.maxGens);
    for (const btn of els.genMenu.querySelectorAll('[data-gen]')) {
      btn.textContent = t.generations(Number(btn.dataset.gen));
      btn.classList.toggle('is-selected', Number(btn.dataset.gen) === state.maxGens);
    }
    els.layoutLabel.textContent = state.treeLayout === 'fan' ? t.fanChart : (state.treeLayout === 'pedigree' ? t.pedigreeChart : t.wildcardsOpt);
    const eraLabels = { all: t.allYears, pre1900: t.pre1900, '1900-1950': t.y1900_1950, post1950: t.post1950 };
    els.eraLabel.textContent = eraLabels[state.mapEra] || t.allYears;
    for (const btn of els.eraMenu.querySelectorAll('[data-era]')) {
      btn.textContent = eraLabels[btn.dataset.era];
      btn.classList.toggle('is-selected', btn.dataset.era === state.mapEra);
    }

    els.btnLangEn.classList.toggle('is-active', state.lang === 'en');
    els.btnLangRu.classList.toggle('is-active', state.lang === 'ru');
    els.btnLangEn.setAttribute('aria-pressed', String(state.lang === 'en'));
    els.btnLangRu.setAttribute('aria-pressed', String(state.lang === 'ru'));

    updateTopSubmode();
  }

  function updateTopSubmode() {
    const t = tr();
    if (state.view === 'artifacts') {
      els.submodePill.hidden = false;
      els.submodeA.textContent = t.gallery;
      els.submodeB.textContent = t.index;
      els.submodeA.classList.toggle('is-active', state.artMode === 'gallery');
      els.submodeB.classList.toggle('is-active', state.artMode === 'index');
    } else if (state.view === 'timeline') {
      els.submodePill.hidden = false;
      els.submodeA.textContent = t.stories;
      els.submodeB.textContent = t.allEvents;
      els.submodeA.classList.toggle('is-active', state.tlMode === 'stories');
      els.submodeB.classList.toggle('is-active', state.tlMode === 'all');
    } else {
      els.submodePill.hidden = true;
    }
  }

  /* ========================================================================
     1. TREE VIEW — SEMI-CIRCULAR FAN CHART (226° Archival Radial Layout)
     ======================================================================== */
  function buildFanSlots(rootId, compId, maxGens) {
    // Each slot: { gen, a0, a1, node, quadrant }
    const slots = [];
    const TOTAL_SPAN = 224; // degrees (-112° left to +112° right, centered straight up!)
    const START_ANGLE = -TOTAL_SPAN / 2;

    function visit(nodeId, gen, a0, a1, quadrant) {
      const node = state.nodeMap.get(nodeId);
      if (!node || gen >= maxGens) return;
      if (gen > 0) slots.push({ gen, a0, a1, node, quadrant });
      const parents = getParentsOf(nodeId, compId);
      if (!parents.length || gen + 1 >= maxGens) return;

      if (parents.length === 1) {
        const p = parents[0];
        // If single parent is a combined couple node (e.g. Gen 6 'Michał & Rozalia') or sole known parent, give full sub-span cleanly
        const q = gen === 0 ? 0 : (gen === 1 ? quadrant * 2 : quadrant);
        visit(p.id, gen + 1, a0, a1, q);
      } else {
        const mid = (a0 + a1) / 2;
        const qLeft = gen === 0 ? 0 : (gen === 1 ? quadrant * 2 : quadrant);
        const qRight = gen === 0 ? 1 : (gen === 1 ? quadrant * 2 + 1 : quadrant);
        visit(parents[0].id, gen + 1, a0, mid, qLeft);
        visit(parents[1].id, gen + 1, mid, a1, qRight);
      }
    }

    visit(rootId, 0, START_ANGLE, START_ANGLE + TOTAL_SPAN, 0);
    return { slots, startAngle: START_ANGLE, totalSpan: TOTAL_SPAN };
  }

  function wedgeColor(quadrant, gen, isBukantas) {
    // Soft museum pastel palettes inspired by Tyler's demo (sage / sand / slate / terracotta)
    const palettes = isBukantas
      ? [
          ['#c9d6c5', '#d9e3d5', '#e5ece2', '#eef3ec', '#f3f6f1', '#f7f9f5'],
          ['#dfd0c7', '#e9ded7', '#f0e8e3', '#f5efeb', '#f8f4f1', '#faf7f5']
        ]
      : [
          ['#c3d5be', '#d3e1cf', '#e0eadc', '#eaf1e7', '#f1f5ef', '#f6f8f4'], // Q0: Kondratovich/Vengrovski (sage)
          ['#dad6c2', '#e4e1d1', '#eceadd', '#f2f0e6', '#f6f5ee', '#f9f8f3'], // Q1: Mikulewicz/Chałkowski (olive sand)
          ['#c3d2df', '#d3dfe9', '#e0e9f1', '#eaf0f6', '#f1f5f9', '#f6f9fb'], // Q2: Kuznetsov (slate blue)
          ['#dfcac2', '#e8d8d2', '#efe3de', '#f4ece8', '#f8f2ef', '#faf6f4']  // Q3: Konstantinov/Babakhin (dusty terracotta)
        ];
    const p = palettes[quadrant % palettes.length];
    return p[Math.min(p.length - 1, Math.max(0, gen - 1))];
  }

  function polarToXY(cx, cy, r, degFromTop) {
    const rad = ((degFromTop - 90) * Math.PI) / 180;
    return [cx + r * Math.cos(rad), cy + r * Math.sin(rad)];
  }

  function annularSectorPath(cx, cy, rIn, rOut, a0, a1) {
    const [x1, y1] = polarToXY(cx, cy, rOut, a0);
    const [x2, y2] = polarToXY(cx, cy, rOut, a1);
    const [x3, y3] = polarToXY(cx, cy, rIn, a1);
    const [x4, y4] = polarToXY(cx, cy, rIn, a0);
    const large = a1 - a0 > 180 ? 1 : 0;
    return `M ${x1.toFixed(2)} ${y1.toFixed(2)} A ${rOut} ${rOut} 0 ${large} 1 ${x2.toFixed(2)} ${y2.toFixed(2)} L ${x3.toFixed(2)} ${y3.toFixed(2)} A ${rIn} ${rIn} 0 ${large} 0 ${x4.toFixed(2)} ${y4.toFixed(2)} Z`;
  }

  function compactYears(dates) {
    if (!dates) return '';
    const yrs = String(dates).match(/\b(1[5-9]\d\d|20[0-2]\d)\b/g);
    if (!yrs) return '';
    if (yrs.length >= 2 && yrs[0] !== yrs[1]) return `${yrs[0]}–${yrs[1]}`;
    return yrs[0];
  }

  function wrapTwoLines(text, maxPerLine) {
    const clean = String(text || '').replace(/\s*\([^)]*\)/g, '').trim();
    if (clean.length <= maxPerLine) return [clean];
    const words = clean.split(/\s+/);
    let l1 = '', l2 = '', onSecond = false;
    for (const w of words) {
      if (!onSecond && (!l1 || (l1 + ' ' + w).length <= maxPerLine)) {
        l1 = l1 ? l1 + ' ' + w : w;
      } else {
        onSecond = true;
        l2 = l2 ? l2 + ' ' + w : w;
      }
    }
    if (!l2) return [clean.slice(0, maxPerLine - 1) + '…'];
    if (l1.length > maxPerLine) l1 = l1.slice(0, maxPerLine - 1) + '…';
    if (l2.length > maxPerLine) l2 = l2.slice(0, maxPerLine - 1) + '…';
    return [l1, l2];
  }

  function renderFanChart() {
    const rootId = state.activeTree === 'core-bukantas' ? 'jessica-bukantas' : 'george-vengrovski';
    const rootNode = state.nodeMap.get(rootId);
    if (!rootNode) return;

    const svg = els.fanSvg;
    const W = Math.max(820, els.fanStage.clientWidth || 1280);
    const H = Math.max(580, els.fanStage.clientHeight || 780);
    svg.setAttribute('viewBox', `0 0 ${W} ${H}`);

    const cx = W / 2;
    const cy = H * 0.74;
    const maxR = Math.min(W * 0.46, H * 0.65);
    const innerR = Math.max(54, maxR * 0.155);

    // Radii per generation ring (generous readable rings!)
    const gensCount = state.maxGens - 1;
    const ringThick = (maxR - innerR) / Math.max(3, gensCount);
    const { slots, startAngle, totalSpan } = buildFanSlots(rootId, state.activeTree, state.maxGens);
    const isBukantas = state.activeTree === 'core-bukantas';

    let defs = `<defs><clipPath id="ft-root-clip"><circle cx="${cx}" cy="${cy - 8}" r="28"/></clipPath>`;
    const slotPaths = slots.map((s, idx) => {
      const rIn = innerR + (s.gen - 1) * ringThick;
      const rOut = rIn + ringThick - 2;
      const pad = Math.min(0.45, (s.a1 - s.a0) * 0.02);
      const d = annularSectorPath(cx, cy, rIn, rOut, s.a0 + pad, s.a1 - pad);
      defs += `<clipPath id="ft-wc-${idx}"><path d="${d}"/></clipPath>`;
      return { s, idx, rIn, rOut, d };
    });
    defs += `</defs>`;

    let html = defs;
    html += `<g id="ft-fan-viewport" transform="translate(${state.fanTx} ${state.fanTy}) scale(${state.fanZoom})">`;

    // Subtle concentric backdrop arcs
    for (let g = 1; g < state.maxGens; g++) {
      const rIn = innerR + (g - 1) * ringThick;
      const rOut = rIn + ringThick - 2;
      const divisions = Math.min(32, Math.pow(2, g));
      const step = totalSpan / divisions;
      for (let i = 0; i < divisions; i++) {
        const a0 = startAngle + i * step + 0.18;
        const a1 = startAngle + (i + 1) * step - 0.18;
        html += `<path class="ft-fan-wedge-empty" d="${annularSectorPath(cx, cy, rIn, rOut, a0, a1)}"/>`;
      }
    }

    // Populated ancestor wedges with strict wedge-clipped, zero-collision typography
    for (const { s, idx, rIn, rOut, d } of slotPaths) {
      const fill = wedgeColor(s.quadrant, s.gen, isBukantas);
      const activeCls = state.selectedNodeId === s.node.id ? ' is-active' : '';
      html += `<path class="ft-fan-wedge${activeCls}" data-node-id="${esc(s.node.id)}" d="${d}" fill="${fill}"/>`;

      const midA = (s.a0 + s.a1) / 2;
      const midR = (rIn + rOut) / 2;
      const spanDeg = s.a1 - s.a0;
      const arcLen = (spanDeg * Math.PI / 180) * midR;
      const shortDates = compactYears(s.node.dates);
      const [lx, ly] = polarToXY(cx, cy, midR, midA);

      html += `<g clip-path="url(#ft-wc-${idx})" pointer-events="none">`;
      if (s.gen <= 4 && arcLen >= 74) {
        // Tangential (curved horizontal) 1- or 2-line wrapped label that strictly fits arcLen!
        const fSize = s.gen === 1 ? 13.5 : (s.gen === 2 ? 12 : (s.gen === 3 ? 10.5 : 10));
        const maxPerLine = Math.max(9, Math.floor((arcLen - 18) / (fSize * 0.56)));
        const lines = wrapTwoLines(s.node.name, maxPerLine);
        html += `<g transform="translate(${lx.toFixed(1)} ${ly.toFixed(1)}) rotate(${midA.toFixed(1)})">`;
        if (lines.length === 1) {
          html += `<text class="ft-fan-label" text-anchor="middle" dy="${shortDates ? '-2' : '4'}" font-size="${fSize}">${esc(lines[0])}</text>`;
          if (shortDates) html += `<text class="ft-fan-sublabel" text-anchor="middle" dy="11" font-size="9">${esc(shortDates)}</text>`;
        } else {
          html += `<text class="ft-fan-label" text-anchor="middle" dy="${shortDates ? '-7' : '-2'}" font-size="${fSize}">${esc(lines[0])}</text>`;
          html += `<text class="ft-fan-label" text-anchor="middle" dy="${shortDates ? '5' : '10'}" font-size="${fSize}">${esc(lines[1])}</text>`;
          if (shortDates && ringThick > 56) html += `<text class="ft-fan-sublabel" text-anchor="middle" dy="17" font-size="8.5">${esc(shortDates)}</text>`;
        }
        html += `</g>`;
      } else if (spanDeg >= 5) {
        // Radial (spoke-aligned) 1- or 2-line label (always upright on both sides!)
        const isLeft = midA < 0;
        const rot = isLeft ? midA + 90 : midA - 90;
        const fSize = spanDeg < 9 ? 8.8 : 9.8;
        const maxPerLine = Math.max(10, Math.floor((ringThick - 12) / (fSize * 0.54)));
        const lines = wrapTwoLines(s.node.name, maxPerLine);
        html += `<g transform="translate(${lx.toFixed(1)} ${ly.toFixed(1)}) rotate(${rot.toFixed(1)})">`;
        if (lines.length === 1) {
          html += `<text class="ft-fan-label" text-anchor="middle" dy="${shortDates && arcLen > 30 ? '-2' : '3.5'}" font-size="${fSize}">${esc(lines[0])}</text>`;
          if (shortDates && arcLen > 30) html += `<text class="ft-fan-sublabel" text-anchor="middle" dy="9.5" font-size="8">${esc(shortDates)}</text>`;
        } else {
          html += `<text class="ft-fan-label" text-anchor="middle" dy="-2" font-size="${fSize}">${esc(lines[0])}</text>`;
          html += `<text class="ft-fan-label" text-anchor="middle" dy="9" font-size="${fSize}">${esc(lines[1])}</text>`;
        }
        html += `</g>`;
      }
      html += `</g>`;
    }

    // Center Root Medallion
    html += `<g data-node-id="${esc(rootNode.id)}" style="cursor:pointer">`;
    html += `<circle class="ft-fan-center-ring" cx="${cx}" cy="${cy}" r="${innerR - 3}"/>`;
    if (rootNode.photo) {
      html += `<image href="${esc(mediaUrl(rootNode.photo))}" x="${cx - 28}" y="${cy - 36}" width="56" height="56" preserveAspectRatio="xMidYMid slice" clip-path="url(#ft-root-clip)"/>`;
      html += `<circle cx="${cx}" cy="${cy - 8}" r="28" fill="none" stroke="rgba(27,26,24,0.12)" stroke-width="1.2"/>`;
      html += `<text class="ft-fan-center-name" x="${cx}" y="${cy + 34}" text-anchor="middle">${esc(rootNode.name.split(/\s+/).slice(0, 2).join(' '))}</text>`;
    } else {
      html += `<text class="ft-fan-center-name" x="${cx}" y="${cy - 2}" text-anchor="middle">${esc(rootNode.name.split(/\s+/).slice(0, 2).join(' '))}</text>`;
      html += `<text class="ft-fan-center-dates" x="${cx}" y="${cy + 14}" text-anchor="middle">${esc(rootNode.dates || '')}</text>`;
    }
    html += `</g>`;
    html += `</g>`;

    svg.innerHTML = html;
    els.zoomReadout.textContent = `${Math.round(state.fanZoom * 100)}%`;

    // Wire wedge hover & click
    svg.querySelectorAll('[data-node-id]').forEach((el) => {
      const nid = el.getAttribute('data-node-id');
      el.addEventListener('click', (ev) => {
        ev.stopPropagation();
        openDossier(nid);
      });
      el.addEventListener('mouseenter', (ev) => {
        const nd = state.nodeMap.get(nid);
        if (!nd) return;
        els.fanTooltip.textContent = nd.dates ? `${nd.name} · ${nd.dates}` : nd.name;
        els.fanTooltip.style.left = `${ev.clientX}px`;
        els.fanTooltip.style.top = `${ev.clientY}px`;
        els.fanTooltip.hidden = false;
      });
      el.addEventListener('mousemove', (ev) => {
        els.fanTooltip.style.left = `${ev.clientX}px`;
        els.fanTooltip.style.top = `${ev.clientY}px`;
      });
      el.addEventListener('mouseleave', () => {
        els.fanTooltip.hidden = true;
      });
    });
  }

  function applyFanTransform() {
    const vp = document.getElementById('ft-fan-viewport');
    if (vp) vp.setAttribute('transform', `translate(${state.fanTx} ${state.fanTy}) scale(${state.fanZoom})`);
    els.zoomReadout.textContent = `${Math.round(state.fanZoom * 100)}%`;
  }

  /* ---------- Pedigree Chart (Zero-Overlap Orthogonal Fallback / Alternate View) ---------- */
  function renderPedigree() {
    const compId = state.activeTree;
    const rootId = compId === 'core-bukantas' ? 'jessica-bukantas' : 'george-vengrovski';
    const allNodes = Array.from(state.nodeMap.values()).filter(n => n.component === compId);
    const idSet = new Set(allNodes.map(n => n.id));
    const compEdges = state.edges.filter(e => idSet.has(e.source) && idSet.has(e.target));

    const direct = new Set([rootId]);
    const q = [rootId];
    while (q.length) {
      const cur = q.shift();
      for (const e of compEdges) {
        if (e.target === cur && (e.kind === 'parent' || e.kind === 'candidate' || e.kind === 'wildcard')) {
          if (!direct.has(e.source)) { direct.add(e.source); q.push(e.source); }
        }
      }
    }

    const visible = state.pedScope === 'all' ? allNodes : allNodes.filter(n => direct.has(n.id));
    const visIds = new Set(visible.map(n => n.id));
    const visEdges = compEdges.filter(e => visIds.has(e.source) && visIds.has(e.target));

    // Group rows by generation (pushing context nodes down 1 row)
    const rowOf = new Map();
    for (const n of visible) rowOf.set(n.id, n.tier === 'context' ? (n.generation || 0) + 1 : (n.generation || 0));
    const rowKeys = Array.from(new Set(visible.map(n => rowOf.get(n.id)))).sort((a, b) => a - b);

    const CARD_W = 216, CARD_H = 66, GAP_X = 22, GAP_Y = 78, LEFT_G = 128, TOP_P = 24;
    const COUPLE_GAP = 40, FAMILY_GAP = 56;

    // Families: visible people who share exactly the same parents (father listed first)
    const parentsOf = new Map();
    for (const e of visEdges) {
      if (e.kind !== 'parent' || rowOf.get(e.source) <= rowOf.get(e.target)) continue;
      if (!parentsOf.has(e.target)) parentsOf.set(e.target, []);
      parentsOf.get(e.target).push(e.source);
    }
    const famKey = id => (parentsOf.get(id) || []).slice().sort().join('+');
    const families = new Map();
    for (const n of visible) {
      const key = famKey(n.id);
      if (!key) continue;
      if (!families.has(key)) families.set(key, { parents: parentsOf.get(n.id), children: [] });
      families.get(key).children.push(n.id);
    }
    // People tied to someone in their own row only by an unproven link stand next to them,
    // and so does a known brother, sister or spouse who is not an ancestor and has no parents here
    const isExtra = id => !direct.has(id) && !famKey(id);
    const known = visEdges
      .filter(e => (e.kind === 'sibling' || e.kind === 'spouse') && rowOf.get(e.source) === rowOf.get(e.target) && (isExtra(e.source) || isExtra(e.target)))
      .map(e => (isExtra(e.target) ? e : { ...e, source: e.target, target: e.source }));
    const besides = visEdges.filter(e => e.kind === 'candidate' && rowOf.get(e.source) === rowOf.get(e.target)).concat(known);

    // A block is a set of placed cards plus its left and right edge in every row
    const placed = new Set();
    const shift = (b, dx) => {
      b.x.forEach((v, k) => b.x.set(k, v + dx));
      b.span.forEach(v => { v[0] += dx; v[1] += dx; });
    };
    const absorb = (a, b) => {
      b.x.forEach((v, k) => a.x.set(k, v));
      b.span.forEach((v, r) => {
        const o = a.span.get(r);
        a.span.set(r, o ? [Math.min(o[0], v[0]), Math.max(o[1], v[1])] : v.slice());
      });
    };
    const putRight = (a, b, coupleRow) => {
      let dx = -Infinity;
      b.span.forEach((v, r) => {
        const o = a.span.get(r);
        if (o) dx = Math.max(dx, o[1] - v[0] + (r === coupleRow ? COUPLE_GAP : FAMILY_GAP));
      });
      if (dx === -Infinity) a.span.forEach(o => b.span.forEach(v => { dx = Math.max(dx, o[1] - v[0] + FAMILY_GAP); }));
      shift(b, dx);
      absorb(a, b);
    };

    // Brothers and sisters side by side, with the ancestor nearest their spouse; parents centered below
    const buildBlock = (id, side) => {
      const fam = families.get(famKey(id));
      const group = [id];
      if (fam) for (const c of fam.children) if (c !== id && !placed.has(c)) group.push(c);
      for (const e of besides) {
        const at = group.indexOf(e.source);
        if (at >= 0 && !group.includes(e.target) && !placed.has(e.target)) group.splice(at + 1, 0, e.target);
      }
      if (side === 'left') {
        const rest = group.slice(1);
        for (const e of besides) {
          const a = rest.indexOf(e.source), b = rest.indexOf(e.target);
          if (a >= 0 && b === a + 1) { rest[a] = e.target; rest[b] = e.source; }
        }
        group.splice(0, group.length, ...rest, id);
      }
      group.forEach(g => placed.add(g));
      const block = { x: new Map(), span: new Map() };
      group.forEach((g, k) => block.x.set(g, k * (CARD_W + GAP_X)));
      const w = group.length * (CARD_W + GAP_X) - GAP_X;
      block.span.set(rowOf.get(id), [0, w]);

      const parents = fam ? fam.parents.filter(q2 => !placed.has(q2)) : [];
      if (parents.length) {
        const below = buildBlock(parents[0], parents.length > 1 ? 'left' : 'right');
        for (const m of parents.slice(1)) if (!placed.has(m)) putRight(below, buildBlock(m, 'right'), rowOf.get(m));
        const xs = parents.map(q2 => below.x.get(q2)).filter(v => v !== undefined);
        const mid = (Math.min(...xs) + Math.max(...xs) + CARD_W) / 2;
        const kids = fam.children.filter(c => block.x.has(c)).map(c => block.x.get(c));
        shift(below, (Math.min(...kids) + Math.max(...kids) + CARD_W) / 2 - mid);
        absorb(block, below);
      }
      return block;
    };
    const layout = buildBlock(rootId, 'right');

    // Background records sit below the people they refer to; anyone left over goes to the end of the row
    const refsOf = id => visEdges.filter(e => e.source === id && layout.x.has(e.target) && rowOf.get(e.target) < rowOf.get(id)).map(e => e.target);
    const rest = visible.filter(n => !placed.has(n.id)).map(n => {
      const xs = refsOf(n.id).map(r => layout.x.get(r));
      return { n, want: xs.length ? xs.reduce((a, b) => a + b, 0) / xs.length : Infinity };
    }).sort((a, b) => (a.want === b.want ? 0 : a.want - b.want));
    for (const { n, want } of rest) {
      const r = rowOf.get(n.id), o = layout.span.get(r);
      const free = o ? o[1] + GAP_X : (want === Infinity ? 0 : want);
      const x = want === Infinity ? free : Math.max(want, free);
      layout.x.set(n.id, x);
      layout.span.set(r, o ? [o[0], x + CARD_W] : [x, x + CARD_W]);
    }

    let minX = Infinity, maxX = -Infinity;
    layout.span.forEach(v => { minX = Math.min(minX, v[0]); maxX = Math.max(maxX, v[1]); });
    const maxW = Math.max(900, LEFT_G + (maxX - minX) + 48);
    const offX = LEFT_G + (maxW - LEFT_G - 48 - (maxX - minX)) / 2 - minX;
    const rowY = r => TOP_P + rowKeys.indexOf(r) * (CARD_H + GAP_Y);
    const pos = new Map();
    layout.x.forEach((x, id) => pos.set(id, { x: x + offX, y: rowY(rowOf.get(id)) }));

    const totalH = TOP_P + rowKeys.length * (CARD_H + GAP_Y) + 40;
    els.pedCanvas.style.width = `${maxW}px`;
    els.pedCanvas.style.height = `${totalH}px`;
    els.pedEdges.setAttribute('width', String(maxW));
    els.pedEdges.setAttribute('height', String(totalH));
    els.pedBands.innerHTML = rowKeys.map(r => `<div class="ft-ped-band" style="top:${rowY(r) - 18}px;height:${CARD_H + GAP_Y}px"><div class="ft-ped-band-label"><span class="ft-ped-band-num">${state.lang === 'ru' ? 'Пок.' : 'Gen'} ${r}</span></div></div>`).join('');

    // One line per family, with its own height and tint: couple → trunk → that couple's children only
    const TINTS = ['#1c6dd0', '#d9480f', '#17864a', '#b5179e', '#a86a00', '#5f3dc4'];
    const midX = id => pos.get(id).x + CARD_W / 2;
    const famList = Array.from(families.entries())
      .map(([key, f]) => ({ key, ...f, row: rowOf.get(f.children[0]), left: Math.min(...f.children.map(midX)) }))
      .sort((a, b) => a.row - b.row || a.left - b.left);
    // Neighbors in a row, and families joined through a person, never share a color
    famList.forEach((f, idx) => {
      const taken = famList.slice(0, idx).filter((g, k) =>
        (g.row === f.row && k >= idx - 2) || g.parents.some(q2 => f.children.includes(q2))).map(g => g.tint);
      f.tint = [0, 1, 2, 3, 4, 5].map(k => TINTS[(idx + k) % TINTS.length]).find(c => !taken.includes(c)) || TINTS[idx % TINTS.length];
    });
    let edgeSvg = '';
    const laneOf = new Map();
    famList.forEach(f => {
      const lane = laneOf.get(f.row) || 0;
      laneOf.set(f.row, lane + 1);
      const ps = f.parents.map(q2 => pos.get(q2)).sort((a, b) => a.x - b.x);
      const kids = f.children.map(midX);
      const top = pos.get(f.children[0]).y + CARD_H;
      const busY = top + 22 + (lane % 3) * 16;
      const first = ps[0], last = ps[ps.length - 1];
      const trunkX = (first.x + last.x + CARD_W) / 2;
      const trunkY = ps.length > 1 ? first.y + CARD_H / 2 : first.y;
      let d = `M ${trunkX} ${trunkY} V ${busY} M ${Math.min(trunkX, ...kids)} ${busY} H ${Math.max(trunkX, ...kids)}`;
      for (const k of kids) d += ` M ${k} ${busY} V ${top}`;
      const color = f.tint;
      edgeSvg += `<g data-family="${esc(f.key)}" class="ft-ped-family" style="--fam:${color}"><path d="${d}"/>`;
      if (ps.length > 1) edgeSvg += `<path d="M ${first.x + CARD_W} ${trunkY} H ${last.x}" class="is-couple"/><circle class="is-union" cx="${trunkX}" cy="${trunkY}"/>`;
      for (const k of kids) edgeSvg += `<circle cx="${k}" cy="${top}"/>`;
      edgeSvg += '</g>';
    });
    // Unproven neighbors and background records: thin gray dots, never joined to a family line.
    // Witness and godparent links are not kinship, so they are listed in the person's card only.
    const ctxCount = new Map();
    for (const e of visEdges) {
      if (e.kind !== 'candidate' && e.kind !== 'wildcard') continue;
      const a = pos.get(e.source), b = pos.get(e.target);
      let d;
      if (a.y === b.y) {
        d = `M ${Math.min(a.x, b.x) + CARD_W} ${a.y + CARD_H / 2} H ${Math.max(a.x, b.x)}`;
      } else {
        const refs = refsOf(e.source).sort((m, n) => pos.get(m).x - pos.get(n).x);
        const k = ctxCount.get(e.source) || 0;
        ctxCount.set(e.source, k + 1);
        const sx = a.x + CARD_W * (refs.indexOf(e.target) + 1) / (refs.length + 1);
        d = `M ${sx} ${a.y} V ${a.y - 24 - k * 12} H ${b.x + CARD_W / 2} V ${b.y + CARD_H}`;
      }
      edgeSvg += `<path data-link="${esc(e.source)}" class="ft-ped-link" d="${d}"/>`;
    }
    // Known brothers, sisters and spouses placed beside someone: a short solid line
    for (const e of known) {
      const a = pos.get(e.source), b = pos.get(e.target);
      edgeSvg += `<path data-link="${esc(e.source)}" class="ft-ped-link" style="stroke-dasharray:none" d="M ${Math.min(a.x, b.x) + CARD_W} ${a.y + CARD_H / 2} H ${Math.max(a.x, b.x)}"/>`;
    }
    els.pedEdges.innerHTML = edgeSvg;

    let nodesHtml = '';
    for (const n of visible) {
      const p = pos.get(n.id);
      const lat = !direct.has(n.id) ? ' is-lateral' : '';
      const act = state.selectedNodeId === n.id ? ' is-active' : '';
      const br = ` branch-${n.branch || 'paternal'}`;
      nodesHtml += `<button type="button" class="ft-ped-card${lat}${act}${br}" data-id="${esc(n.id)}" style="left:${p.x}px;top:${p.y}px;width:${CARD_W}px;height:${CARD_H}px">`;
      if (n.photo) nodesHtml += `<img class="ft-ped-thumb" src="${esc(mediaUrl(n.photo))}" alt="" loading="lazy">`;
      nodesHtml += `<div class="ft-ped-body"><div class="ft-ped-name">${esc(n.name)}</div><div class="ft-ped-dates">${esc(n.dates || '')}</div><div class="ft-ped-place">${esc((n.place || '').split('·')[0])}</div></div></button>`;
    }
    els.pedNodes.innerHTML = nodesHtml;
    els.pedNodes.querySelectorAll('[data-id]').forEach(btn => {
      btn.addEventListener('click', () => openDossier(btn.dataset.id));
    });

    // Start each chart centered on its root person; keep the reader's place on re-render
    const viewKey = `${compId}/${state.pedScope}`;
    if (state.pedViewKey !== viewKey && els.pedScroll.clientWidth) {
      state.pedViewKey = viewKey;
      els.pedScroll.scrollLeft = els.pedCanvas.offsetLeft + midX(rootId) - els.pedScroll.clientWidth / 2;
    }
  }

  /* ---------- Wildcards Grid ---------- */
  function renderWildcards() {
    const t = tr();
    const wcComps = Array.from(state.compMap.values()).filter(c => c.type === 'wildcard');
    els.wcHeader.innerHTML = `<h1>${esc(t.wcHeading)}</h1><p>${esc(t.wcSub)}</p>`;

    let pillsHtml = `<button type="button" class="ft-wc-pill${state.wcFilter === 'all' ? ' is-active' : ''}" data-wc="all">${esc(t.allTopics)}</button>`;
    for (const c of wcComps) {
      const short = c.title.replace(/^(Wildcard|Архивная зацепка):\s*/i, '').split('(')[0].trim();
      pillsHtml += `<button type="button" class="ft-wc-pill${state.wcFilter === c.id ? ' is-active' : ''}" data-wc="${esc(c.id)}">${esc(short)}</button>`;
    }
    els.wcPills.innerHTML = pillsHtml;
    els.wcPills.querySelectorAll('[data-wc]').forEach(b => {
      b.addEventListener('click', () => { state.wcFilter = b.dataset.wc; renderWildcards(); });
    });

    const filtered = state.wcFilter === 'all' ? wcComps : wcComps.filter(c => c.id === state.wcFilter);
    let secHtml = '';
    for (const c of filtered) {
      const nodes = Array.from(state.nodeMap.values()).filter(n => n.component === c.id);
      secHtml += `<div class="ft-wc-group"><h2 class="ft-wc-group-title">${esc(c.title.replace(/^(Wildcard|Архивная зацепка):\s*/i, ''))}</h2>`;
      if (c.subtitle) secHtml += `<p class="ft-wc-group-sub">${esc(c.subtitle)}</p>`;
      secHtml += `<div class="ft-wc-grid">`;
      for (const n of nodes) {
        const thumb = n.photo || (n.images && n.images[0] && n.images[0].src) || '';
        secHtml += `<button type="button" class="ft-wc-card" data-id="${esc(n.id)}">
          <div class="ft-wc-card-top">
            ${thumb ? `<img class="ft-wc-card-img" src="${esc(mediaUrl(thumb))}" alt="" loading="lazy">` : ''}
            <div>
              <div class="ft-wc-card-name">${esc(n.name)}</div>
              <div class="ft-wc-card-meta">${esc(n.dates || '')}</div>
            </div>
          </div>
          ${n.tagline ? `<div class="ft-wc-card-tag">${esc(n.tagline)}</div>` : ''}
        </button>`;
      }
      secHtml += `</div></div>`;
    }
    els.wcSections.innerHTML = secHtml;
    els.wcSections.querySelectorAll('[data-id]').forEach(b => {
      b.addEventListener('click', () => openDossier(b.dataset.id));
    });
  }

  function renderTreeView() {
    els.fanStage.hidden = state.treeLayout !== 'fan';
    els.pedStage.hidden = state.treeLayout !== 'pedigree';
    els.wcStage.hidden = state.treeLayout !== 'wildcards';
    if (state.treeLayout === 'fan') renderFanChart();
    else if (state.treeLayout === 'pedigree') renderPedigree();
    else renderWildcards();
  }

  /* ========================================================================
     2. ARTIFACTS VIEW — Museum Wall Gallery & Index + Dark-Room Viewer
     ======================================================================== */
  function renderArtifacts() {
    const arts = state.atlas.artifacts || [];
    els.artGallery.hidden = state.artMode !== 'gallery';
    els.artIndex.hidden = state.artMode !== 'index';

    if (state.artMode === 'gallery') {
      els.artGallery.innerHTML = arts.map((a, idx) => `
        <button type="button" class="ft-art-tile" data-art-idx="${idx}">
          <div class="ft-art-frame"><img src="${esc(mediaUrl(a.src))}" alt="${esc(pickLang(a, 'title'))}" loading="lazy"></div>
          <div class="ft-art-caption">${esc(pickLang(a, 'title'))}</div>
          <div class="ft-art-sub">${esc(pickLang(a, 'date'))}</div>
        </button>
      `).join('');
      els.artGallery.querySelectorAll('[data-art-idx]').forEach(b => {
        b.addEventListener('click', () => openViewer(Number(b.dataset.artIdx)));
      });
    } else {
      const sorted = arts.map((a, i) => ({ a, i })).sort((x, y) => (x.a.year || 0) - (y.a.year || 0));
      els.artIndex.innerHTML = sorted.map(({ a, i }) => `
        <button type="button" class="ft-index-row" data-art-idx="${i}">
          <img class="ft-index-thumb" src="${esc(mediaUrl(a.src))}" alt="" loading="lazy">
          <span class="ft-index-year">${esc(a.year || '—')}</span>
          <span class="ft-index-title">${esc(pickLang(a, 'title'))}</span>
          <span class="ft-index-place">${esc(pickLang(a, 'date'))}</span>
        </button>
      `).join('');
      els.artIndex.querySelectorAll('[data-art-idx]').forEach(b => {
        b.addEventListener('click', () => openViewer(Number(b.dataset.artIdx)));
      });
    }
  }

  function openViewer(index) {
    const arts = state.atlas.artifacts || [];
    if (!arts.length) return;
    state.viewerIndex = ((index % arts.length) + arts.length) % arts.length;
    state.viewerZoom = 1;
    state.viewerPanX = 0;
    state.viewerPanY = 0;
    els.viewer.hidden = false;
    renderViewer();
  }

  function openViewerBySrc(src) {
    const idx = (state.atlas.artifacts || []).findIndex(a => a.src === src);
    if (idx !== -1) openViewer(idx);
  }

  function closeViewer() {
    els.viewer.hidden = true;
    state.viewerIndex = -1;
  }

  function applyViewerTransform() {
    els.viewerImgWrap.style.transform = `translate(${state.viewerPanX}px, ${state.viewerPanY}px) scale(${state.viewerZoom})`;
    els.vzoomReset.textContent = `${Math.round(state.viewerZoom * 100)}%`;
  }

  function focusViewerCallout(c) {
    const img = els.viewerImg;
    const w = img.clientWidth || 500;
    const h = img.clientHeight || 500;
    const z = c.zoom || 2.5;
    state.viewerZoom = z;
    state.viewerPanX = ((50 - c.x) / 100) * w * z;
    state.viewerPanY = ((50 - c.y) / 100) * h * z;
    els.viewerImgWrap.classList.remove('no-transition');
    applyViewerTransform();
  }

  function renderViewer() {
    const t = tr();
    const arts = state.atlas.artifacts || [];
    const a = arts[state.viewerIndex];
    if (!a) return;

    els.viewerCounter.textContent = `${String(state.viewerIndex + 1).padStart(2, '0')} / ${arts.length}`;
    els.viewerImg.src = mediaUrl(a.src);
    els.viewerImg.alt = pickLang(a, 'title');
    els.viewerOpenRaw.href = mediaUrl(a.src);
    els.viewerBottomTitle.textContent = pickLang(a, 'title');
    els.viewerBottomSub.textContent = `${pickLang(a, 'date')} · ${pickLang(a, 'source')}`;
    applyViewerTransform();

    // Callout pins on image
    const callouts = a.callouts || [];
    els.viewerPins.innerHTML = callouts.map((c, idx) =>
      `<button type="button" class="ft-viewer-pin" data-cidx="${idx}" style="left:${c.x}%;top:${c.y}%" title="${esc(pickLang(c, 'label'))}">${idx + 1}</button>`
    ).join('');

    // Right-hand inspector
    let insp = `<div class="ft-vi-date">${esc(pickLang(a, 'date'))}</div>`;
    insp += `<h2 class="ft-vi-title">${esc(pickLang(a, 'title'))}</h2>`;
    insp += `<p class="ft-vi-summary">${esc(pickLang(a, 'summary'))}</p>`;

    if (callouts.length) {
      insp += `<div class="ft-vi-label">${esc(t.calloutsLabel)}</div><div class="ft-vi-callouts">`;
      callouts.forEach((c, idx) => {
        insp += `<button type="button" class="ft-vi-callout-btn" data-cidx="${idx}">
          <span class="ft-vi-callout-icon">⊕</span>
          <div><div class="ft-vi-callout-lbl">${esc(pickLang(c, 'label'))}</div><div class="ft-vi-callout-note">${esc(pickLang(c, 'note'))}</div></div>
        </button>`;
      });
      insp += `</div>`;
    }

    const parsed = pickLang(a, 'parsed');
    if (parsed) {
      insp += `<div class="ft-vi-section"><div class="ft-vi-label">${esc(t.parsedText)}</div><div class="ft-vi-parsed">${esc(parsed)}</div></div>`;
    }
    insp += `<div class="ft-vi-section"><div class="ft-vi-label">${esc(t.sourceLabel)}</div><div class="ft-vi-source">${esc(pickLang(a, 'source'))}</div></div>`;

    const linked = (a.linkedNodeIds || []).map(id => state.nodeMap.get(id)).filter(Boolean);
    if (linked.length) {
      insp += `<div class="ft-vi-section"><div class="ft-vi-label">${esc(t.linkedPeople)}</div><div class="ft-vi-people">`;
      for (const n of linked) {
        insp += `<button type="button" class="ft-vi-person-btn" data-nid="${esc(n.id)}">${esc(n.name)}</button>`;
      }
      insp += `</div></div>`;
    }
    els.viewerInspector.innerHTML = insp;

    const bindCallout = (el) => {
      el.addEventListener('click', () => {
        const idx = Number(el.dataset.cidx);
        els.viewer.querySelectorAll('[data-cidx]').forEach(x => x.classList.toggle('is-active', Number(x.dataset.cidx) === idx));
        focusViewerCallout(callouts[idx]);
      });
    };
    els.viewerPins.querySelectorAll('[data-cidx]').forEach(bindCallout);
    els.viewerInspector.querySelectorAll('[data-cidx]').forEach(bindCallout);
    els.viewerInspector.querySelectorAll('[data-nid]').forEach(btn => {
      btn.addEventListener('click', () => {
        closeViewer();
        openDossier(btn.dataset.nid);
      });
    });
  }

  /* ========================================================================
     3. TIMELINE VIEW — Stories & All Events
     ======================================================================== */
  function renderTimeline() {
    if (state.tlMode === 'stories') {
      const stories = state.atlas.stories || [];
      els.tlStream.innerHTML = stories.map(st => {
        const chips = (st.nodeIds || []).map(id => state.nodeMap.get(id)).filter(Boolean).map(n => `
          <button type="button" class="ft-person-chip" data-nid="${esc(n.id)}">
            <span class="ft-chip-avatar">${n.photo ? `<img src="${esc(mediaUrl(n.photo))}" alt="">` : esc(initials(n.name))}</span>
            <span>${esc(n.name)}</span>
          </button>
        `).join('');
        return `<article class="ft-tl-row">
          <div class="ft-tl-year">${esc(st.year_label)}</div>
          <div>
            ${st.image ? `<button type="button" class="ft-tl-thumb-btn" data-src="${esc(st.image)}"><img src="${esc(mediaUrl(st.image))}" alt="" loading="lazy"></button>` : ''}
          </div>
          <div>
            <h2 class="ft-tl-title">${esc(pickLang(st, 'title'))}</h2>
            <p class="ft-tl-desc">${esc(pickLang(st, 'summary'))}</p>
            <div class="ft-tl-people">${chips}</div>
          </div>
        </article>`;
      }).join('');
    } else {
      const items = Array.from(state.nodeMap.values()).map(n => {
        const m = String(n.dates || '').match(/\b(1[4-9]\d\d|20[0-2]\d)\b/);
        return { n, yr: m ? Number(m[1]) : 1950 };
      }).sort((a, b) => a.yr - b.yr);

      els.tlStream.innerHTML = items.map(({ n, yr }) => `
        <div class="ft-tl-event-row">
          <div class="ft-tl-event-year">${yr}</div>
          <button type="button" class="ft-tl-event-btn" data-nid="${esc(n.id)}">
            <div class="ft-tl-event-name">${esc(n.name)}</div>
            <div class="ft-tl-event-meta">${esc(n.dates || '')}${n.place ? ' · ' + esc(n.place) : ''}</div>
          </button>
        </div>
      `).join('');
    }

    els.tlStream.querySelectorAll('[data-nid]').forEach(b => b.addEventListener('click', () => openDossier(b.dataset.nid)));
    els.tlStream.querySelectorAll('[data-src]').forEach(b => b.addEventListener('click', () => openViewerBySrc(b.dataset.src)));
  }

  /* ========================================================================
     4. PLACES VIEW — Interactive Minimalist Archival Map
     ======================================================================== */
  function placeMatchesEra(p) {
    if (state.mapEra === 'all') return true;
    const nums = (p.years || '').match(/\d{4}/g)?.map(Number) || [1900];
    const minY = Math.min(...nums), maxY = Math.max(...nums);
    if (state.mapEra === 'pre1900') return minY < 1900;
    if (state.mapEra === '1900-1950') return maxY >= 1900 && minY <= 1950;
    return maxY >= 1950;
  }

  function initOrUpdateMap() {
    const places = (state.atlas.places || []).filter(placeMatchesEra);
    if (typeof window.L === 'undefined') {
      els.mapCanvas.innerHTML = `<div style="padding:110px 28px;max-width:780px;margin:0 auto">
        <h2 style="font-family:var(--serif);font-size:28px;margin:0 0 18px">${esc(tr().navPlaces)}</h2>
        <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:10px">
          ${places.map(p => `<button type="button" class="ft-wc-card" data-pid="${esc(p.id)}"><div class="ft-wc-card-name">${esc(pickLang(p, 'name'))}</div><div class="ft-wc-card-meta">${esc(pickLang(p, 'region'))} · ${esc(p.years)}</div></button>`).join('')}
        </div></div>`;
      els.mapCanvas.querySelectorAll('[data-pid]').forEach(b => b.addEventListener('click', () => openPlaceSheet(b.dataset.pid)));
      return;
    }

    if (!state.leafletMap) {
      state.leafletMap = window.L.map(els.mapCanvas, {
        zoomControl: false,
        attributionControl: true,
        minZoom: 2,
        maxZoom: 15
      }).setView([55.12, 25.35], 7);

      // Free, zero-API-key muted archival light-gray cartographic basemap (Esri World Light Gray Base)
      window.L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}', {
        maxZoom: 16,
        attribution: 'Esri, HERE, Garmin, OpenStreetMap'
      }).addTo(state.leafletMap);

      state.leafletMap.on('zoomend', () => renderMapMarkers());
    }

    renderMapMarkers();
    setTimeout(() => {
      if (state.leafletMap) {
        state.leafletMap.invalidateSize();
        renderMapMarkers();
      }
    }, 90);
  }

  function renderMapMarkers() {
    if (!state.leafletMap) return;
    const places = (state.atlas.places || []).filter(placeMatchesEra);
    for (const m of state.leafletMarkers.values()) state.leafletMap.removeLayer(m);
    state.leafletMarkers.clear();

    // Screen-space greedy clustering (merges nearby villages into crisp dark count bubbles until zoomed in!)
    const THRESH = 44;
    const clusters = [];
    for (const p of places) {
      const pt = state.leafletMap.latLngToLayerPoint([p.lat, p.lng]);
      let host = null;
      for (const cl of clusters) {
        if (Math.hypot(cl.pt.x - pt.x, cl.pt.y - pt.y) < THRESH) {
          host = cl;
          break;
        }
      }
      if (host) {
        host.places.push(p);
        host.lat = host.places.reduce((s, x) => s + x.lat, 0) / host.places.length;
        host.lng = host.places.reduce((s, x) => s + x.lng, 0) / host.places.length;
        host.pt = state.leafletMap.latLngToLayerPoint([host.lat, host.lng]);
      } else {
        clusters.push({ lat: p.lat, lng: p.lng, pt, places: [p] });
      }
    }

    for (const cl of clusters) {
      const uniqueNodes = new Set();
      for (const p of cl.places) for (const nid of p.nodeIds || []) uniqueNodes.add(nid);
      const count = Math.max(1, uniqueNodes.size);
      const primary = cl.places.slice().sort((a, b) => (b.nodeIds?.length || 0) - (a.nodeIds?.length || 0))[0];
      const isCluster = cl.places.length > 1;
      const label = isCluster
        ? `${pickLang(primary, 'name')} +${cl.places.length - 1}`
        : pickLang(primary, 'name');
      const sel = cl.places.some(x => x.id === state.selectedPlaceId) ? ' is-selected' : '';
      const icon = window.L.divIcon({
        className: 'ft-leaflet-divicon',
        html: `<div class="ft-map-pin-wrap${sel}" data-pid="${esc(primary.id)}"><div class="ft-map-pin">${count}</div><div class="ft-map-pin-label">${esc(label)}</div></div>`,
        iconSize: [0, 0]
      });
      const marker = window.L.marker([cl.lat, cl.lng], { icon }).addTo(state.leafletMap);
      marker.on('click', () => {
        if (isCluster && state.leafletMap.getZoom() < 11) {
          const bounds = window.L.latLngBounds(cl.places.map(x => [x.lat, x.lng]));
          state.leafletMap.fitBounds(bounds.pad(0.45), { maxZoom: 11, animate: true });
        }
        openPlaceSheet(primary.id);
      });
      state.leafletMarkers.set(primary.id, marker);
    }
  }

  function openPlaceSheet(placeId) {
    const p = (state.atlas.places || []).find(x => x.id === placeId);
    if (!p) return;
    state.selectedPlaceId = placeId;
    const t = tr();

    els.placeNearby.textContent = pickLang(p, 'region');
    els.placeTitle.textContent = pickLang(p, 'name');

    const nodes = (p.nodeIds || []).map(id => state.nodeMap.get(id)).filter(Boolean);
    const arts = (state.atlas.artifacts || []).filter(a => a.place_id === p.id);
    els.placeMeta.textContent = `${p.years} · ${t.placeCount(nodes.length, arts.length)}`;

    if (arts.length) {
      els.placeThumbs.hidden = false;
      els.placeThumbs.innerHTML = arts.slice(0, 8).map(a =>
        `<button type="button" class="ft-thumb-card" data-src="${esc(a.src)}"><img src="${esc(mediaUrl(a.src))}" alt=""></button>`
      ).join('');
      els.placeThumbs.querySelectorAll('[data-src]').forEach(b => b.addEventListener('click', () => openViewerBySrc(b.dataset.src)));
    } else {
      els.placeThumbs.hidden = true;
    }

    els.placeFilter.value = '';
    renderPlaceList(nodes);
    els.placeSheet.hidden = false;

    // Highlight active pin
    els.mapCanvas.querySelectorAll('.ft-map-pin-wrap').forEach(el => {
      el.classList.toggle('is-selected', el.dataset.pid === placeId);
    });
  }

  function renderPlaceList(nodes) {
    const q = (els.placeFilter.value || '').trim().toLowerCase();
    const filtered = q ? nodes.filter(n => `${n.name} ${n.dates} ${n.tagline}`.toLowerCase().includes(q)) : nodes;
    els.placeList.innerHTML = filtered.map(n => `
      <button type="button" class="ft-rel-btn" data-nid="${esc(n.id)}">
        <div>
          <div class="ft-rel-name">${esc(n.name)}</div>
          <div class="ft-rel-sub">${esc(n.dates || '')}${n.tagline ? ' · ' + esc(n.tagline.slice(0, 56)) : ''}</div>
        </div>
        <span style="color:var(--ink-soft)">&rsaquo;</span>
      </button>
    `).join('');
    els.placeList.querySelectorAll('[data-nid]').forEach(b => b.addEventListener('click', () => openDossier(b.dataset.nid)));
  }

  /* ========================================================================
     5. SUMMARY VIEW — Illustrated Family History Book + Hand-Drawn SVG Maps
     ======================================================================== */
  function buildArchivalSvgMap(kind) {
    const t = tr();
    if (kind === 'corridor') {
      return `<div class="ft-book-svg-map">
        <svg viewBox="0 0 580 185" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Borderland corridor map">
          <path d="M 35 128 C 120 112, 235 110, 325 116 C 415 122, 485 138, 548 152" fill="none" stroke="#8b8373" stroke-width="1.6" stroke-dasharray="5 4"/>
          <path d="M 315 24 L 308 168" fill="none" stroke="#c09b88" stroke-width="1.4" stroke-dasharray="2 3"/>
          <text x="318" y="34" font-family="Newsreader,serif" font-style="italic" font-size="10.5" fill="#9d5e48">${state.lang === 'ru' ? 'Граница LT | BY' : 'LT | BY Border'}</text>
          <text x="415" y="156" font-family="Newsreader,serif" font-style="italic" font-size="10" fill="#777">Libau–Romny Railway</text>
          ${[
            [62, 122, state.lang === 'ru' ? 'Вильнюс' : 'Vilnius', true],
            [188, 92, state.lang === 'ru' ? 'Лаваришкес' : 'Ławaryszki', false],
            [236, 118, state.lang === 'ru' ? 'Колоборышки' : 'Kołoboryszki', true],
            [276, 134, state.lang === 'ru' ? 'Шумскас (#872)' : 'Šumskas (#872)', true],
            [355, 84, state.lang === 'ru' ? 'Смилги' : 'Smilgi', true],
            [365, 126, state.lang === 'ru' ? 'Миндяны' : 'Mindyany', true],
            [435, 102, state.lang === 'ru' ? 'Островец' : 'Ostrovets', true],
            [522, 146, state.lang === 'ru' ? 'Солы' : 'Soly', false]
          ].map(([x, y, lbl, major]) => `
            <circle cx="${x}" cy="${y}" r="${major ? 4.2 : 3}" fill="${major ? '#1b1a18' : '#fff'}" stroke="#1b1a18" stroke-width="1.4"/>
            <text x="${x}" y="${y - 10}" text-anchor="middle" font-family="Newsreader,serif" font-size="${major ? 12.5 : 11}" fill="#1b1a18">${lbl}</text>
          `).join('')}
        </svg>
        <div class="ft-book-svg-caption">${esc(t.corridorCaption)}</div>
      </div>`;
    }
    return `<div class="ft-book-svg-map">
      <svg viewBox="0 0 580 175" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Old Believer belt map">
        <path d="M 105 110 C 215 95, 345 92, 465 104" fill="none" stroke="#6d8499" stroke-width="1.6" stroke-dasharray="4 4"/>
        <text x="288" y="128" text-anchor="middle" font-family="Newsreader,serif" font-style="italic" font-size="11" fill="#4d6c87">~30 km · Eastern Lithuanian Old Believer Belt</text>
        ${[
          [110, 108, state.lang === 'ru' ? 'Неченай (Константиновы · Бабахины)' : 'Nečėnai (Konstantinov · Babakhin)', true],
          [295, 56, state.lang === 'ru' ? 'Дегучай (материнская община)' : 'Degučiai (Mother Parish)', false],
          [462, 104, state.lang === 'ru' ? 'Аукштакальняй (Кузнецовы · Рагозины)' : 'Aukštakalniai (Kuznetsov · Ragozin)', true]
        ].map(([x, y, lbl, major]) => `
          <circle cx="${x}" cy="${y}" r="${major ? 4.5 : 3.2}" fill="${major ? '#4d6c87' : '#fff'}" stroke="#4d6c87" stroke-width="1.5"/>
          <text x="${x}" y="${y - 12}" text-anchor="middle" font-family="Newsreader,serif" font-size="12" fill="#1b1a18">${lbl}</text>
        `).join('')}
      </svg>
      <div class="ft-book-svg-caption">${esc(t.oldBelieverCaption)}</div>
    </div>`;
  }

  function renderSummaryBook() {
    const t = tr();
    const chapters = state.atlas.chapters || [];
    els.chapterTicks.innerHTML = chapters.map((ch, idx) =>
      `<button type="button" class="ft-tick-btn${idx === 0 ? ' is-active' : ''}" data-chid="${esc(ch.id)}" title="${esc(pickLang(ch, 'title'))}"></button>`
    ).join('');
    els.chapterTicks.querySelectorAll('[data-chid]').forEach(btn => {
      btn.addEventListener('click', () => {
        const el = document.getElementById(btn.dataset.chid);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });

    let html = `<header class="ft-book-hero"><h1 class="ft-book-title">${esc(t.bookTitle)}</h1><p class="ft-book-subtitle">${esc(t.bookSub)}</p></header>`;
    for (const ch of chapters) {
      const paras = ch[`paragraphs_${state.lang}`] || ch.paragraphs_en || [];
      html += `<section class="ft-chapter" id="${esc(ch.id)}">
        <p class="ft-chapter-kicker">${esc(pickLang(ch, 'kicker'))}</p>
        <h2 class="ft-chapter-title">${esc(pickLang(ch, 'title'))}</h2>
        ${paras.map(p => `<p>${esc(p)}</p>`).join('')}
        ${ch.svgMap ? buildArchivalSvgMap(ch.svgMap) : ''}
        ${ch.figure ? `<figure class="ft-book-fig"><img src="${esc(mediaUrl(ch.figure.src))}" data-src="${esc(ch.figure.src)}" alt="" loading="lazy"><figcaption>${esc(pickLang(ch.figure, 'caption'))}</figcaption></figure>` : ''}
      </section>`;
    }
    els.book.innerHTML = html;
    els.book.querySelectorAll('[data-src]').forEach(img => img.addEventListener('click', () => openViewerBySrc(img.dataset.src)));
  }

  /* ========================================================================
     FLOATING PERSON DOSSIER SHEET (Matches 00:04–00:06)
     ======================================================================== */
  function openDossier(nodeId) {
    const n = state.nodeMap.get(nodeId);
    if (!n) return;
    state.selectedNodeId = nodeId;
    state.dossierTab = 'story';
    renderDossier();
    els.dossier.hidden = false;
    els.dossierBackdrop.hidden = false;
    if (state.view === 'tree' && state.treeLayout === 'fan') renderFanChart();
  }

  function closeDossier() {
    els.dossier.hidden = true;
    els.dossierBackdrop.hidden = true;
    state.selectedNodeId = null;
    if (state.view === 'tree' && state.treeLayout === 'fan') renderFanChart();
  }

  function renderDossier() {
    const n = state.nodeMap.get(state.selectedNodeId);
    if (!n) return;
    const t = tr();

    const tier = n.tier || 'confirmed';
    els.dossierTier.textContent = t.tiers[tier] || tier;
    els.dossierTier.className = `ft-badge tier-${tier}`;
    els.dossierBranch.textContent = t.branches[n.branch] || '';

    if (n.photo) {
      els.dossierAvatarImg.src = mediaUrl(n.photo);
      els.dossierAvatarImg.hidden = false;
      els.dossierAvatarInitials.hidden = true;
    } else {
      els.dossierAvatarImg.hidden = true;
      els.dossierAvatarInitials.hidden = false;
      els.dossierAvatarInitials.textContent = initials(n.name);
    }

    els.dossierName.textContent = n.name;
    const relText = n.component === 'core-vengrovski' || n.component === 'core-bukantas'
      ? `${n.relation || t.relToRoot(n.generation || 0, n.branch)} · ${n.dates || ''}`
      : (n.dates || '');
    els.dossierRelation.textContent = relText.replace(/\s*·\s*$/, '');

    if (n.altNames) {
      els.dossierAlt.textContent = n.altNames;
      els.dossierAlt.hidden = false;
    } else {
      els.dossierAlt.hidden = true;
    }

    // Check matching place for Map shortcut
    const linkedPlace = (state.atlas.places || []).find(p => (p.nodeIds || []).includes(n.id));
    els.dossierShowMap.hidden = !linkedPlace;
    els.dossierShowMap.dataset.pid = linkedPlace ? linkedPlace.id : '';

    els.dossierEvidence.hidden = !state.evidence;

    els.dossierTabs.forEach(tab => tab.classList.toggle('is-active', tab.dataset.dtab === state.dossierTab));

    let body = '';
    if (state.dossierTab === 'story') {
      const paras = String(n.summary || '').split(/\n\n+/).filter(Boolean);
      body += `<div class="ft-dossier-prose">${paras.map(p => `<p>${esc(p)}</p>`).join('')}</div>`;
      const imgs = [];
      if (n.photo) imgs.push({ src: n.photo, caption: n.name });
      for (const im of n.images || []) {
        if (!imgs.some(x => x.src === im.src)) imgs.push(im);
      }
      if (imgs.length) {
        body += `<div class="ft-dossier-section-head"><span>${esc(t.artifactsTitle)}</span><span style="font-family:var(--sans);font-size:12px;color:var(--ink-soft)">${imgs.length}</span></div>`;
        body += `<div class="ft-sheet-thumb-strip">${imgs.map(im => `<button type="button" class="ft-thumb-card" data-src="${esc(im.src)}"><img src="${esc(mediaUrl(im.src))}" alt=""></button>`).join('')}</div>`;
      }
      if (n.facts && n.facts.length) {
        body += `<div class="ft-dossier-section-head"><span>${esc(t.keyFacts)}</span></div>`;
        body += n.facts.map(f => `<div class="ft-fact-row"><div class="ft-fact-label">${esc(f.label)}</div><div class="ft-fact-val">${esc(f.value)}</div></div>`).join('');
      }
    } else if (state.dossierTab === 'family') {
      const adj = state.adj.get(n.id) || [];
      if (!adj.length) {
        body = `<p style="color:var(--ink-muted)">${esc(t.noNotes)}</p>`;
      } else {
        body = adj.map(item => {
          const peer = state.nodeMap.get(item.peerId);
          if (!peer) return '';
          return `<button type="button" class="ft-rel-btn" data-nid="${esc(peer.id)}">
            <div><div class="ft-rel-name">${esc(peer.name)}</div><div class="ft-rel-sub">${esc(item.dir === 'out' && item.edge.kind === 'parent' ? t.childLabel : item.edge.label || item.edge.kind)} · ${esc(peer.dates || '')}</div></div>
            <span style="color:var(--ink-soft)">&rsaquo;</span>
          </button>`;
        }).join('');
      }
    } else if (state.dossierTab === 'sources') {
      if (n.links && n.links.length) {
        body = n.links.map(lk => `<a class="ft-source-link" href="${esc(lk.url)}" target="_blank" rel="noopener noreferrer">${esc(lk.label)} &#8599;</a>`).join('');
      } else {
        body = `<p style="color:var(--ink-muted)">${esc(t.noSources)}</p>`;
      }
    } else {
      body = n.place ? `<div class="ft-fact-row"><div class="ft-fact-label">${esc(t.navPlaces)}</div><div class="ft-fact-val">${esc(n.place)}</div></div>` : '';
      if (n.tagline) body += `<div class="ft-fact-row"><div class="ft-fact-label">Summary</div><div class="ft-fact-val">${esc(n.tagline)}</div></div>`;
      if (!body) body = `<p style="color:var(--ink-muted)">${esc(t.noNotes)}</p>`;
    }

    els.dossierBody.innerHTML = body;
    els.dossierBody.querySelectorAll('[data-src]').forEach(b => b.addEventListener('click', () => openViewerBySrc(b.dataset.src)));
    els.dossierBody.querySelectorAll('[data-nid]').forEach(b => b.addEventListener('click', () => openDossier(b.dataset.nid)));
  }

  /* ========================================================================
     EVIDENCE: "HOW WE REACHED THIS CONCLUSION"
     ======================================================================== */
  function evidenceFigure(st) {
    const marks = (st.marks || []).map((m, i) =>
      `<span class="ft-ev-mark" style="left:${m.x}%;top:${m.y}%;width:${m.w}%;height:${m.h}%"><b>${i + 1}</b></span>`).join('');
    return `<span class="ft-ev-pic"><img src="${esc(mediaUrl(st.src))}" width="${st.w}" height="${st.h}" alt="${esc(pickLang(st, 'title'))}" loading="lazy">${marks}</span>`;
  }

  function renderEvidence() {
    const n = state.nodeMap.get(state.selectedNodeId);
    if (!n || !state.evidence) return;
    const t = tr();
    const p = state.evidence.people[n.id];
    els.evTitle.textContent = t.evTitle;
    els.evName.textContent = n.name;
    els.evClose.setAttribute('aria-label', t.evClose);
    els.evBigClose.setAttribute('aria-label', t.evClose);
    els.evBigIn.setAttribute('aria-label', t.evZoomIn);
    els.evBigOut.setAttribute('aria-label', t.evZoomOut);
    if (!p) {
      const txt = n.tier === 'confirmed' || n.tier === 'context' ? t.evEvent : t.evLead;
      els.evBody.innerHTML = `<div class="ft-ev-end"><h3>${esc(t.evConclusion)}</h3><p>${esc(txt)}</p></div>`;
      return;
    }
    let html = (p.steps || []).map((id, i) => {
      const st = state.evidence.steps[id];
      if (!st) return '';
      const legend = (st.marks || []).map((m, k) => `<li><b>${k + 1}</b><span>${esc(pickLang(m, 'label'))}</span></li>`).join('');
      return `<section class="ft-ev-step">
        <div class="ft-ev-step-top"><span class="ft-ev-num">${esc(t.evStep)} ${i + 1}</span><span class="ft-ev-kind kind-${esc(st.kind)}">${esc(t.evKinds[st.kind] || '')}</span></div>
        <h3>${esc(pickLang(st, 'title'))}</h3>
        <p class="ft-ev-source">${esc(pickLang(st, 'source'))}</p>
        ${st.src ? `<button type="button" class="ft-ev-fig" data-ev="${esc(id)}">${evidenceFigure(st)}<span class="ft-ev-zoom">${esc(t.evEnlarge)}</span></button>` : ''}
        ${legend ? `<ol class="ft-ev-legend">${legend}</ol>` : ''}
        <p>${esc(pickLang(st, 'text'))}</p>
        ${st.link ? `<a class="ft-ev-link" href="${esc(st.link)}" target="_blank" rel="noopener noreferrer">${esc(t.evOriginal)} &#8599;</a>` : ''}
      </section>`;
    }).join('');
    html += `<div class="ft-ev-end"><h3>${esc(t.evConclusion)} <span class="ft-ev-level level-${esc(p.level)}">${esc(t.evLevels[p.level] || '')}</span></h3><p>${esc(pickLang(p, 'conclusion'))}</p>`;
    if (p.names_en) html += `<h4>${esc(t.evNames)}</h4><p>${esc(pickLang(p, 'names'))}</p>`;
    html += '</div>';
    els.evBody.innerHTML = html;
    els.evBody.querySelectorAll('[data-ev]').forEach(b => b.addEventListener('click', () => openEvidenceImage(b.dataset.ev, b)));
  }

  function openEvidence() {
    if (!state.evidence) return;
    renderEvidence();
    els.ev.hidden = false;
    els.evBody.scrollTop = 0;
    els.evClose.focus();
  }

  function closeEvidence() {
    els.ev.hidden = true;
    els.dossierEvidence.focus();
  }

  function setEvidenceZoom(z) {
    const pic = els.evBigScroll.firstElementChild;
    if (!pic) return;
    const sc = els.evBigScroll;
    const cx = (sc.scrollLeft + sc.clientWidth / 2) / sc.scrollWidth;
    const cy = (sc.scrollTop + sc.clientHeight / 2) / sc.scrollHeight;
    state.evZoom = Math.min(6, Math.max(1, z));
    const img = pic.querySelector('img');
    const fit = Math.min(sc.clientWidth / img.getAttribute('width'), sc.clientHeight / img.getAttribute('height'));
    pic.style.width = `${Math.round(img.getAttribute('width') * fit * state.evZoom)}px`;
    sc.scrollLeft = cx * sc.scrollWidth - sc.clientWidth / 2;
    sc.scrollTop = cy * sc.scrollHeight - sc.clientHeight / 2;
  }

  function openEvidenceImage(id, from) {
    const st = state.evidence.steps[id];
    if (!st) return;
    state.evReturn = from;
    els.evBigScroll.innerHTML = evidenceFigure(st);
    els.evBig.hidden = false;
    setEvidenceZoom(1);
    els.evBigClose.focus();
  }

  function closeEvidenceImage() {
    els.evBig.hidden = true;
    els.evBigScroll.innerHTML = '';
    if (state.evReturn && state.evReturn.isConnected) state.evReturn.focus();
    state.evReturn = null;
  }

  /* ========================================================================
     SPOTLIGHT ⌘K SEARCH
     ======================================================================== */
  function openSearch() {
    els.searchModal.hidden = false;
    els.searchInput.value = '';
    renderSearchResults('');
    setTimeout(() => els.searchInput.focus(), 20);
  }
  function closeSearch() { els.searchModal.hidden = true; }

  function renderSearchResults(q) {
    const t = tr();
    const query = q.trim().toLowerCase();
    const results = [];
    const altData = state.dataByLang[state.lang === 'en' ? 'ru' : 'en'];
    const altMap = new Map((altData?.nodes || []).map(x => [x.id, x]));

    for (const n of state.nodeMap.values()) {
      const alt = altMap.get(n.id);
      const hay = `${n.name} ${n.altNames || ''} ${n.dates || ''} ${n.place || ''} ${n.tagline || ''} ${alt ? alt.name + ' ' + (alt.place || '') : ''}`.toLowerCase();
      if (!query || hay.includes(query)) {
        results.push({ kind: 'person', id: n.id, title: n.name, sub: `${n.dates || ''}${n.place ? ' · ' + n.place : ''}` });
      }
    }
    if (query) {
      for (const p of state.atlas.places || []) {
        const hay = `${p.name_en} ${p.name_ru} ${p.region_en} ${p.region_ru} ${p.years}`.toLowerCase();
        if (hay.includes(query)) results.push({ kind: 'place', id: p.id, title: pickLang(p, 'name'), sub: `${pickLang(p, 'region')} · ${p.years}` });
      }
      (state.atlas.artifacts || []).forEach((a, idx) => {
        const hay = `${a.title_en} ${a.title_ru} ${a.date_en} ${a.date_ru}`.toLowerCase();
        if (hay.includes(query)) results.push({ kind: 'artifact', idx, title: pickLang(a, 'title'), sub: pickLang(a, 'date') });
      });
    }

    const shown = results.slice(0, 18);
    if (!shown.length) {
      els.searchResults.innerHTML = `<div style="padding:18px;text-align:center;color:var(--ink-soft)">${esc(t.noResults)}</div>`;
      return;
    }
    els.searchResults.innerHTML = shown.map((r, i) => `
      <button type="button" class="ft-sr-item" data-ridx="${i}">
        <div><div class="ft-sr-title">${esc(r.title)}</div><div class="ft-sr-sub">${esc(r.sub)}</div></div>
        <span class="ft-sr-kind">${esc(t.srKinds[r.kind] || r.kind)}</span>
      </button>
    `).join('');
    els.searchResults.querySelectorAll('[data-ridx]').forEach(btn => {
      btn.addEventListener('click', () => {
        const r = shown[Number(btn.dataset.ridx)];
        closeSearch();
        if (r.kind === 'person') openDossier(r.id);
        else if (r.kind === 'place') { setView('places'); openPlaceSheet(r.id); }
        else if (r.kind === 'artifact') openViewer(r.idx);
      });
    });
  }

  /* ========================================================================
     VIEW SWITCHING & LANGUAGE SWITCHING
     ======================================================================== */
  function closePopovers() {
    els.familyMenu.hidden = true;
    els.genMenu.hidden = true;
    els.layoutMenu.hidden = true;
    els.eraMenu.hidden = true;
  }

  function setView(viewName) {
    state.view = viewName;
    closePopovers();
    for (const [k, el] of Object.entries(els.views)) {
      el.hidden = k !== viewName;
      el.classList.toggle('is-active', k === viewName);
    }
    els.navBtns.forEach(b => {
      const act = b.dataset.view === viewName;
      b.classList.toggle('is-active', act);
      b.setAttribute('aria-selected', String(act));
    });
    els.ctrlTree.hidden = viewName !== 'tree';
    els.ctrlPlaces.hidden = viewName !== 'places';
    els.ctrlSummary.hidden = viewName !== 'summary';
    updateTopSubmode();

    if (viewName === 'tree') renderTreeView();
    else if (viewName === 'artifacts') renderArtifacts();
    else if (viewName === 'timeline') renderTimeline();
    else if (viewName === 'places') initOrUpdateMap();
    else if (viewName === 'summary') renderSummaryBook();
  }

  async function setLanguage(lang) {
    if (lang !== 'en' && lang !== 'ru') return;
    state.lang = lang;
    try { localStorage.setItem('ft_lang', lang); } catch {}
    try {
      const u = new URL(window.location.href);
      u.searchParams.set('lang', lang);
      window.history.replaceState({}, '', u.toString());
    } catch {}

    if (!state.dataByLang[lang]) {
      const res = await fetch(lang === 'ru' ? URL_RU : URL_EN);
      state.dataByLang[lang] = await res.json();
    }
    ingestLangData(state.dataByLang[lang]);
    syncChromeLabels();
    setView(state.view);
    if (state.selectedNodeId) renderDossier();
    if (!els.ev.hidden) renderEvidence();
    if (!els.placeSheet.hidden && state.selectedPlaceId) openPlaceSheet(state.selectedPlaceId);
    if (!els.viewer.hidden && state.viewerIndex >= 0) renderViewer();
  }

  /* ========================================================================
     WIRE EVENTS & INTERACTIONS
     ======================================================================== */
  function bindEvents() {
    // Bottom 5-view navigation
    els.navBtns.forEach(b => b.addEventListener('click', () => setView(b.dataset.view)));

    // Language toggle
    els.btnLangEn.addEventListener('click', () => setLanguage('en'));
    els.btnLangRu.addEventListener('click', () => setLanguage('ru'));

    // Top-left Family Tree switcher dropdown
    els.familyBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const willOpen = els.familyMenu.hidden;
      closePopovers();
      els.familyMenu.hidden = !willOpen;
    });
    els.familyMenu.querySelectorAll('[data-tree]').forEach(btn => {
      btn.addEventListener('click', () => {
        const val = btn.dataset.tree;
        els.familyMenu.querySelectorAll('[data-tree]').forEach(x => x.classList.toggle('is-selected', x === btn));
        if (val === 'wildcards') {
          state.treeLayout = 'wildcards';
        } else {
          state.activeTree = val;
          if (state.treeLayout === 'wildcards') state.treeLayout = 'fan';
          state.fanZoom = 1; state.fanTx = 0; state.fanTy = 0;
        }
        closePopovers();
        syncChromeLabels();
        setView('tree');
      });
    });

    // Top-center submode pill (Gallery/Index or Stories/All events)
    els.submodeA.addEventListener('click', () => {
      if (state.view === 'artifacts') { state.artMode = 'gallery'; updateTopSubmode(); renderArtifacts(); }
      else if (state.view === 'timeline') { state.tlMode = 'stories'; updateTopSubmode(); renderTimeline(); }
    });
    els.submodeB.addEventListener('click', () => {
      if (state.view === 'artifacts') { state.artMode = 'index'; updateTopSubmode(); renderArtifacts(); }
      else if (state.view === 'timeline') { state.tlMode = 'all'; updateTopSubmode(); renderTimeline(); }
    });

    // Pedigree scope toggle
    document.getElementById('btn-scope-direct').addEventListener('click', (e) => {
      state.pedScope = 'direct';
      e.target.classList.add('is-active');
      document.getElementById('btn-scope-all').classList.remove('is-active');
      renderPedigree();
    });
    document.getElementById('btn-scope-all').addEventListener('click', (e) => {
      state.pedScope = 'all';
      e.target.classList.add('is-active');
      document.getElementById('btn-scope-direct').classList.remove('is-active');
      renderPedigree();
    });

    // Bottom-right Tree dropdowns & zoom
    els.genBtn.addEventListener('click', (e) => { e.stopPropagation(); const o = els.genMenu.hidden; closePopovers(); els.genMenu.hidden = !o; });
    els.genMenu.querySelectorAll('[data-gen]').forEach(b => b.addEventListener('click', () => {
      state.maxGens = Number(b.dataset.gen);
      closePopovers();
      syncChromeLabels();
      if (state.treeLayout === 'fan') renderFanChart();
    }));

    els.layoutBtn.addEventListener('click', (e) => { e.stopPropagation(); const o = els.layoutMenu.hidden; closePopovers(); els.layoutMenu.hidden = !o; });
    els.layoutMenu.querySelectorAll('[data-layout]').forEach(b => b.addEventListener('click', () => {
      state.treeLayout = b.dataset.layout;
      els.layoutMenu.querySelectorAll('[data-layout]').forEach(x => x.classList.toggle('is-selected', x === b));
      closePopovers();
      syncChromeLabels();
      renderTreeView();
    }));

    els.zoomIn.addEventListener('click', () => { state.fanZoom = Math.min(3.5, Number((state.fanZoom * 1.2).toFixed(2))); applyFanTransform(); });
    els.zoomOut.addEventListener('click', () => { state.fanZoom = Math.max(0.55, Number((state.fanZoom / 1.2).toFixed(2))); applyFanTransform(); });
    els.zoomReadout.addEventListener('click', () => { state.fanZoom = 1; state.fanTx = 0; state.fanTy = 0; applyFanTransform(); });
    els.recenter.addEventListener('click', () => { state.fanZoom = 1; state.fanTx = 0; state.fanTy = 0; applyFanTransform(); });

    // Fan chart pan & wheel zoom
    let dragging = false, sx = 0, sy = 0, stx = 0, sty = 0;
    els.fanStage.addEventListener('mousedown', (e) => {
      if (e.target.closest('[data-node-id]')) return;
      dragging = true; sx = e.clientX; sy = e.clientY; stx = state.fanTx; sty = state.fanTy;
      els.fanStage.classList.add('is-dragging');
    });
    window.addEventListener('mousemove', (e) => {
      if (!dragging) return;
      state.fanTx = stx + (e.clientX - sx);
      state.fanTy = sty + (e.clientY - sy);
      applyFanTransform();
    });
    window.addEventListener('mouseup', () => {
      dragging = false;
      els.fanStage.classList.remove('is-dragging');
    });
    els.fanStage.addEventListener('wheel', (e) => {
      e.preventDefault();
      const factor = e.deltaY < 0 ? 1.09 : 0.92;
      state.fanZoom = Math.max(0.55, Math.min(3.8, Number((state.fanZoom * factor).toFixed(3))));
      applyFanTransform();
    }, { passive: false });

    // Places controls
    els.eraBtn.addEventListener('click', (e) => { e.stopPropagation(); const o = els.eraMenu.hidden; closePopovers(); els.eraMenu.hidden = !o; });
    els.eraMenu.querySelectorAll('[data-era]').forEach(b => b.addEventListener('click', () => {
      state.mapEra = b.dataset.era;
      closePopovers();
      syncChromeLabels();
      initOrUpdateMap();
    }));
    els.mapIn.addEventListener('click', () => state.leafletMap && state.leafletMap.zoomIn());
    els.mapOut.addEventListener('click', () => state.leafletMap && state.leafletMap.zoomOut());
    els.mapFit.addEventListener('click', () => state.leafletMap && state.leafletMap.setView([54.95, 25.75], 7));
    els.placeClose.addEventListener('click', () => { els.placeSheet.hidden = true; state.selectedPlaceId = null; });
    els.placeFilter.addEventListener('input', () => {
      const p = (state.atlas.places || []).find(x => x.id === state.selectedPlaceId);
      if (p) renderPlaceList((p.nodeIds || []).map(id => state.nodeMap.get(id)).filter(Boolean));
    });

    // Print book
    els.printBook.addEventListener('click', () => window.print());

    // Dossier controls
    els.dossierClose.addEventListener('click', closeDossier);
    els.dossierBackdrop.addEventListener('click', closeDossier);
    els.dossierTabs.forEach(tab => tab.addEventListener('click', () => {
      state.dossierTab = tab.dataset.dtab;
      renderDossier();
    }));
    els.dossierAvatarBtn.addEventListener('click', () => {
      const n = state.nodeMap.get(state.selectedNodeId);
      if (n && n.photo) openViewerBySrc(n.photo);
    });
    els.dossierShowTree.addEventListener('click', () => {
      const n = state.nodeMap.get(state.selectedNodeId);
      if (!n) return;
      if (n.component === 'core-vengrovski' || n.component === 'core-bukantas') {
        state.activeTree = n.component;
        state.treeLayout = 'fan';
      } else {
        state.treeLayout = 'wildcards';
        state.wcFilter = n.component;
      }
      syncChromeLabels();
      setView('tree');
    });
    els.dossierShowMap.addEventListener('click', () => {
      const pid = els.dossierShowMap.dataset.pid;
      if (!pid) return;
      closeDossier();
      setView('places');
      openPlaceSheet(pid);
    });

    // Dark-Room Artifact Viewer controls
    els.viewerClose.addEventListener('click', closeViewer);
    els.viewerPrev.addEventListener('click', () => openViewer(state.viewerIndex - 1));
    els.viewerNext.addEventListener('click', () => openViewer(state.viewerIndex + 1));
    els.vzoomIn.addEventListener('click', () => { state.viewerZoom = Math.min(4.5, Number((state.viewerZoom * 1.25).toFixed(2))); applyViewerTransform(); });
    els.vzoomOut.addEventListener('click', () => { state.viewerZoom = Math.max(0.8, Number((state.viewerZoom / 1.25).toFixed(2))); applyViewerTransform(); });
    els.vzoomReset.addEventListener('click', () => { state.viewerZoom = 1; state.viewerPanX = 0; state.viewerPanY = 0; applyViewerTransform(); });

    // Drag inside viewer when zoomed
    let vDrag = false, vsx = 0, vsy = 0, vpx = 0, vpy = 0;
    els.viewerCanvas.addEventListener('mousedown', (e) => {
      if (e.target.closest('button')) return;
      vDrag = true; vsx = e.clientX; vsy = e.clientY; vpx = state.viewerPanX; vpy = state.viewerPanY;
      els.viewerImgWrap.classList.add('no-transition');
      els.viewerCanvas.classList.add('is-dragging');
    });
    window.addEventListener('mousemove', (e) => {
      if (!vDrag) return;
      state.viewerPanX = vpx + (e.clientX - vsx);
      state.viewerPanY = vpy + (e.clientY - vsy);
      applyViewerTransform();
    });
    window.addEventListener('mouseup', () => {
      if (!vDrag) return;
      vDrag = false;
      els.viewerImgWrap.classList.remove('no-transition');
      els.viewerCanvas.classList.remove('is-dragging');
    });

    // Spotlight Search
    els.searchTrigger.addEventListener('click', openSearch);
    els.searchBackdrop.addEventListener('click', closeSearch);
    els.searchClose.addEventListener('click', closeSearch);
    els.dossierEvidence.addEventListener('click', openEvidence);
    els.evClose.addEventListener('click', closeEvidence);
    els.ev.addEventListener('click', (e) => { if (e.target === els.ev) closeEvidence(); });
    els.evBigClose.addEventListener('click', closeEvidenceImage);
    els.evBigIn.addEventListener('click', () => setEvidenceZoom(state.evZoom * 1.5));
    els.evBigOut.addEventListener('click', () => setEvidenceZoom(state.evZoom / 1.5));

    els.searchInput.addEventListener('input', () => renderSearchResults(els.searchInput.value));

    // Close popovers on outside click
    document.addEventListener('click', (e) => {
      if (!e.target.closest('.ft-dropdown-wrap')) closePopovers();
    });

    // Keyboard shortcuts (⌘K / /, Esc, Arrows)
    document.addEventListener('keydown', (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        openSearch();
        return;
      }
      if (e.key === 'Escape') {
        if (!els.evBig.hidden) closeEvidenceImage();
        else if (!els.ev.hidden) closeEvidence();
        else if (!els.viewer.hidden) closeViewer();
        else if (!els.searchModal.hidden) closeSearch();
        else if (!els.dossier.hidden) closeDossier();
        else closePopovers();
        return;
      }
      if (!els.viewer.hidden) {
        if (e.key === 'ArrowLeft') openViewer(state.viewerIndex - 1);
        else if (e.key === 'ArrowRight') openViewer(state.viewerIndex + 1);
      }
    });

    window.addEventListener('resize', () => {
      if (state.view === 'tree' && state.treeLayout === 'fan') renderFanChart();
    });
  }

  /* ---------- Bootstrap ---------- */
  async function init() {
    bindEvents();
    els.loadingText.textContent = tr().loading;
    try {
      const [enRes, ruRes, atlasRes] = await Promise.all([
        fetch(URL_EN),
        fetch(URL_RU),
        fetch(URL_ATLAS)
      ]);
      state.dataByLang.en = await enRes.json();
      state.dataByLang.ru = await ruRes.json();
      state.atlas = await atlasRes.json();
      ingestLangData(state.dataByLang[state.lang]);
      syncChromeLabels();
      els.loading.hidden = true;
      setView('tree');
      try {
        const evRes = await fetch(URL_EVIDENCE);
        if (evRes.ok) state.evidence = await evRes.json();
        if (state.selectedNodeId) renderDossier();
      } catch {}
    } catch (err) {
      els.loadingText.textContent = 'Could not load family archive: ' + err.message;
    }
  }

  init();
})();
