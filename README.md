# Урок 1.4: Файловая структура проекта React / Учет регистра в Git

## ?? Конспект
- `node_modules` сохраняет все зависимости, `public` предназначена для статических ресурсов (иконок, шрифтов и прочего, что не обрабатывает сборщик), а `src` содержит прикладной код и является единственной директорией, куда будем добавлять компоненты и страницы.
- В рамках `src` целесообразно держать вложенные папки `components`, `pages`, `utils`, `services` и `hooks` (даже если некоторые пока пустуют) — это упрощает навигацию по мере роста приложения и сразу подкрепляет идею о повторном использовании.
- Каждый компонент, как обсуждалось на уроке 1.3, живёт в собственной папке, получает расширение `.jsx`, называется в стиле PascalCase и экспортируется как `export default`. JSX описывает интерфейс декларативно и не требует вручную перебирать DOM.
- Точка входа `main.jsx` и корневой компонент `App.jsx` подключаются через `index.html` и `package.json`-скрипты `npm run dev` / `npm run build`; пока достаточно минимальной конфигурации `vite.config.js`.
- Чтобы Git начал различать изменения регистра файлов (важно на Linux/CI), исполните `git config core.ignoreCase false` и придерживайтесь точного соответствия имён компонентов с их импортами.

## ??&zwj;?? Эталон автора
Официальный diff отсутствует, пример воссоздан на основе пояснений из транскрипта.

```text
react-lab/
├── node_modules/
├── public/
│   └── favicon.svg
├── src/
│   ├── main.jsx
│   ├── App.jsx
│   └── components/
│       ├── ProjectStructure/
│       ├── ComponentGuidelines/
│       └── GitCaseSensitivity/
├── package.json
├── README.md
└── vite.config.js
```

```jsx
import {
  ComponentGuidelines,
  GitCaseSensitivity,
  ProjectStructure,
} from './components';

function App() {
  return (
    <div className="App">
      <h1>Лаборатория готова</h1>
      <ProjectStructure />
      <ComponentGuidelines />
      <GitCaseSensitivity />
    </div>
  );
}

export default App;
```

## ?? Практическое задание
1. Base — Убедитесь, что структура `react-lab` отражает зону ответственности: добавьте `components`, `pages`, `utils`, `services` и `hooks` внутри `src`, оставив туда стартовые файлы и описания в README.
2. Logic — Создайте заглушки для ключевых разделов (`ProjectStructure`, `ComponentGuidelines`, `GitCaseSensitivity`), разместив их в отдельных папках с PascalCase и экспортируя через `src/components/index.js`, затем подключите в `App.jsx`.
3. Pro — Сравните регистр имён файлов и импортов, отработайте команду `git config core.ignoreCase false`, затем переименуйте файл в локальном репозитории и закоммитьте изменение, чтобы убедиться, что Git воспринимает новую запись.

## ?? Подготовка среды
- Убедитесь, что `node -v` не ниже 14.x; версии ниже препятствуют работе Vite.
- Выполните `npm install`, чтобы подтянуть зависимости, затем `npm run dev` для запуска и `npm run build` для проверки сборки.
- Ознакомьтесь с `package.json` (скрипты `dev`, `build`) и `vite.config.js` — сейчас они минимальны и не требуют правок.
- Настройте Git на чувствительность к регистру: `git config core.ignoreCase false`.
