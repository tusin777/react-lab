# Урок 1.5: JSX: синтаксис и правила

## ?? Конспект
- JSX — это чистый JavaScript: на уровне движка любая разметка разбирается как последовательность вызовов `createElement`, но за счёт знакомого синтаксиса легче читать структуру компонентов.
- Любые выражения и переменные вставляются внутрь JSX через `{}`; React интерпретирует их как результаты вычислений.
- Все теги обязательно закрываются даже без содержимого (`input`, `img`, `br` и т.д.), в противном случае сборка выдаёт ошибку.
- Если нужно вернуть несколько узлов, оборачивай их в один контейнер или фрагмент `<>...</>`, чтобы избежать лишних `<div>`.
- Атрибуты соответствуют JavaScript-неймингу: `htmlFor` вместо `for`, `className` вместо `class`, булевы значения можно не указывать (`checked`, `disabled`).
- Динамические списки строятся через `.map`, а каждому элементу нужен уникальный `key`, поэтому массивы легко превращаются в `<li>`.
- Условный рендеринг реализуется через `&&`: при `false` JSX пропускает узел, при `true` показывает компонент.
- Инлайн-стили задаются объектом в двойных `{}`; свойства тоже в camelCase, например `{ color: "blue", fontSize: 32 }`.
- По умолчанию JSX экранирует HTML в строках — для встраивания сырого HTML используется `dangerouslySetInnerHTML={{ __html: response }}`, но только с доверенными данными.
- Булевы атрибуты поддерживают короткую форму (`disabled`, `checked`), а запись `checked={false}` позволяет снять галочку без дополнительных условий.

## ????? Эталон автора
В `diff` урока App переключается на фрагмент, создаёт переменные `name`, `element`, `response`, `condition`, вставляет выражения, `dangerouslySetInnerHTML` и подключает два вспомогательных компонента. Компонент `Email` проверяет строку через RegExp и возвращает значение только при валидности, а `MyName` строит список `cats`, применяет inline-стили и использует `map`.

```jsx
import { MyName } from "./components/MyName/MyName";
import { Email } from "./components/Email";

function App() {
  const name = "Вася Пупкин";
  const element = <h1>Алексей и {name} - друзья</h1>;
  const response = "<div>alert('Вы взломаны!')</div>";
  const condition = true;

  return (
    <>
      <h1>Привет, React!</h1>
      <p>Это мой первый React-проект с Vite</p>
      {element}
      <div dangerouslySetInnerHTML={{ __html: response }} />
      <span>{3 + 8}</span>
      {condition && <MyName />}
      <Email />
      <br />
      <input type="checkbox" checked={false} />
      <img src="" alt="" />
      <br />
      <label htmlFor="email"></label>
      <button disabled>Просто кнопка</button>
    </>
  );
}
```

```jsx
export function Email() {
  const email = "alexei@gmail.com";
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const check = emailRegex.test(email);

  return check ? email : null;
}
```

```jsx
export function MyName() {
  const cats = ["Лев", "Тигр", "Пума"];

  return (
    <ul style={{ color: "blue", fontSize: 32, backgroundColor: "green" }}>
      {cats.map((cat) => (
        <li key={cat}>{cat}</li>
      ))}
    </ul>
  );
}
```

## ?? Практическое задание

### Base
ID: L1_5-T1  
Цель: разместить переменные и JSX-выражения внутри `App`, чтобы показать интерполяцию и условную отрисовку.  
Шаги:
1. объявить `name`, `element`, `response` и логический `condition`;
2. вставить `element` с `{name}` и число `{3 + 8}` в JSX;
3. отрендерить `response` через `dangerouslySetInnerHTML` и обернуть `MyName` в `{condition && ...}`.
DoD:
- `element` рендерится рядом с основным заголовком;
- математическое выражение и `response` вставлены через `{}` и `dangerouslySetInnerHTML`;
- `MyName` выводится только при `condition === true`.
Подсказка: <без useEffect>

### Logic
ID: L1_5-T2  
Цель: создать `MyName`, который преобразует массив `cats` в список с ключами и инлайн-стилем.  
Шаги:
1. описать константу `cats` с несколькими именами;
2. вернуть `<ul>` и внутри `cats.map`, создавая `<li key={cat}>`;
3. задать объект `style` через двойные `{}` с camelCase-свойствами.
DoD:
- список рендерит по крайней мере три `<li>` через `map`;
- у каждого `<li>` есть `key`;
- инлайн-стиль применён к `<ul>` через объект `{ color: ..., fontSize: ..., backgroundColor: ... }`.
Подсказка: <без циклов for>

### Pro
ID: L1_5-T3  
Цель: собрать `Email`, который проверяет строку регуляркой и возвращает адрес только если он валидный.  
Шаги:
1. задать строку `email` и регулярное выражение `emailRegex`;
2. проверить `email` через `emailRegex.test`;
3. вернуть email, если проверка прошла, иначе `null` (или заглушку).
DoD:
- регулярка покрывает формат `user@host.domain`;
- результат `test` сохранён в `check`;
- возврат происходит через тернарный оператор `check ? email : null`.
Подсказка: <без сторонних библиотек>

## ?? Подготовка среды
- `cd react-lab`
- `npm install`
- `npm run dev`
- `npm run build` (при необходимости для проверки сборки)
- Конфигурации `vite.config.js` и `index.html` менять не требуется.
