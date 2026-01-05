import { Email } from "./components/Email";
import { MyName } from "./components/MyName/MyName";

function App() {
  const name = "Вася Пупкин";
  const element = <h1>Алексей и {name} - друзья</h1>;
  const response = "<div>alert('Вы взломаны!')</div>";
  const condition = true;

  // TODO(L1_5-T1): собрать JSX-выражения и проявить интерполяцию.
  // Шаги: 1) создать переменные name, element, response и condition;
  // 2) вставить element, {3 + 8} и блок dangerouslySetInnerHTML;
  // 3) отрисовать MyName только если condition истинно и подключить Email.
  // DoD: - element выводится рядом с приветственным заголовком;
  // - response показан через dangerouslySetInnerHTML и число отображается через {3 + 8};
  // - MyName и Email вставлены по условию и без лишних логических блоков.
  return (
    <main className="App">
      <h1>Привет, React!</h1>
      <p>Это рабочая среда для уроков по JSX.</p>
      {element}
      <div dangerouslySetInnerHTML={{ __html: response }} />
      <span>{3 + 8}</span>
      {condition && <MyName />}
      <Email />
      <br />
      <input type="checkbox" checked={false} readOnly />
      <img src={null} alt="Заглушка" />
      <br />
      <label htmlFor="email">Email</label>
      <button disabled>Просто кнопка</button>
    </main>
  );
}

export default App;
