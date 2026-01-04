import { ComponentSummary, ElementDefinition, MyName } from "./components";
import "./App.css";

function App() {
  return (
    <div className="App">
      <header className="lesson-header">
        <h1>Урок 1.3: Компоненты и элементы</h1>
        <p>
          Пока что это каркас, в который позже попадут пропсы и список
          компонентов.
        </p>
      </header>
      <main className="lesson-grid">
        <ElementDefinition />
        <MyName />
        <ComponentSummary />
      </main>
    </div>
  );
}

export default App;
