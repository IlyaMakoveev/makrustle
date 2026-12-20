/* ==========================================================
   PORTFOLIO · MakRustle (Маковеев Илья)
   app.js — Interactive Logic, Finder Cases & Multi-language
   ========================================================== */

'use strict';

const PORTFOLIO_DATA = {
  ru: {
    name: "Маковеев Илья",
    role: "Графический дизайнер",
    bio: "Создаю понятные визуальные коммуникации для бизнеса, событий и целевой аудитории — не только эстетичные, но и решающие задачи заказчика. Использую AI-инструменты для автоматизации и ускорения дизайн-процессов. Есть опыт в UI/UX, веб-, моушен-дизайне, айдентике.",
    navAbout: "Обо мне",
    navCases: "Кейсы",
    navContacts: "Контакты",
    menuFile: "Файл",
    menuEdit: "Правка",
    menuView: "Вид",
    menuGo: "Переход",
    viewIcons: "значки",
    viewList: "список",
    viewCols: "колонки",
    caseBadge: "ФЛАГМАНСКИЙ КЕЙС",
    caseTitle: "САЛЮТ ВЕРА",
    caseSub: "Комплексный брендинг и стратегия · 2024",
    caseTagline: "Брендинг / Манифест / Мерч",
    roleLabel: "Роль:",
    roleVal: "Lead Communication Designer",
    yearLabel: "Год:",
    yearVal: "2024",
    caseDesc: "Масштабный коммуникационный проект, исследующий смысловое ядро веры и надежды через плотную конструктивистскую типографику, тиражную графику и авторский текстильный дроп.",
    tasksLabel: "Задачи:",
    tasks: [
      "Смысловая платформа и визуальный манифест",
      "Модульная плакатная акциденция и кириллица",
      "Линейка мерча (шелкография, крой, этикетки)",
      "Цифровая коммуникация и оформление релизов"
    ],
    openCaseBtn: "Смотреть кейс на Dprofile ↗",
    contactsTitle: "КОНТАКТЫ & СВЯЗЬ",
    contactsSub: "Доступен для проектов и коллабораций",
    copySuccess: "Ссылка профиля скопирована ✓",
    finderRootTitle: "Кейсы",
    searchPlaceholder: "Поиск",
    filterAll: "Все",
    filterCases: "Кейсы",
    filterFolders: "Папки",
    groupToggleTitle: "Группировка по типу",
    emptyFolder: "Ничего не найдено",
    itemsCount: "объект(ов)",
    colName: "Имя",
    colKind: "Тип",
    colYear: "Год",
    kindCase: "Приложение (Кейс)",
    kindFolder: "Папка",
    kindImage: "Изображение",
    kindScreen: "Запись экрана",
    kindDoc: "Документ",
    backToCases: "← Назад к кейсам",
    galleryTitle: "Материалы и экраны",
    openExternal: "Открыть ссылку ↗"
  },
  en: {
    name: "Ilya Makoveev",
    role: "Graphic Designer",
    bio: "I create clear visual communications for business, events, and target audiences — aesthetic and effective. Leveraging AI tools for workflow automation. Background in UI/UX, web, motion design, and brand identity.",
    navAbout: "About me",
    navCases: "Cases",
    navContacts: "Contacts",
    menuFile: "File",
    menuEdit: "Edit",
    menuView: "View",
    menuGo: "Go",
    viewIcons: "icons",
    viewList: "list",
    viewCols: "columns",
    caseBadge: "FLAGSHIP CASE",
    caseTitle: "SALUT VERA",
    caseSub: "Comprehensive branding & strategy · 2024",
    caseTagline: "Branding / Manifesto / Merch",
    roleLabel: "Role:",
    roleVal: "Lead Communication Designer",
    yearLabel: "Year:",
    yearVal: "2024",
    caseDesc: "A large-scale communication project exploring core themes of faith and hope through tight constructivist typography, print graphics, and custom apparel drop.",
    tasksLabel: "Tasks:",
    tasks: [
      "Core messaging platform & visual manifesto",
      "Modular poster typography & Cyrillic lettering",
      "Merch line (screen printing, cut & sew, labels)",
      "Digital communications & release packaging"
    ],
    openCaseBtn: "View case on Dprofile ↗",
    contactsTitle: "CONTACTS & REACH",
    contactsSub: "Open for freelance projects and collaborations",
    copySuccess: "Profile link copied ✓",
    finderRootTitle: "Cases",
    searchPlaceholder: "Search",
    filterAll: "All",
    filterCases: "Cases",
    filterFolders: "Folders",
    groupToggleTitle: "Group by kind",
    emptyFolder: "No items found",
    itemsCount: "item(s)",
    colName: "Name",
    colKind: "Kind",
    colYear: "Year",
    kindCase: "Application (Case)",
    kindFolder: "Folder",
    kindImage: "Image",
    kindScreen: "Screen Recording",
    kindDoc: "Document",
    backToCases: "← Back to Cases",
    galleryTitle: "Assets & Screens",
    openExternal: "Open link ↗"
  }
};

let currentLang = 'ru';
let currentTab = 'cases'; // 'cases' | 'about'

const finderState = {
  history: [{ view: 'root' }],
  historyIndex: 0,
  viewMode: 'icons', // 'icons' | 'list' | 'columns'
  filterType: 'all', // 'all' | 'case' | 'folder'
  grouped: false,
  searchQuery: '',
  selectedId: null,
  columnsPreviewItem: null
};

const quickLookState = {
  open: false,
  items: [],
  index: 0
};

function t(val) {
  if (val && typeof val === 'object' && !Array.isArray(val)) {
    return val[currentLang] ?? val.ru ?? val.en ?? '';
  }
  return val ?? '';
}

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function formatFinderName(name, maxLen = 25) {
  const str = String(name || '');
  if (str.length <= maxLen) return str;
  const keepStart = Math.ceil((maxLen - 1) * 0.6);
  const keepEnd = Math.floor((maxLen - 1) * 0.4);
  return str.slice(0, keepStart) + '…' + str.slice(str.length - keepEnd);
}

/* ============================================================
   LOADER
   ============================================================ */
function runLoader() {
  const fill = document.getElementById('progress-fill');
  const percentEl = document.getElementById('progress-percent');
  let p = 0;

  const interval = setInterval(() => {
    p += Math.floor(Math.random() * 12) + 6;
    if (p >= 100) {
      p = 100;
      clearInterval(interval);
      setTimeout(finishLoader, 180);
    }
    fill.style.width = p + '%';
    percentEl.textContent = p + '%';
  }, 40);
}

function finishLoader() {
  const loader = document.getElementById('loader-screen');
  const app = document.getElementById('app-container');
  if (loader) loader.classList.add('hidden');
  if (app) app.classList.add('visible');
}

/* ============================================================
   FINDER TREE & ICON HELPERS
   ============================================================ */
function getRootItems() {
  return Array.isArray(window.CASES_ITEMS) ? window.CASES_ITEMS : [];
}

function findNodeWithParents(id, list = getRootItems(), parents = []) {
  for (const item of list) {
    if (item.id === id) {
      return { item, parents };
    }
    if (item.type === 'folder' && Array.isArray(item.items)) {
      const found = findNodeWithParents(id, item.items, [...parents, item]);
      if (found) return found;
    }
  }
  return null;
}

function getCurrentRoute() {
  return finderState.history[finderState.historyIndex] || { view: 'root' };
}

function openFinderRoute(route) {
  const curr = getCurrentRoute();
  if (
    curr.view === route.view &&
    curr.folderId === route.folderId &&
    curr.caseId === route.caseId
  ) {
    return;
  }
  finderState.history = finderState.history.slice(0, finderState.historyIndex + 1);
  finderState.history.push(route);
  finderState.historyIndex = finderState.history.length - 1;
  finderState.selectedId = null;
  finderState.columnsPreviewItem = null;
  renderContent();
}

function finderBack() {
  if (finderState.historyIndex > 0) {
    finderState.historyIndex -= 1;
    finderState.selectedId = null;
    renderContent();
  }
}

function finderForward() {
  if (finderState.historyIndex < finderState.history.length - 1) {
    finderState.historyIndex += 1;
    finderState.selectedId = null;
    renderContent();
  }
}

function renderMacosAppIcon(item) {
  const icon = item.icon || {};
  const bg = icon.gradient || 'linear-gradient(160deg, #2D2D34 0%, #16161A 100%)';
  let inner = '';
  if (icon.image) {
    const pad = icon.imagePadding ?? '10px';
    const fit = icon.fit || 'contain';
    inner = `<img src="${escapeHtml(icon.image)}" alt="${escapeHtml(t(item.title))}" style="padding:${pad};object-fit:${fit};">`;
  } else if (icon.svg) {
    inner = icon.svg;
  } else {
    const short = escapeHtml(t(item.title).slice(0, 2).toUpperCase());
    inner = `<span style="font-size:20px;font-weight:800;color:#FFF;">${short}</span>`;
  }
  return `<div class="macos-app-icon" style="background:${bg};">${inner}</div>`;
}

function renderMacosFolderIcon(tint = 'silver') {
  const palettes = {
    silver: { back: '#6E6E74', top: '#A8A8AE', mid: '#808086', bot: '#5C5C62' },
    blue:   { back: '#2466BA', top: '#78B9FF', mid: '#4895F0', bot: '#296CC2' },
    crimson:{ back: '#B31922', top: '#FF4E56', mid: '#DF252E', bot: '#A8151D' }
  };
  const p = palettes[tint] || palettes.silver;
  const uid = 'fgrad_' + Math.random().toString(36).slice(2, 8);
  return `
    <svg class="macos-folder-icon" viewBox="0 0 80 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="${uid}" x1="40" y1="14" x2="40" y2="60" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="${p.top}"/>
          <stop offset="48%" stop-color="${p.mid}"/>
          <stop offset="100%" stop-color="${p.bot}"/>
        </linearGradient>
      </defs>
      <path d="M5 10C5 6.68629 7.68629 4 11 4H27.2C29.05 4 30.8 4.85 31.95 6.3L34.7 9.8C35.25 10.5 36.1 10.9 37 10.9H69C72.3137 10.9 75 13.5863 75 16.9V53C75 56.3137 72.3137 59 69 59H11C7.68629 59 5 56.3137 5 53V10Z" fill="${p.back}"/>
      <rect x="9" y="12.5" width="62" height="6" rx="2" fill="rgba(255,255,255,0.82)"/>
      <rect x="5" y="15.5" width="70" height="44" rx="6" fill="url(#${uid})"/>
      <path d="M11 16H69C72.0376 16 74.5 18.4624 74.5 21.5V22.2C74.5 19.3 72.1 17 69.2 17H10.8C7.9 17 5.5 19.3 5.5 22.2V21.5C5.5 18.4624 7.96243 16 11 16Z" fill="rgba(255,255,255,0.28)"/>
    </svg>
  `;
}

function renderScreenMockup(variant) {
  const accentColor = variant === 'type-study' ? '#E63946' : '#2F80ED';
  return `
    <div class="macos-file-thumb macos-file-screen">
      <div class="screen-mock-bar">
        <span></span><span></span><span></span>
        <a href="https://t.me/makrustle" target="_blank" class="contact-card" onclick="openCV(event)">
        <span class="contact-icon">
          <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
            <polyline points="14 2 14 8 20 8"/>
            <line x1="16" y1="13" x2="8" y2="13"/>
            <line x1="16" y1="17" x2="8" y2="17"/>
          </svg>
        </span>
        <span class="contact-info">
          <span class="contact-label">${isRu ? 'Резюме (CV)' : 'Resume (CV)'}</span>
          <span class="contact-value">CV (.pdf)</span>
        </span>
        <span class="contact-arrow">↗</span>
      </a>
    </div>
      <div class="screen-mock-grid">
        <div class="screen-mock-side"></div>
        <div class="screen-mock-main">
          <div class="screen-mock-line accent" style="background:${accentColor};"></div>
          <div class="screen-mock-line"></div>
          <div class="screen-mock-line" style="width:72%;"></div>
          <a href="https://t.me/makrustle" target="_blank" class="contact-card" onclick="openCV(event)">
        <span class="contact-icon">
          <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
            <polyline points="14 2 14 8 20 8"/>
            <line x1="16" y1="13" x2="8" y2="13"/>
            <line x1="16" y1="17" x2="8" y2="17"/>
          </svg>
        </span>
        <span class="contact-info">
          <span class="contact-label">${isRu ? 'Резюме (CV)' : 'Resume (CV)'}</span>
          <span class="contact-value">CV (.pdf)</span>
        </span>
        <span class="contact-arrow">↗</span>
      </a>
    </div>
        <a href="https://t.me/makrustle" target="_blank" class="contact-card" onclick="openCV(event)">
        <span class="contact-icon">
          <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
            <polyline points="14 2 14 8 20 8"/>
            <line x1="16" y1="13" x2="8" y2="13"/>
            <line x1="16" y1="17" x2="8" y2="17"/>
          </svg>
        </span>
        <span class="contact-info">
          <span class="contact-label">${isRu ? 'Резюме (CV)' : 'Resume (CV)'}</span>
          <span class="contact-value">CV (.pdf)</span>
        </span>
        <span class="contact-arrow">↗</span>
      </a>
    </div>
      <a href="https://t.me/makrustle" target="_blank" class="contact-card" onclick="openCV(event)">
        <span class="contact-icon">
          <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
            <polyline points="14 2 14 8 20 8"/>
            <line x1="16" y1="13" x2="8" y2="13"/>
            <line x1="16" y1="17" x2="8" y2="17"/>
          </svg>
        </span>
        <span class="contact-info">
          <span class="contact-label">${isRu ? 'Резюме (CV)' : 'Resume (CV)'}</span>
          <span class="contact-value">CV (.pdf)</span>
        </span>
        <span class="contact-arrow">↗</span>
      </a>
    </div>
  `;
}

function renderItemIcon(item) {
  if (item.type === 'case') {
    return renderMacosAppIcon(item);
  }
  if (item.type === 'folder') {
    return renderMacosFolderIcon(item.tint || 'silver');
  }
  if (item.type === 'screen') {
    return renderScreenMockup(item.previewVariant);
  }
  if (item.type === 'image') {
    return `<img class="macos-file-thumb macos-file-img" src="${escapeHtml(item.src)}" alt="${escapeHtml(item.name)}" loading="lazy">`;
  }
  // doc
  const ext = escapeHtml(item.ext || 'TXT');
  return `
    <div class="macos-file-thumb macos-file-doc">
      <div class="doc-lines"><span></span><span></span><span></span></div>
      <span class="doc-ext-badge">${ext}</span>
      <a href="https://t.me/makrustle" target="_blank" class="contact-card" onclick="openCV(event)">
        <span class="contact-icon">
          <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
            <polyline points="14 2 14 8 20 8"/>
            <line x1="16" y1="13" x2="8" y2="13"/>
            <line x1="16" y1="17" x2="8" y2="17"/>
          </svg>
        </span>
        <span class="contact-info">
          <span class="contact-label">${isRu ? 'Резюме (CV)' : 'Resume (CV)'}</span>
          <span class="contact-value">CV (.pdf)</span>
        </span>
        <span class="contact-arrow">↗</span>
      </a>
    </div>
  `;
}

function getItemLabel(item) {
  return item.type === 'case' || item.type === 'folder' ? t(item.title) : (item.name || '');
}

function getItemKindLabel(item) {
  const d = PORTFOLIO_DATA[currentLang];
  if (item.type === 'case') return d.kindCase;
  if (item.type === 'folder') return d.kindFolder;
  if (item.type === 'screen') return d.kindScreen;
  if (item.type === 'image') return d.kindImage;
  return d.kindDoc;
}

/* ============================================================
   FINDER INTERACTIONS & QUICK LOOK
   ============================================================ */
function getActiveFolderItems() {
  const route = getCurrentRoute();
  let raw = [];
  if (route.view === 'root') {
    raw = getRootItems();
  } else if (route.view === 'folder') {
    const found = findNodeWithParents(route.folderId);
    raw = found && Array.isArray(found.item.items) ? found.item.items : [];
  }
  const q = finderState.searchQuery.trim().toLowerCase();
  return raw.filter(item => {
    if (route.view === 'root' && finderState.filterType !== 'all' && item.type !== finderState.filterType) {
      return false;
    }
    if (!q) return true;
    const label = getItemLabel(item).toLowerCase();
    const sub = t(item.subtitle || item.caption || '').toLowerCase();
    return label.includes(q) || sub.includes(q);
  });
}

function handleFinderItemClick(id, event) {
  if (event) event.stopPropagation();
  const found = findNodeWithParents(id);
  if (!found) return;
  const item = found.item;
  finderState.selectedId = id;

  if (item.type === 'case') {
    if (item.externalUrl && !item.externalUrl.startsWith('http')) {
      openFinderRoute({ view: 'case', caseId: item.id });
    } else if (item.externalUrl) {
      window.open(item.externalUrl, '_blank');
    } else if (Array.isArray(item.gallery) && item.gallery.length) {
      openCaseGalleryQuickLook(item.id, 0);
    }
    return;
  }
  if (item.type === 'folder') {
    openFinderRoute({ view: 'folder', folderId: item.id });
    return;
  }

  // File -> open Quick Look with sibling files in current folder
  const siblings = getActiveFolderItems().filter(
    x => x.type === 'image' || x.type === 'screen' || x.type === 'doc'
  );
  const idx = siblings.findIndex(x => x.id === id);
  openQuickLook(siblings.length ? siblings : [item], Math.max(0, idx));
}

function openCaseGalleryQuickLook(caseId, index) {
  const found = findNodeWithParents(caseId);
  if (!found || !Array.isArray(found.item.gallery)) return;
  const qlItems = found.item.gallery.map((g, i) => ({
    id: `${caseId}-g-${i}`,
    type: 'image',
    name: g.title || `${t(found.item.title)} #${i + 1}`,
    src: g.src,
    caption: g.caption,
    meta: t(found.item.title)
  }));
  openQuickLook(qlItems, index);
}

function openQuickLook(items, index = 0) {
  if (!items || !items.length) return;
  quickLookState.open = true;
  quickLookState.items = items;
  quickLookState.index = Math.max(0, Math.min(index, items.length - 1));
  renderQuickLook();
  document.getElementById('quicklook-modal').classList.add('open');
}

function closeQuickLook() {
  quickLookState.open = false;
  document.getElementById('quicklook-modal').classList.remove('open');
}

function stepQuickLook(delta) {
  const next = quickLookState.index + delta;
  if (next < 0 || next >= quickLookState.items.length) return;
  quickLookState.index = next;
  renderQuickLook();
}

function renderQuickLook() {
  const item = quickLookState.items[quickLookState.index];
  if (!item) return;

  const titleEl = document.getElementById('ql-title');
  const counterEl = document.getElementById('ql-counter');
  const prevBtn = document.getElementById('ql-prev-btn');
  const nextBtn = document.getElementById('ql-next-btn');
  const bodyEl = document.getElementById('ql-body');
  const footerEl = document.getElementById('ql-footer');

  const label = getItemLabel(item);
  titleEl.textContent = label;
  counterEl.textContent = `${quickLookState.index + 1} / ${quickLookState.items.length}`;
  prevBtn.disabled = quickLookState.index <= 0;
  nextBtn.disabled = quickLookState.index >= quickLookState.items.length - 1;

  if (item.type === 'image') {
    bodyEl.innerHTML = `<img class="ql-image" src="${escapeHtml(item.src)}" alt="${escapeHtml(label)}">`;
  } else if (item.type === 'doc') {
    bodyEl.innerHTML = `<div class="ql-doc-preview">${escapeHtml(t(item.textContent || ''))}</div>`;
  } else {
    // screen recording preview
    const accent = item.previewVariant === 'type-study' ? '#E63946' : '#2F80ED';
    bodyEl.innerHTML = `
      <div class="ql-screen-preview">
        <div style="display:flex;align-items:center;justify-content:space-between;color:#8E8E96;font-size:11px;">
          <span>● REC PREVIEW</span>
          <span>${escapeHtml(item.meta || '')}</span>
          <a href="https://t.me/makrustle" target="_blank" class="contact-card" onclick="openCV(event)">
        <span class="contact-icon">
          <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
            <polyline points="14 2 14 8 20 8"/>
            <line x1="16" y1="13" x2="8" y2="13"/>
            <line x1="16" y1="17" x2="8" y2="17"/>
          </svg>
        </span>
        <span class="contact-info">
          <span class="contact-label">${isRu ? 'Резюме (CV)' : 'Resume (CV)'}</span>
          <span class="contact-value">CV (.pdf)</span>
        </span>
        <span class="contact-arrow">↗</span>
      </a>
    </div>
        <div style="flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;text-align:center;">
          <div style="width:52px;height:52px;border-radius:50%;background:${accent};display:flex;align-items:center;justify-content:center;color:#FFF;font-size:18px;box-shadow:0 8px 24px rgba(0,0,0,0.45);">▶</div>
          <div style="font-size:14px;font-weight:700;color:#F0F0F5;">${escapeHtml(label)}</div>
          <div style="font-size:11.5px;color:#9E9EA6;max-width:420px;">${escapeHtml(t(item.caption || ''))}</div>
          <a href="https://t.me/makrustle" target="_blank" class="contact-card" onclick="openCV(event)">
        <span class="contact-icon">
          <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
            <polyline points="14 2 14 8 20 8"/>
            <line x1="16" y1="13" x2="8" y2="13"/>
            <line x1="16" y1="17" x2="8" y2="17"/>
          </svg>
        </span>
        <span class="contact-info">
          <span class="contact-label">${isRu ? 'Резюме (CV)' : 'Resume (CV)'}</span>
          <span class="contact-value">CV (.pdf)</span>
        </span>
        <span class="contact-arrow">↗</span>
      </a>
    </div>
        <div style="height:4px;background:#2A2A30;border-radius:999px;overflow:hidden;">
          <div style="width:38%;height:100%;background:${accent};"></div>
          <a href="https://t.me/makrustle" target="_blank" class="contact-card" onclick="openCV(event)">
        <span class="contact-icon">
          <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
            <polyline points="14 2 14 8 20 8"/>
            <line x1="16" y1="13" x2="8" y2="13"/>
            <line x1="16" y1="17" x2="8" y2="17"/>
          </svg>
        </span>
        <span class="contact-info">
          <span class="contact-label">${isRu ? 'Резюме (CV)' : 'Resume (CV)'}</span>
          <span class="contact-value">CV (.pdf)</span>
        </span>
        <span class="contact-arrow">↗</span>
      </a>
    </div>
        <a href="https://t.me/makrustle" target="_blank" class="contact-card" onclick="openCV(event)">
        <span class="contact-icon">
          <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
            <polyline points="14 2 14 8 20 8"/>
            <line x1="16" y1="13" x2="8" y2="13"/>
            <line x1="16" y1="17" x2="8" y2="17"/>
          </svg>
        </span>
        <span class="contact-info">
          <span class="contact-label">${isRu ? 'Резюме (CV)' : 'Resume (CV)'}</span>
          <span class="contact-value">CV (.pdf)</span>
        </span>
        <span class="contact-arrow">↗</span>
      </a>
    </div>
    `;
  }

  const caption = t(item.caption || '');
  const extLink = item.externalUrl
    ? `<a href="${escapeHtml(item.externalUrl)}" target="_blank" style="color:#2F80ED;text-decoration:none;font-weight:600;">${escapeHtml(t(item.externalLabel || PORTFOLIO_DATA[currentLang].openExternal))}</a>`
    : `<span class="ql-footer-meta">${escapeHtml(item.meta || getItemKindLabel(item))}</span>`;

  footerEl.innerHTML = `
    <span>${escapeHtml(caption || label)}</span>
    ${extLink}
  `;
}

function setFinderFilter(type) {
  finderState.filterType = type;
  renderContent();
}

function toggleFinderGrouping() {
  finderState.grouped = !finderState.grouped;
  renderContent();
}

function onFinderSearchInput(val) {
  finderState.searchQuery = val;
  renderFinderStageOnly();
}

function clearFinderSearch() {
  finderState.searchQuery = '';
  const input = document.getElementById('f-search-input');
  if (input) input.value = '';
  renderFinderStageOnly();
}

/* ============================================================
   RENDER FINDER CASES SECTION
   ============================================================ */
function renderFinderStageHtml() {
  const data = PORTFOLIO_DATA[currentLang];
  const route = getCurrentRoute();

  if (route.view === 'case') {
    const found = findNodeWithParents(route.caseId);
    if (!found) return `<div class="f-empty-state">${escapeHtml(data.emptyFolder)}</div>`;
    const item = found.item;
    if (item.externalUrl && !item.externalUrl.startsWith('http')) {
      return `
        <iframe
          class="f-case-iframe"
          src="${escapeHtml(item.externalUrl)}"
          title="${escapeHtml(t(item.title))}"
          allowfullscreen
        ></iframe>
      `;
    }
    return `<div class="f-empty-state">${escapeHtml(data.emptyFolder)}</div>`;
  }

  const items = getActiveFolderItems();
  if (!items.length) {
    return `<div class="f-empty-state">${escapeHtml(data.emptyFolder)}</div>`;
  }

  if (finderState.viewMode === 'list') {
    return `
      <table class="f-list-table">
        <thead>
          <tr>
            <th>${escapeHtml(data.colName)}</th>
            <th>${escapeHtml(data.colKind)}</th>
            <th>${escapeHtml(data.colYear)}</th>
          </tr>
        </thead>
        <tbody>
          ${items.map(item => {
            const label = getItemLabel(item);
            const sel = finderState.selectedId === item.id ? 'selected' : '';
            return `
              <tr class="f-list-row ${sel}" onclick="handleFinderItemClick('${escapeHtml(item.id)}', event)">
                <td>
                  <div class="f-list-name-cell">
                    <div class="f-list-mini-icon">${renderItemIcon(item)}</div>
                    <span>${escapeHtml(label)}</span>
                    <a href="https://t.me/makrustle" target="_blank" class="contact-card" onclick="openCV(event)">
        <span class="contact-icon">
          <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
            <polyline points="14 2 14 8 20 8"/>
            <line x1="16" y1="13" x2="8" y2="13"/>
            <line x1="16" y1="17" x2="8" y2="17"/>
          </svg>
        </span>
        <span class="contact-info">
          <span class="contact-label">${isRu ? 'Резюме (CV)' : 'Resume (CV)'}</span>
          <span class="contact-value">CV (.pdf)</span>
        </span>
        <span class="contact-arrow">↗</span>
      </a>
    </div>
                </td>
                <td class="f-list-muted">${escapeHtml(getItemKindLabel(item))}</td>
                <td class="f-list-muted">${escapeHtml(item.year || '—')}</td>
              </tr>
            `;
          }).join('')}
        </tbody>
      </table>
    `;
  }

  if (finderState.viewMode === 'columns') {
    const preview = finderState.columnsPreviewItem || items[0];
    return `
      <div class="f-columns">
        <div class="f-col-pane">
          ${items.map(item => {
            const active = preview && preview.id === item.id ? 'active' : '';
            return `
              <button class="f-col-item ${active}" onclick="selectColumnItem('${escapeHtml(item.id)}')" ondblclick="handleFinderItemClick('${escapeHtml(item.id)}', event)">
                <span class="f-list-mini-icon">${renderItemIcon(item)}</span>
                <span class="f-col-item-name">${escapeHtml(getItemLabel(item))}</span>
                <span style="opacity:0.6;">›</span>
              </button>
            `;
          }).join('')}
          <a href="https://t.me/makrustle" target="_blank" class="contact-card" onclick="openCV(event)">
        <span class="contact-icon">
          <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
            <polyline points="14 2 14 8 20 8"/>
            <line x1="16" y1="13" x2="8" y2="13"/>
            <line x1="16" y1="17" x2="8" y2="17"/>
          </svg>
        </span>
        <span class="contact-info">
          <span class="contact-label">${isRu ? 'Резюме (CV)' : 'Resume (CV)'}</span>
          <span class="contact-value">CV (.pdf)</span>
        </span>
        <span class="contact-arrow">↗</span>
      </a>
    </div>
        <div class="f-col-preview">
          ${preview ? `
            <div style="margin-bottom:4px;">${renderItemIcon(preview)}</div>
            <div style="font-size:13.5px;font-weight:700;color:#F0F0F5;">${escapeHtml(getItemLabel(preview))}</div>
            <div style="font-size:11px;color:#8E8E96;">${escapeHtml(getItemKindLabel(preview))}${preview.year ? ' · ' + escapeHtml(preview.year) : ''}</div>
            ${preview.subtitle || preview.caption ? `<div style="font-size:11.5px;color:#B4B4BC;max-width:260px;line-height:1.45;">${escapeHtml(t(preview.subtitle || preview.caption))}</div>` : ''}
            <button class="btn-action-blue" style="margin-top:6px;" onclick="handleFinderItemClick('${escapeHtml(preview.id)}', event)">
              ${preview.type === 'folder' || preview.type === 'case' ? (currentLang === 'ru' ? 'Открыть' : 'Open') : 'Quick Look'}
            </button>
          ` : ''}
          <a href="https://t.me/makrustle" target="_blank" class="contact-card" onclick="openCV(event)">
        <span class="contact-icon">
          <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
            <polyline points="14 2 14 8 20 8"/>
            <line x1="16" y1="13" x2="8" y2="13"/>
            <line x1="16" y1="17" x2="8" y2="17"/>
          </svg>
        </span>
        <span class="contact-info">
          <span class="contact-label">${isRu ? 'Резюме (CV)' : 'Resume (CV)'}</span>
          <span class="contact-value">CV (.pdf)</span>
        </span>
        <span class="contact-arrow">↗</span>
      </a>
    </div>
        <a href="https://t.me/makrustle" target="_blank" class="contact-card" onclick="openCV(event)">
        <span class="contact-icon">
          <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
            <polyline points="14 2 14 8 20 8"/>
            <line x1="16" y1="13" x2="8" y2="13"/>
            <line x1="16" y1="17" x2="8" y2="17"/>
          </svg>
        </span>
        <span class="contact-info">
          <span class="contact-label">${isRu ? 'Резюме (CV)' : 'Resume (CV)'}</span>
          <span class="contact-value">CV (.pdf)</span>
        </span>
        <span class="contact-arrow">↗</span>
      </a>
    </div>
    `;
  }

  // Icons Grid Mode (default)
  const hasGroupField = items.some(it => Boolean(it.group));
  const useGroups = (route.view === 'folder' && hasGroupField) || (route.view === 'root' && finderState.grouped && hasGroupField);

  if (useGroups) {
    const groups = new Map();
    items.forEach(item => {
      const gName = t(item.group) || (currentLang === 'ru' ? 'Другое' : 'Other');
      if (!groups.has(gName)) groups.set(gName, []);
      groups.get(gName).push(item);
    });

    let html = '';
    groups.forEach((groupItems, gName) => {
      html += `<div class="f-group-header">${escapeHtml(gName)}</div>`;
      html += `<div class="f-grid">${groupItems.map(renderFinderGridItem).join('')}</div>`;
    });
    return html;
  }

  return `<div class="f-grid">${items.map(renderFinderGridItem).join('')}</div>`;
}

function renderFinderGridItem(item) {
  const fullName = getItemLabel(item);
  const displayName = item.type === 'image' || item.type === 'screen' || item.type === 'doc'
    ? formatFinderName(fullName, 26)
    : fullName;
  const sel = finderState.selectedId === item.id ? 'selected' : '';
  return `
    <button class="f-item ${sel}" title="${escapeHtml(fullName)}" onclick="handleFinderItemClick('${escapeHtml(item.id)}', event)">
      <div class="f-icon-stage">${renderItemIcon(item)}</div>
      <span class="f-label">${escapeHtml(displayName)}</span>
    </button>
  `;
}

function selectColumnItem(id) {
  const found = findNodeWithParents(id);
  if (!found) return;
  finderState.columnsPreviewItem = found.item;
  finderState.selectedId = id;
  renderFinderStageOnly();
}

function renderFinderStageOnly() {
  const stage = document.getElementById('f-stage');
  if (stage) stage.innerHTML = renderFinderStageHtml();
  const clearBtn = document.getElementById('f-search-clear');
  if (clearBtn) clearBtn.classList.toggle('visible', finderState.searchQuery.length > 0);
  const countEl = document.getElementById('f-path-count');
  if (countEl) {
    const route = getCurrentRoute();
    const n = route.view === 'case' ? 1 : getActiveFolderItems().length;
    countEl.textContent = `${n} ${PORTFOLIO_DATA[currentLang].itemsCount}`;
  }
}

function renderCasesFinder(container) {
  const data = PORTFOLIO_DATA[currentLang];
  const route = getCurrentRoute();
  const finderBody = document.getElementById('finder-body');
  if (finderBody) {
    if (route.view === 'case') {
      finderBody.setAttribute('data-case-open', 'true');
    } else {
      finderBody.removeAttribute('data-case-open');
    }
  }

  // Compute title & breadcrumbs
  let titleText = data.finderRootTitle;
  const crumbs = [{ label: data.finderRootTitle, route: { view: 'root' } }];

  if (route.view === 'folder') {
    const found = findNodeWithParents(route.folderId);
    if (found) {
      found.parents.forEach(p => crumbs.push({ label: t(p.title), route: { view: 'folder', folderId: p.id } }));
      crumbs.push({ label: t(found.item.title), route });
      titleText = t(found.item.title);
    }
  } else if (route.view === 'case') {
    const found = findNodeWithParents(route.caseId);
    if (found) {
      crumbs.push({ label: t(found.item.title), route });
      titleText = t(found.item.title);
    }
  }

  const canBack = finderState.historyIndex > 0;
  const canForward = finderState.historyIndex < finderState.history.length - 1;
  const itemCount = route.view === 'case' ? 1 : getActiveFolderItems().length;

  container.innerHTML = `
    <div class="f-toolbar">
      <div class="f-toolbar-left">
        <div class="f-nav-pill">
          <button class="f-nav-btn" onclick="finderBack()" ${canBack ? '' : 'disabled'} aria-label="Back">‹</button>
          <button class="f-nav-btn" onclick="finderForward()" ${canForward ? '' : 'disabled'} aria-label="Forward">›</button>
          <a href="https://t.me/makrustle" target="_blank" class="contact-card" onclick="openCV(event)">
        <span class="contact-icon">
          <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
            <polyline points="14 2 14 8 20 8"/>
            <line x1="16" y1="13" x2="8" y2="13"/>
            <line x1="16" y1="17" x2="8" y2="17"/>
          </svg>
        </span>
        <span class="contact-info">
          <span class="contact-label">${isRu ? 'Резюме (CV)' : 'Resume (CV)'}</span>
          <span class="contact-value">CV (.pdf)</span>
        </span>
        <span class="contact-arrow">↗</span>
      </a>
    </div>
        <div class="f-folder-title">${escapeHtml(titleText)}</div>
        <a href="https://t.me/makrustle" target="_blank" class="contact-card" onclick="openCV(event)">
        <span class="contact-icon">
          <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
            <polyline points="14 2 14 8 20 8"/>
            <line x1="16" y1="13" x2="8" y2="13"/>
            <line x1="16" y1="17" x2="8" y2="17"/>
          </svg>
        </span>
        <span class="contact-info">
          <span class="contact-label">${isRu ? 'Резюме (CV)' : 'Resume (CV)'}</span>
          <span class="contact-value">CV (.pdf)</span>
        </span>
        <span class="contact-arrow">↗</span>
      </a>
    </div>

      <div class="f-toolbar-right">
        ${route.view === 'case' ? (() => {
          const found = findNodeWithParents(route.caseId);
          const url = found && found.item.externalUrl;
          return url ? `<a class="f-cap-btn" href="${escapeHtml(url)}" target="_blank" style="text-decoration:none;border:1px solid #38383C;background:#28282B;height:28px;padding:0 11px;">${escapeHtml(currentLang === 'ru' ? 'В новой вкладке ↗' : 'Open in tab ↗')}</a>` : '';
        })() : `
          <div class="f-capsule" role="group" aria-label="View mode">
            <button class="f-cap-btn ${finderState.viewMode === 'icons' ? 'active' : ''}" onclick="setViewMode('icons')" title="${escapeHtml(data.viewIcons)}">⊞</button>
            <button class="f-cap-btn ${finderState.viewMode === 'list' ? 'active' : ''}" onclick="setViewMode('list')" title="${escapeHtml(data.viewList)}">☰</button>
            <button class="f-cap-btn ${finderState.viewMode === 'columns' ? 'active' : ''}" onclick="setViewMode('columns')" title="${escapeHtml(data.viewCols)}">▥</button>
            <a href="https://t.me/makrustle" target="_blank" class="contact-card" onclick="openCV(event)">
        <span class="contact-icon">
          <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
            <polyline points="14 2 14 8 20 8"/>
            <line x1="16" y1="13" x2="8" y2="13"/>
            <line x1="16" y1="17" x2="8" y2="17"/>
          </svg>
        </span>
        <span class="contact-info">
          <span class="contact-label">${isRu ? 'Резюме (CV)' : 'Resume (CV)'}</span>
          <span class="contact-value">CV (.pdf)</span>
        </span>
        <span class="contact-arrow">↗</span>
      </a>
    </div>
          <div class="f-search-wrap">
            <svg class="f-search-icon" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6">
              <circle cx="7" cy="7" r="4.5"></circle>
              <path d="M10.5 10.5L14 14" stroke-linecap="round"></path>
            </svg>
            <input id="f-search-input" class="f-search-input" type="text" value="${escapeHtml(finderState.searchQuery)}" placeholder="${escapeHtml(data.searchPlaceholder)}" oninput="onFinderSearchInput(this.value)">
            <button id="f-search-clear" class="f-search-clear ${finderState.searchQuery ? 'visible' : ''}" onclick="clearFinderSearch()" aria-label="Clear">×</button>
            <a href="https://t.me/makrustle" target="_blank" class="contact-card" onclick="openCV(event)">
        <span class="contact-icon">
          <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
            <polyline points="14 2 14 8 20 8"/>
            <line x1="16" y1="13" x2="8" y2="13"/>
            <line x1="16" y1="17" x2="8" y2="17"/>
          </svg>
        </span>
        <span class="contact-info">
          <span class="contact-label">${isRu ? 'Резюме (CV)' : 'Resume (CV)'}</span>
          <span class="contact-value">CV (.pdf)</span>
        </span>
        <span class="contact-arrow">↗</span>
      </a>
    </div>
        `}
        <a href="https://t.me/makrustle" target="_blank" class="contact-card" onclick="openCV(event)">
        <span class="contact-icon">
          <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
            <polyline points="14 2 14 8 20 8"/>
            <line x1="16" y1="13" x2="8" y2="13"/>
            <line x1="16" y1="17" x2="8" y2="17"/>
          </svg>
        </span>
        <span class="contact-info">
          <span class="contact-label">${isRu ? 'Резюме (CV)' : 'Resume (CV)'}</span>
          <span class="contact-value">CV (.pdf)</span>
        </span>
        <span class="contact-arrow">↗</span>
      </a>
    </div>
      <a href="https://t.me/makrustle" target="_blank" class="contact-card" onclick="openCV(event)">
        <span class="contact-icon">
          <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
            <polyline points="14 2 14 8 20 8"/>
            <line x1="16" y1="13" x2="8" y2="13"/>
            <line x1="16" y1="17" x2="8" y2="17"/>
          </svg>
        </span>
        <span class="contact-info">
          <span class="contact-label">${isRu ? 'Резюме (CV)' : 'Resume (CV)'}</span>
          <span class="contact-value">CV (.pdf)</span>
        </span>
        <span class="contact-arrow">↗</span>
      </a>
    </div>

    <div class="f-stage ${route.view === 'case' ? 'f-stage--embed' : ''}" id="f-stage">
      ${renderFinderStageHtml()}
      <a href="https://t.me/makrustle" target="_blank" class="contact-card" onclick="openCV(event)">
        <span class="contact-icon">
          <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
            <polyline points="14 2 14 8 20 8"/>
            <line x1="16" y1="13" x2="8" y2="13"/>
            <line x1="16" y1="17" x2="8" y2="17"/>
          </svg>
        </span>
        <span class="contact-info">
          <span class="contact-label">${isRu ? 'Резюме (CV)' : 'Resume (CV)'}</span>
          <span class="contact-value">CV (.pdf)</span>
        </span>
        <span class="contact-arrow">↗</span>
      </a>
    </div>

    <div class="f-pathbar">
      <div class="f-breadcrumbs">
        <span style="color:#6E6E76;">MakRustle</span>
        ${crumbs.map((c, idx) => {
          const isLast = idx === crumbs.length - 1;
          const arg = c.route.view === 'root'
            ? `{view:'root'}`
            : c.route.view === 'folder'
              ? `{view:'folder',folderId:'${escapeHtml(c.route.folderId)}'}`
              : `{view:'case',caseId:'${escapeHtml(c.route.caseId)}'}`;
          return `
            <span class="f-crumb-sep">›</span>
            <button class="f-crumb-btn ${isLast ? 'current' : ''}" ${isLast ? 'disabled' : `onclick="openFinderRoute(${arg})"`}>${escapeHtml(c.label)}</button>
          `;
        }).join('')}
        <a href="https://t.me/makrustle" target="_blank" class="contact-card" onclick="openCV(event)">
        <span class="contact-icon">
          <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
            <polyline points="14 2 14 8 20 8"/>
            <line x1="16" y1="13" x2="8" y2="13"/>
            <line x1="16" y1="17" x2="8" y2="17"/>
          </svg>
        </span>
        <span class="contact-info">
          <span class="contact-label">${isRu ? 'Резюме (CV)' : 'Resume (CV)'}</span>
          <span class="contact-value">CV (.pdf)</span>
        </span>
        <span class="contact-arrow">↗</span>
      </a>
    </div>
      <div id="f-path-count">${itemCount} ${escapeHtml(data.itemsCount)}</div>
      <a href="https://t.me/makrustle" target="_blank" class="contact-card" onclick="openCV(event)">
        <span class="contact-icon">
          <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
            <polyline points="14 2 14 8 20 8"/>
            <line x1="16" y1="13" x2="8" y2="13"/>
            <line x1="16" y1="17" x2="8" y2="17"/>
          </svg>
        </span>
        <span class="contact-info">
          <span class="contact-label">${isRu ? 'Резюме (CV)' : 'Resume (CV)'}</span>
          <span class="contact-value">CV (.pdf)</span>
        </span>
        <span class="contact-arrow">↗</span>
      </a>
    </div>
  `;
}

/* ============================================================
   RENDER CONTENT
   ============================================================ */
function renderSidebarContacts() {
  const el = document.getElementById('sidebar-contacts');
  if (!el) return;
  const isRu = currentLang === 'ru';
  el.innerHTML = `
    <div class="about-contacts-title">${isRu ? 'ДОП. ССЫЛКИ' : 'MORE LINKS'}</div>
    <div class="about-contacts-list">
      <a href="https://t.me/makfolio" target="_blank" class="contact-card">
        <span class="contact-icon">
          <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
          </svg>
        </span>
        <span class="contact-info">
          <span class="contact-label">${isRu ? 'Канал с работами' : 'Portfolio Channel'}</span>
          <span class="contact-value">t.me/makfolio</span>
        </span>
        <span class="contact-arrow">↗</span>
      </a>
      <a href="https://instagram.com/makrustle" target="_blank" class="contact-card">
        <span class="contact-icon">
          <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">
            <rect x="2.5" y="2.5" width="19" height="19" rx="5"/>
            <circle cx="12" cy="12" r="4"/>
            <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none"/>
          </svg>
        </span>
        <span class="contact-info">
          <span class="contact-label">Instagram</span>
          <span class="contact-value">@makrustle</span>
        </span>
        <span class="contact-arrow">↗</span>
      </a>
      <a href="https://vk.com/ilya_makoveev" target="_blank" class="contact-card">
        <span class="contact-icon">
          <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">
            <path d="M3.5 7.5c.3 5.2 3.2 9 8.2 9h.5v-3.2c1.8.2 3.2 1.5 3.8 3.2H20c-.8-2.6-2.7-4-3.9-4.5 1.2-.7 2.8-2.3 3.2-4.5h-3.4c-.6 2-2.2 3.8-3.7 4v-4H8.8v6.8c-1.7-.4-3.7-2.4-3.8-6.8H3.5z"/>
          </svg>
        </span>
        <span class="contact-info">
          <span class="contact-label">VK</span>
          <span class="contact-value">vk.com/ilya_makoveev</span>
        </span>
        <span class="contact-arrow">↗</span>
      </a>
      <a href="mailto:hello@makrustle.ru" class="contact-card">
        <span class="contact-icon">
          <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">
            <rect x="2.5" y="4.5" width="19" height="15" rx="2.5"/>
            <path d="m21.5 7.5-9.5 6-9.5-6"/>
          </svg>
        </span>
        <span class="contact-info">
          <span class="contact-label">Email</span>
          <span class="contact-value">hello@makrustle.ru</span>
        </span>
        <span class="contact-arrow">↗</span>
      </a>
      <a href="https://t.me/makrustle" target="_blank" class="contact-card" onclick="openCV(event)">
        <span class="contact-icon">
          <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
            <polyline points="14 2 14 8 20 8"/>
            <line x1="16" y1="13" x2="8" y2="13"/>
            <line x1="16" y1="17" x2="8" y2="17"/>
          </svg>
        </span>
        <span class="contact-info">
          <span class="contact-label">${isRu ? 'Резюме (CV)' : 'Resume (CV)'}</span>
          <span class="contact-value">CV (.pdf)</span>
        </span>
        <span class="contact-arrow">↗</span>
      </a>
    </div>
  `;
}

function renderContent() {
  const container = document.getElementById('finder-content');
  container.classList.toggle('finder-content--cases', currentTab === 'cases');

  if (currentTab === 'cases') {
    renderCasesFinder(container);
    return;
  }

  if (currentTab === 'about') {
    container.innerHTML = '';
  }
}

/* ============================================================
   SWITCH CATEGORY / TAB
   ============================================================ */
function switchCategory(tab) {
  currentTab = tab;

  const btnAbout = document.getElementById('btn-nav-about');
  const btnCases = document.getElementById('btn-nav-cases');
  const finderBody = document.getElementById('finder-body');

  if (btnAbout) btnAbout.classList.toggle('active', tab === 'about');
  if (btnCases) btnCases.classList.toggle('active', tab === 'cases');
  if (finderBody) finderBody.setAttribute('data-tab', tab);

  if (window.history && window.history.replaceState) {
    window.history.replaceState(null, '', '#' + tab);
  }

  renderContent();
  closeAllMenus();
}

/* ============================================================
   LANGUAGE SWITCHER
   ============================================================ */
function setLanguage(lang) {
  currentLang = lang;
  const data = PORTFOLIO_DATA[lang];

  document.getElementById('btn-lang-ru').classList.toggle('active', lang === 'ru');
  document.getElementById('btn-lang-en').classList.toggle('active', lang === 'en');

  // Text content
  document.getElementById('profile-name').textContent = data.name;
  document.getElementById('profile-role').textContent = data.role;
  document.getElementById('profile-bio').textContent = data.bio;

  document.getElementById('lbl-menu-file').textContent = data.menuFile;
  document.getElementById('lbl-menu-edit').textContent = data.menuEdit;
  document.getElementById('lbl-menu-view').textContent = data.menuView;
  document.getElementById('lbl-menu-go').textContent = data.menuGo;

  const goCases = document.getElementById('lbl-go-cases');
  if (goCases) goCases.textContent = data.navCases;

  syncViewMenuCheckmarks();
  renderSidebarContacts();
  renderContent();
  if (quickLookState.open) renderQuickLook();
}

/* ============================================================
   MENU CONTROLS
   ============================================================ */
function toggleMenu(id, e) {
  e.stopPropagation();
  const item = document.getElementById(id);
  const wasOpen = item.classList.contains('open');
  closeAllMenus();
  if (!wasOpen) item.classList.add('open');
}

function closeAllMenus() {
  document.querySelectorAll('.menu-item').forEach(m => m.classList.remove('open'));
}

document.addEventListener('click', closeAllMenus);

document.addEventListener('keydown', (e) => {
  if (quickLookState.open) {
    if (e.key === 'Escape' || e.key === ' ') {
      e.preventDefault();
      closeQuickLook();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      stepQuickLook(-1);
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      stepQuickLook(1);
    }
    return;
  }

  if (e.key === 'Escape') {
    closeAboutModal();
  }
});

/* ============================================================
   WINDOW ACTIONS
   ============================================================ */
function minimizeWindow() {
  const win = document.getElementById('finder-win');
  win.classList.toggle('minimized');
  if (win.classList.contains('minimized')) {
    showToast(currentLang === 'ru' ? 'Нажмите в любом месте, чтобы развернуть' : 'Click anywhere to restore');
    document.getElementById('app-container').onclick = () => {
      win.classList.remove('minimized');
      document.getElementById('app-container').onclick = null;
    };
  }
}

function zoomWindow() {
  document.getElementById('finder-win').classList.toggle('zoomed');
}

/* ============================================================
   MODAL & SLEEP
   ============================================================ */
function openAboutModal() {
  document.getElementById('about-modal').classList.add('open');
}
function closeAboutModal() {
  document.getElementById('about-modal').classList.remove('open');
}

function triggerSleep() {
  document.getElementById('sleep-overlay').classList.add('active');
  showToast(currentLang === 'ru' ? 'Спящий режим. Кликните для пробуждения.' : 'Sleeping. Tap to wake.');
}
function wakeFromSleep() {
  document.getElementById('sleep-overlay').classList.remove('active');
}

/* ============================================================
   TOAST & UTILITIES
   ============================================================ */
let toastTimeout = null;
function showToast(msg) {
  const toast = document.getElementById('toast-msg');
  toast.textContent = msg;
  toast.classList.add('show');
  if (toastTimeout) clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => toast.classList.remove('show'), 2400);
}

function copyProfileUrl() {
  navigator.clipboard.writeText(window.location.href)
    .then(() => showToast(PORTFOLIO_DATA[currentLang].copySuccess))
    .catch(() => showToast('https://dprofile.ru/makrustle'));
}

function openCV(e) {
  if (e) e.preventDefault();
  window.open('https://t.me/makrustle', '_blank');
}

function openCurrentSelectedItem() {
  if (currentTab === 'cases' && finderState.selectedId) {
    handleFinderItemClick(finderState.selectedId);
    return;
  }
  window.open('https://dprofile.ru/makrustle', '_blank');
}

function syncViewMenuCheckmarks() {
  const data = PORTFOLIO_DATA[currentLang];
  const colsEl = document.getElementById('vmode-cols');
  const iconsEl = document.getElementById('vmode-icons');
  const listEl = document.getElementById('vmode-list');
  if (colsEl) colsEl.textContent = (finderState.viewMode === 'columns' ? '✓ ' : '') + data.viewCols;
  if (iconsEl) iconsEl.textContent = (finderState.viewMode === 'icons' ? '✓ ' : '') + data.viewIcons;
  if (listEl) listEl.textContent = (finderState.viewMode === 'list' ? '✓ ' : '') + data.viewList;
}

function setViewMode(mode) {
  finderState.viewMode = mode;
  syncViewMenuCheckmarks();
  if (currentTab !== 'cases') {
    switchCategory('cases');
  } else {
    renderContent();
  }
  closeAllMenus();
}

/* ============================================================
   INIT
   ============================================================ */
document.addEventListener('DOMContentLoaded', () => {
  runLoader();
  setLanguage('ru');
  switchCategory('cases');
});

