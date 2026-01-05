import "./Header.css";

function Header() {
  // TODO(L1_6-T2): Оформить Header как UI-компонент с нужными классами для заголовка и подзаголовка.
  // Шаги: 1) Подключить Header.css и вернуть header.header. 2) Добавить h1 с классом header__title и подпись header__subtitle. 3) Убедиться, что экспорт по умолчанию доступен для App.
  // DoD: - Header.jsx импортирует Header.css и возвращает <header className="header">. - Есть заголовок и поясняющий текст с отдельными классами. - Компонент экспортируется по умолчанию без дополнительной логики.
  return (
    <header className="header">
      <h1 className="header__title">React-лаборатория</h1>
      <p className="header__subtitle">Каркас проектной страницы и пример UI-блока</p>
    </header>
  );
}

export default Header;
