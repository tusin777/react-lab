import Header from "./components/Header/Header";
import Footer from "./components/Footer/Footer";
import HomePage from "./pages/HomePage";

import "./App.css";

function App() {
  // TODO(L1_6-T1): Собрать основной макет с Header, HomePage и Footer.
  // Шаги: 1) Импортировать Header, HomePage и Footer вместе с App.css. 2) Вернуть <main className="app"> с тремя компонентами в нужном порядке. 3) Убедиться, что внутри нет логики состояние и лишних элементов.
  // DoD: - App возвращает только main.app с Header, HomePage и Footer. - Класс .app описан в App.css как flex-колонка. - Композиция компонентов не содержит условий или state.
  return (
    <main className="app">
      <Header />
      <HomePage />
      <Footer />
    </main>
  );
}

export default App;
