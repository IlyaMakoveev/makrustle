/* ==========================================================
   PORTFOLIO · MakRustle (Маковеев Илья)
   js/cases-data.js — Декларативное хранилище кейсов и папок
   ========================================================== */

'use strict';

window.CASES_ITEMS = [
  /* ----------------------------------------------------------
     1. CASE: SECON’2026 (macOS App Icon -> standalone case site)
     ---------------------------------------------------------- */
  {
    id: 'secon-2026',
    type: 'case',
    title: { ru: 'SECON’2026', en: 'SECON’2026' },
    subtitle: {
      ru: 'Оптимизация и оптимизм · Айдентика конференции · 2026',
      en: 'Optimization and Optimism · Conference Identity · 2026'
    },
    year: '2026',
    group: { ru: 'Приложения (Кейсы)', en: 'Applications (Cases)' },
    icon: {
      gradient: '#0022FF',
      image: 'cases/secon-2026/assets/secon-2026-icon.jpg?v=3',
      imagePadding: '0',
      fit: 'cover'
    },
    externalUrl: 'cases/secon-2026/',
    externalLabel: { ru: 'Открыть интерактивный кейс ↗', en: 'Open interactive case ↗' }
  },

  /* ----------------------------------------------------------
     2. CASE: SECON’2025 (macOS App Icon -> standalone case site)
     ---------------------------------------------------------- */
  {
    id: 'secon-2025',
    type: 'case',
    title: { ru: 'SECON’2025', en: 'SECON’2025' },
    subtitle: {
      ru: 'Промпт индустрии · Айдентика конференции · 2025',
      en: 'Industry Prompt · Conference Identity · 2025'
    },
    year: '2025',
    group: { ru: 'Приложения (Кейсы)', en: 'Applications (Cases)' },
    icon: {
      gradient: '#030B13',
      image: 'cases/secon-2025/art/mark-480.webp',
      imagePadding: '0',
      fit: 'cover'
    },
    externalUrl: 'cases/secon-2025/',
    externalLabel: { ru: 'Открыть интерактивный кейс ↗', en: 'Open interactive case ↗' }
  },

  /* ----------------------------------------------------------
     2. FOLDER: логотипичное (macOS Grey Folder)
     ---------------------------------------------------------- */
  {
    id: 'folder-logotipichnoe',
    type: 'folder',
    title: { ru: 'логотипичное', en: 'logotipichnoe' },
    year: '2026',
    tint: 'silver',
    group: { ru: 'Папки', en: 'Folders' },
    items: [
      {
        id: 'logo-vector',
        type: 'image',
        name: 'makrustle-logo-vector.svg',
        src: 'логотипичное/makrustle-logo-vector.svg',
        meta: 'SVG · Vector',
        caption: {
          ru: 'Векторный логотип MakRustle',
          en: 'MakRustle vector logo'
        }
      },
      {
        id: 'logo-699-39',
        type: 'image',
        name: 'makrustle-logo-699-39.png',
        src: 'логотипичное/makrustle-logo-699-39.png',
        meta: 'PNG · 63 KB',
        caption: {
          ru: 'Логотип MakRustle (экспорт Figma)',
          en: 'MakRustle logo (Figma export)'
        }
      },
      {
        id: 'logo-raw-1',
        type: 'image',
        name: 'makrustle-logo-raw-1.png',
        src: 'логотипичное/makrustle-logo-raw-1.png',
        meta: 'PNG · 52 KB',
        caption: {
          ru: 'Вариант логотипа 1',
          en: 'Logo variant 1'
        }
      },
      {
        id: 'logo-raw-2',
        type: 'image',
        name: 'makrustle-logo-raw-2.png',
        src: 'логотипичное/makrustle-logo-raw-2.png',
        meta: 'PNG · 25 KB',
        caption: {
          ru: 'Вариант логотипа 2',
          en: 'Logo variant 2'
        }
      },
      {
        id: 'logo-igolki-led',
        type: 'image',
        name: 'igolki-logo-led.png',
        src: 'логотипичное/igolki-logo-led.png',
        meta: 'PNG · 76 KB',
        caption: {
          ru: 'Логотип igolki LED',
          en: 'igolki LED logo'
        }
      },
      {
        id: 'logo-gingerbread',
        type: 'image',
        name: 'makrustle-logo-gingerbread.png',
        src: 'логотипичное/makrustle-logo-gingerbread.png',
        meta: 'PNG · 3D',
        caption: {
          ru: 'Новогодний логотип — пряник',
          en: 'Holiday logo — gingerbread'
        }
      },
      {
        id: 'logo-wreath',
        type: 'image',
        name: 'makrustle-logo-wreath.png',
        src: 'логотипичное/makrustle-logo-wreath.png',
        meta: 'PNG · 3D',
        caption: {
          ru: 'Новогодний логотип — еловый венок',
          en: 'Holiday logo — pine wreath'
        }
      },
      {
        id: 'logo-sweater',
        type: 'image',
        name: 'makrustle-logo-sweater.png',
        src: 'логотипичное/makrustle-logo-sweater.png',
        meta: 'PNG · 3D',
        caption: {
          ru: 'Новогодний логотип — вязаный свитер',
          en: 'Holiday logo — knit sweater'
        }
      },
      {
        id: 'logo-carabiner',
        type: 'image',
        name: 'makrustle-logo-carabiner.png',
        src: 'логотипичное/makrustle-logo-carabiner.png',
        meta: 'PNG · 3D',
        caption: {
          ru: 'Металлический логотип — карабин',
          en: 'Metal carabiner logo'
        }
      }
    ]
  }
];
