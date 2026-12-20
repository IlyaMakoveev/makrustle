/* ==========================================================
   PORTFOLIO · MakRustle (Маковеев Илья)
   js/cases-data.js — Декларативное хранилище кейсов и папок

   КАК ДОБАВИТЬ НОВЫЙ КЕЙС ИЛИ ПАПКУ:
   1. Полноценный кейс (иконка приложения macOS):
      {
        id: 'my-case',
        type: 'case',
        title: { ru: 'Название', en: 'Title' }, // или просто строка
        subtitle: { ru: 'Брендинг · 2026', en: 'Branding · 2026' },
        year: '2026',
        role: 'Lead Designer',
        badge: { ru: 'КЕЙС', en: 'CASE' },
        group: { ru: 'Кейсы', en: 'Cases' },
        icon: {
          // Вариант А: картинка или SVG внутри сквиркла
          image: 'assets/solu_logo.png',
          gradient: 'linear-gradient(180deg, #F5F5F7 0%, #D4D4D8 100%)',
          // Вариант Б: встроенный SVG/текст (label, sublabel, svg)
        },
        bannerGradient: 'linear-gradient(158deg, #1A1A1A 0%, #2F80ED 100%)',
        description: { ru: '...', en: '...' },
        tasks: { ru: ['...'], en: ['...'] },
        gallery: [
          { title: 'Preview.png', src: 'assets/card-front.png', caption: { ru: '...', en: '...' } }
        ],
        externalUrl: 'https://dprofile.ru/makrustle',
        externalLabel: { ru: 'Смотреть на Dprofile ↗', en: 'View on Dprofile ↗' }
      }

   2. Папка с файлами (иконка папки macOS):
      {
        id: 'my-folder',
        type: 'folder',
        title: { ru: 'Папка', en: 'Folder' },
        year: '2026',
        tint: 'silver', // 'silver' (серый по умолчанию) | 'blue' | 'crimson'
        group: { ru: 'Папки', en: 'Folders' },
        items: [
          // Файл-изображение: type: 'image', src: 'assets/...'
          // Скрин/запись:     type: 'screen', src: '...' (или mockVariant)
          // Текстовый файл:  type: 'doc', ext: 'TXT', textContent: { ru: '...', en: '...' }
          // Вложенная папка: type: 'folder', items: [...]
        ]
      }
   ========================================================== */

'use strict';

window.CASES_ITEMS = [
  /* ----------------------------------------------------------
     0. CASE: SECON’2025 (macOS App Icon -> standalone case site)
     ---------------------------------------------------------- */
  {
    id: 'secon-2025',
    type: 'case',
    title: { ru: 'SECON’2025', en: 'SECON’2025' },
    subtitle: {
      ru: 'Промпт индустрии · Айдентика конференции · 2025',
      en: 'Industry Prompt · Conference Identity · 2025'
    },
    tagline: {
      ru: 'Айдентика / 3D-иллюстрации / Носители',
      en: 'Identity / 3D Illustrations / Carriers'
    },
    year: '2025',
    role: 'Graphic & Identity Designer',
    badge: { ru: 'ИНТЕРАКТИВНЫЙ КЕЙС', en: 'INTERACTIVE CASE' },
    group: { ru: 'Приложения (Кейсы)', en: 'Applications (Cases)' },
    icon: {
      gradient: 'linear-gradient(155deg, #0D2035 0%, #030B13 100%)',
      image: 'cases/secon-2025/art/mark-480.webp',
      imagePadding: '8px'
    },
    bannerGradient: 'linear-gradient(145deg, #030B13 0%, #143B61 100%)',
    description: {
      ru: 'SECON’2025 — «Промпт индустрии». Айдентика, библиотека 3D-иллюстраций и носители XIII международной конференции разработчиков ПО в Пензе (26–27 сентября).',
      en: 'SECON’2025 — "Industry Prompt". Brand identity, 3D illustration library, and physical/digital carriers for the XIII International Software Developers Conference in Penza (Sept 26–27).'
    },
    tasks: {
      ru: [
        'Концепция и визуальная система «Промпт индустрии»',
        'Библиотека 3D-иллюстраций и интерактивный просмотр',
        'Носители, навигация и оформление конференции'
      ],
      en: [
        'Concept and "Industry Prompt" visual system',
        '3D illustration library and interactive showcase',
        'Event carriers, wayfinding, and conference design'
      ]
    },
    gallery: [
      {
        title: 'SECON_2025_Mark.webp',
        src: 'cases/secon-2025/art/mark-480.webp',
        caption: {
          ru: 'Ключевой знак SECON’2025',
          en: 'SECON’2025 core emblem'
        }
      },
      {
        title: 'SECON_2025_Cut_Mark.webp',
        src: 'cases/secon-2025/art/cut-mark-1024.webp',
        caption: {
          ru: 'Графический объект обложки SECON’2025',
          en: 'SECON’2025 cover graphic object'
        }
      }
    ],
    externalUrl: 'cases/secon-2025/',
    externalLabel: { ru: 'Открыть интерактивный кейс ↗', en: 'Open interactive case ↗' }
  },

  /* ----------------------------------------------------------
     1. CASE: САЛЮТ ВЕРА (macOS App Icon)
     ---------------------------------------------------------- */
  {
    id: 'salut-vera',
    type: 'case',
    title: { ru: 'Салют Вера', en: 'Salut Vera' },
    subtitle: {
      ru: 'Комплексный брендинг и стратегия · 2024',
      en: 'Comprehensive branding & strategy · 2024'
    },
    tagline: {
      ru: 'Брендинг / Манифест / Мерч',
      en: 'Branding / Manifesto / Merch'
    },
    year: '2024',
    role: 'Lead Communication Designer',
    badge: { ru: 'ФЛАГМАНСКИЙ КЕЙС', en: 'FLAGSHIP CASE' },
    group: { ru: 'Приложения (Кейсы)', en: 'Applications (Cases)' },
    icon: {
      gradient: 'linear-gradient(155deg, #FF3B47 0%, #A91420 55%, #1A0709 100%)',
      svg: `
        <svg viewBox="0 0 64 64" width="44" height="44" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M32 8L35.6 24.4L52 28L35.6 31.6L32 48L28.4 31.6L12 28L28.4 24.4L32 8Z" fill="#FFFFFF" opacity="0.95"/>
          <text x="32" y="57" text-anchor="middle" fill="#FFFFFF" font-family="Inter, sans-serif" font-weight="900" font-size="9.5" letter-spacing="1.8">ВЕРА</text>
        </svg>
      `
    },
    bannerGradient: 'linear-gradient(158deg, #1A1A1A 0%, #E63946 100%)',
    description: {
      ru: 'Масштабный коммуникационный проект, исследующий смысловое ядро веры и надежды через плотную конструктивистскую типографику, тиражную графику и авторский текстильный дроп.',
      en: 'A large-scale communication project exploring core themes of faith and hope through tight constructivist typography, print graphics, and a custom apparel drop.'
    },
    tasks: {
      ru: [
        'Смысловая платформа и визуальный манифест',
        'Модульная плакатная акциденция и кириллица',
        'Линейка мерча (шелкография, крой, этикетки)',
        'Цифровая коммуникация и оформление релизов'
      ],
      en: [
        'Core messaging platform & visual manifesto',
        'Modular poster typography & Cyrillic lettering',
        'Merch line (screen printing, cut & sew, labels)',
        'Digital communications & release packaging'
      ]
    },
    gallery: [
      {
        title: 'Salut_Vera_Manifesto_Card.png',
        src: 'assets/card-front.png',
        caption: {
          ru: 'Типографическая сетка и модульная графика',
          en: 'Typographic grid and modular graphic system'
        }
      },
      {
        title: 'Salut_Vera_Monogram.png',
        src: 'assets/signature_885.png',
        caption: {
          ru: 'Авторская графика и акцидентный росчерк',
          en: 'Custom graphic mark and signature lettering'
        }
      }
    ],
    externalUrl: 'https://dprofile.ru/makrustle',
    externalLabel: { ru: 'Смотреть кейс на Dprofile ↗', en: 'View case on Dprofile ↗' }
  },

  /* ----------------------------------------------------------
     2. CASE: .SOLUTIONS ID (macOS App Icon)
     ---------------------------------------------------------- */
  {
    id: 'solutions-id',
    type: 'case',
    title: '.SOLUTIONS ID',
    subtitle: {
      ru: 'Гильош-айдентика и ID-карта · 2025',
      en: 'Guilloche identity & ID card · 2025'
    },
    tagline: {
      ru: 'Айдентика / Защитная графика / Принт',
      en: 'Identity / Security Graphics / Print'
    },
    year: '2025',
    role: 'Visual & Identity Designer',
    badge: { ru: 'АЙДЕНТИКА', en: 'IDENTITY' },
    group: { ru: 'Приложения (Кейсы)', en: 'Applications (Cases)' },
    icon: {
      gradient: 'linear-gradient(180deg, #F7F7FA 0%, #D2D2D9 100%)',
      image: 'assets/solu_logo.png',
      imagePadding: '11px'
    },
    bannerGradient: 'linear-gradient(145deg, #2B2B30 0%, #101012 100%)',
    description: {
      ru: 'Визуальная система удостоверения личности для комьюнити .SOLUTIONS: параметрические гильош-сетки, биоморфный знак, мультиязычная микротипографика и двусторонняя физическая карта с NFC.',
      en: 'Identity card system for .SOLUTIONS community: parametric guilloche meshes, biomorphic emblem, multilingual micro-typography, and two-sided physical NFC card.'
    },
    tasks: {
      ru: [
        'Разработка биоморфного знака .SOLUTIONS',
        'Генерация векторных гильош-паттернов и сеток',
        'Верстка лицевой и оборотной сторон ID-карты',
        'Подготовка макетов к офсетной и УФ-печати'
      ],
      en: [
        'Biomorphic .SOLUTIONS emblem design',
        'Parametric vector guilloche patterns & meshes',
        'Front and back ID card layout engineering',
        'Prepress preparation for offset and UV print'
      ]
    },
    gallery: [
      {
        title: 'SOLUTIONS_ID_Front.png',
        src: 'assets/card-front.png',
        caption: {
          ru: 'Лицевая сторона ID-карты: сферическая сетка, Брайль и NFC-метка',
          en: 'Front side: spherical mesh, Braille strip, and NFC mark'
        }
      },
      {
        title: 'SOLUTIONS_ID_Back.png',
        src: 'assets/card-back.png',
        caption: {
          ru: 'Оборотная сторона: MRZ-код, гильош и скрытые паттерны',
          en: 'Back side: MRZ code, guilloche, and micro-patterns'
        }
      },
      {
        title: 'SOLUTIONS_Emblem.png',
        src: 'assets/solu_logo.png',
        caption: {
          ru: 'Базовый знак .SOLUTIONS',
          en: 'Core .SOLUTIONS emblem'
        }
      }
    ],
    externalUrl: 'https://dprofile.ru/makrustle',
    externalLabel: { ru: 'Открыть на Dprofile ↗', en: 'Open on Dprofile ↗' }
  },

  /* ----------------------------------------------------------
     3. CASE: MakFolio OS (macOS App Icon)
     ---------------------------------------------------------- */
  {
    id: 'makfolio-os',
    type: 'case',
    title: 'MakFolio OS',
    subtitle: {
      ru: 'Интерактивное портфолио-окно macOS · 2026',
      en: 'Interactive macOS Finder Portfolio · 2026'
    },
    tagline: {
      ru: 'UI/UX / Web-система / AI-процессы',
      en: 'UI/UX / Web System / AI Workflow'
    },
    year: '2026',
    role: 'Product & UI Designer',
    badge: { ru: 'ПРОДУКТ / WEB', en: 'PRODUCT / WEB' },
    group: { ru: 'Приложения (Кейсы)', en: 'Applications (Cases)' },
    icon: {
      gradient: 'linear-gradient(160deg, #323238 0%, #141417 100%)',
      image: 'assets/figma/btn-logo.svg',
      imagePadding: '14px'
    },
    bannerGradient: 'linear-gradient(150deg, #1E2430 0%, #2F80ED 100%)',
    description: {
      ru: 'Персональная веб-платформа, спроектированная по логике тёмного macOS Finder: быстрый доступ к кейсам в формате приложений и к рабочим материалам в виде нативных папок с Quick Look.',
      en: 'Personal web platform built around dark macOS Finder ergonomics: instant access to full case studies as app icons and raw work archives as native folders with Quick Look.'
    },
    tasks: {
      ru: [
        'Проектирование UI-системы в стиле macOS Dark Mode',
        'Адаптивная верстка для десктопа и мобильных экранов',
        'Механика Finder-навигации, поиска и Quick Look',
        'Ускорение сборки и контента с помощью AI-инструментов'
      ],
      en: [
        'macOS Dark Mode UI system design',
        'Responsive desktop & mobile adaptive layout',
        'Finder navigation, search, and Quick Look engine',
        'AI-assisted production and content workflow'
      ]
    },
    gallery: [
      {
        title: 'MakRustle_Avatar.png',
        src: 'assets/figma/avatar.png',
        caption: {
          ru: 'Ключевой портрет и системный аватар',
          en: 'Key portrait and system avatar'
        }
      },
      {
        title: 'Helper_Character.png',
        src: 'assets/helper.png',
        caption: {
          ru: 'Графический ассет интерфейса',
          en: 'Interface graphic asset'
        }
      }
    ],
    externalUrl: 'https://t.me/makfolio',
    externalLabel: { ru: 'Канал t.me/makfolio ↗', en: 'Channel t.me/makfolio ↗' }
  },

  /* ----------------------------------------------------------
     4. FOLDER: Айдентика & Карты (macOS Grey Folder)
     ---------------------------------------------------------- */
  {
    id: 'folder-identity',
    type: 'folder',
    title: { ru: 'Айдентика & Карты', en: 'Identity & Cards' },
    year: '2025',
    tint: 'silver',
    group: { ru: 'Папки с материалами', en: 'Project Folders' },
    items: [
      {
        id: 'id-card-front',
        type: 'image',
        name: 'SOLUTIONS_ID_Front.png',
        src: 'assets/card-front.png',
        group: { ru: 'Печатные макеты', en: 'Print Layouts' },
        meta: 'PNG · 1640 KB · 2025',
        caption: {
          ru: 'Лицевая сторона карты .SOLUTIONS — гильош и типографика',
          en: '.SOLUTIONS card front — guilloche & typography'
        }
      },
      {
        id: 'id-card-back',
        type: 'image',
        name: 'SOLUTIONS_ID_Back.png',
        src: 'assets/card-back.png',
        group: { ru: 'Печатные макеты', en: 'Print Layouts' },
        meta: 'PNG · 1865 KB · 2025',
        caption: {
          ru: 'Оборотная сторона карты .SOLUTIONS — MRZ и паттерн',
          en: '.SOLUTIONS card back — MRZ & pattern'
        }
      },
      {
        id: 'id-emblem',
        type: 'image',
        name: 'Biomorphic_Mark.png',
        src: 'assets/solu_logo.png',
        group: { ru: 'Графика и знаки', en: 'Marks & Assets' },
        meta: 'PNG · 74 KB · Alpha',
        caption: {
          ru: 'Основной знак системы в высоком разрешении',
          en: 'Primary system mark in high resolution'
        }
      },
      {
        id: 'id-readme',
        type: 'doc',
        ext: 'TXT',
        name: 'Specs_Print_Notes.txt',
        group: { ru: 'Графика и знаки', en: 'Marks & Assets' },
        meta: 'Plain Text · 2 KB',
        textContent: {
          ru: 'СПЕЦИФИКАЦИЯ МАКЕТА .SOLUTIONS ID\n\n• Формат: CR80 (85.6 × 54 мм), скругление 3.18 мм\n• Бумага / пластик: матовый белый ПВХ с выборочным УФ-лаком\n• Микротекст: 4.5 pt, контрастная векторная сетка\n• Чип: встроенный NFC NTAG215 под зоной метки',
          en: '.SOLUTIONS ID PRINT SPECIFICATION\n\n• Format: CR80 (85.6 × 54 mm), 3.18 mm corner radius\n• Material: Matte white PVC with spot UV coating\n• Micro-typography: 4.5 pt crisp vector mesh\n• Chip: Embedded NFC NTAG215 under mark zone'
        }
      }
    ]
  },

  /* ----------------------------------------------------------
     5. FOLDER: Процесс & R&D (Like Screenshot 2: "November")
     ---------------------------------------------------------- */
  {
    id: 'folder-process',
    type: 'folder',
    title: { ru: 'Процесс & R&D', en: 'Process & R&D' },
    year: '2026',
    tint: 'silver',
    group: { ru: 'Папки с материалами', en: 'Project Folders' },
    items: [
      {
        id: 'subfolder-archive',
        type: 'folder',
        title: { ru: 'Office & Исходники', en: 'Office' },
        year: '2026',
        tint: 'silver',
        group: { ru: 'Ноябрь', en: 'November' },
        items: [
          {
            id: 'archive-avatar',
            type: 'image',
            name: 'Avatar_Render_885.png',
            src: 'assets/avatar_885.png',
            meta: 'PNG · 670 KB',
            caption: {
              ru: 'Портретный рендер для профиля #885',
              en: 'Portrait render for profile #885'
            }
          },
          {
            id: 'archive-pixel',
            type: 'image',
            name: 'Pixel_Mascot.gif',
            src: 'assets/img-character-pixelart.gif',
            meta: 'GIF · 133 KB · Animated',
            caption: {
              ru: 'Пиксель-арт персонаж для интерактивных экспериментов',
              en: 'Pixel art character for interactive experiments'
            }
          }
        ]
      },
      {
        id: 'rec-214706',
        type: 'screen',
        name: 'Screen Recording 2026-11-04 at 21.47.06.mov',
        group: { ru: 'Ноябрь', en: 'November' },
        meta: 'Screen Recording · 1920×1080 · 00:24',
        previewVariant: 'finder-dark',
        caption: {
          ru: 'Запись прототипа сетки и переключений в тёмном интерфейсе',
          en: 'Screen capture of grid transitions and dark UI prototype'
        }
      },
      {
        id: 'rec-214718',
        type: 'screen',
        name: 'Screen Recording 2026-11-04 at 21.47.18.mov',
        group: { ru: 'Ноябрь', en: 'November' },
        meta: 'Screen Recording · 1920×1080 · 00:18',
        previewVariant: 'type-study',
        caption: {
          ru: 'Тест типографических контрастов и анимации карточек',
          en: 'Typography contrast and card motion test'
        }
      },
      {
        id: 'proc-signature',
        type: 'image',
        name: 'Vector_Signature_885.png',
        src: 'assets/signature_885.png',
        group: { ru: 'Ноябрь', en: 'November' },
        meta: 'PNG · 12 KB',
        caption: {
          ru: 'Каллиграфическая подпись для карточек',
          en: 'Calligraphic signature asset for cards'
        }
      }
    ]
  },

  /* ----------------------------------------------------------
     6. FOLDER: Соцсети & Арт (macOS Grey Folder)
     ---------------------------------------------------------- */
  {
    id: 'folder-social',
    type: 'folder',
    title: { ru: 'Соцсети & Арт', en: 'Social & Art' },
    year: '2025',
    tint: 'silver',
    group: { ru: 'Папки с материалами', en: 'Project Folders' },
    items: [
      {
        id: 'soc-avatar',
        type: 'image',
        name: 'MakRustle_Profile_Avatar.png',
        src: 'assets/figma/avatar.png',
        meta: 'PNG · 122 KB',
        caption: {
          ru: 'Аватар для Telegram и Dprofile',
          en: 'Avatar for Telegram & Dprofile'
        }
      },
      {
        id: 'soc-helper',
        type: 'image',
        name: 'Helper_Illustration.png',
        src: 'assets/helper.png',
        meta: 'PNG · 178 KB',
        caption: {
          ru: 'Визуальный элемент для оформления постов',
          en: 'Visual element for social post layouts'
        }
      },
      {
        id: 'soc-links',
        type: 'doc',
        ext: 'MD',
        name: 'Channel_Makfolio.md',
        meta: 'Markdown · 1 KB',
        externalUrl: 'https://t.me/makfolio',
        externalLabel: { ru: 'Открыть t.me/makfolio ↗', en: 'Open t.me/makfolio ↗' },
        textContent: {
          ru: '# Канал с работами и процессом\n\nБольше черновиков, афиш, визуальных заметок и свежих кейсов — в Telegram-канале @makfolio.\n\n• Личка: t.me/makrustle\n• Кейсы: dprofile.ru/makrustle',
          en: '# Works & Process Channel\n\nMore drafts, posters, visual notes, and fresh case studies in @makfolio Telegram channel.\n\n• Direct: t.me/makrustle\n• Cases: dprofile.ru/makrustle'
        }
      }
    ]
  }
];
