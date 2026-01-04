export const lessonContent = {
  hero: {
    label: "Урок 1.1",
    title: "Что такое React JS",
    subtitle:
      "История, преимущества и ключевые концепции, которые развернули фронтенд от статичных страниц до реактивных интерфейсов.",
  },
  timeline: [
    {
      id: "web1",
      period: "1989–1995",
      title: "Web 1.0 и гипертекст",
      detail:
        "Тим Бернерс-Ли написал первые спецификации HTML/URI/HTTP и запустил гипертекстовую сетевую структуру.",
      category: "web",
    },
    {
      id: "css-js",
      period: "1994–1995",
      title: "CSS и JavaScript",
      detail:
        "CSS определил стили, а JavaScript добавил интерактивность: страницы стали не только содержимым, но и интерфейсами.",
      category: "web",
    },
    {
      id: "ajax",
      period: "1999",
      title: "AJAX и Web 2.0",
      detail:
        "XMLHttpRequest позволил обмениваться данными без перезагрузки, что стало началом новой эры клиентских приложений.",
      category: "ajax",
    },
    {
      id: "spa",
      period: "2010",
      title: "SPA",
      detail:
        "Одностраничные приложения перешли на клиентский shell и минимизировали загрузки, но затронули SEO и устройства слабой мощности.",
      category: "spa",
    },
    {
      id: "react",
      period: "2013",
      title: "React",
      detail:
        "React представил декларативную модель, Virtual DOM и реактивное программирование — интерфейс теперь обновляется без перезагрузки.",
      category: "react",
    },
  ],
  concepts: [
    {
      id: "declarative",
      title: "Декларативный подход",
      detail:
        "Вы описываете, что должно быть на экране, а React решает, как и когда обновить DOM.",
    },
    {
      id: "reactive",
      title: "Реактивное программирование",
      detail:
        "События в интерфейсе (фильтрация, корзина) мгновенно отражаются на состоянии — без привычных перезагрузок.",
    },
    {
      id: "virtual-dom",
      title: "Virtual DOM",
      detail:
        "React сохраняет старую и новую копии дерева, делает diff и применяет только нужные патчи.",
    },
    {
      id: "ecosystem",
      title: "Экосистема",
      detail:
        "React Router, Redux, MobX и сотни библиотек дополняют ядро без потери гибкости подхода.",
    },
  ],
  comparisons: [
    {
      id: "react",
      name: "React",
      category: "Библиотека",
      release: "2013",
      tagline: "Свобода сочинять интерфейс, где вы решаете архитектуру.",
      insight:
        "React дает только инструменты: компоненты, хуки и Virtual DOM. Вы сами строите структуру приложения.",
    highlights: [
      "Virtual DOM",
      "Кастомные хуки и управление состоянием",
      "Широкая экосистема Router / Redux / MobX",
    ],
    metrics: { learning: 60, productivity: 85, community: 95, maturity: 98 },
    accent: "React помогает быстро описывать UI, зато вы сами решаете архитектуру.",
  },
    {
      id: "vue",
      name: "Vue",
      category: "Фреймворк",
      release: "2014",
      tagline: "Лаконичный синтаксис и упрощенная настройка для быстрого старта.",
      insight:
        "Vue сочетает декларативность React и шаблоны, но добавляет собственные директивы и CLI.",
    highlights: [
      "Прозрачный синтаксис шаблонов",
      "Vue CLI и Vite",
      "Опциональное масштабирование на большие проекты",
    ],
    metrics: { learning: 55, productivity: 80, community: 85, maturity: 90 },
    accent: "Vue — промежуточное решение: немного структуры, но и гибкость.",
  },
    {
      id: "angular",
      name: "Angular",
      category: "Фреймворк",
      release: "2016",
      tagline: "Строгая структура, TypeScript и RxJS в коробке.",
      insight:
        "Angular дает архитектуру «из коробки» — сервисы, DI, документы и наблюдение за потоками.",
    highlights: [
      "Dependency Injection и RxJS",
      "Формы, сервисы и CLI IntelliJ",
      "Используется в enterprise-сценариях",
    ],
    metrics: { learning: 80, productivity: 75, community: 80, maturity: 95 },
    accent: "Angular предлагает готовый путь развития с полным набором паттернов.",
  },
  ],
  footer: {
    note:
      "Практика закрепляет теорию, но помните: React — это гибкая библиотека для любых интерфейсных задач.",
  },
};
