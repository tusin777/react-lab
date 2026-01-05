import programmerIllustration from "../assets/programmer.svg";
import "./HomePage.css";

function HomePage() {
  // TODO(L1_6-T3): Собрать страницу HomePage с текстом, кнопкой и статическим списком для демонстрации UI-страницы.
  // Шаги: 1) Создать секцию с классом home-page и заголовком/описанием. 2) Добавить блок действий с кнопкой и списком, пока без динамического состояния. 3) Подключить HomePage.css и экспортировать компонент.
  // DoD: - В секции присутствуют заголовок и параграф, поясняющие первичную идею страницы. - Есть кнопка и статичный список с минимум тремя пунктами. - Компонент экспортируется по умолчанию без fetch/useState.
  // TODO(L1_6-T4): Показать два способа вставки изображений (из assets и из public).
  // Шаги: 1) Импортировать локальное изображение programmerIllustration из assets. 2) Добавить два img внутри блока home-page__images, один с импортом, другой с путём /images/laptop.svg. 3) Добавить CSS для обёртки и alt-тексты.
  // DoD: - Один img получает src={programmerIllustration}, второй — src="/images/laptop.svg". - Оба тега имеют описательные alt. - Блок .home-page__images выстраивает изображения в ряд и определяет отступы.
  return (
    <section className="home-page">
      <div className="home-page__text">
        <h2>Домашняя страница</h2>
        <p>
          Здесь мы собираем основные UI-блоки, чтобы понять архитектуру страницы до внедрения логики.
        </p>
      </div>
      <div className="home-page__actions">
        <button type="button">Запустить заготовку</button>
        <ul className="home-page__list">
          <li>Пользователь 1: примерный персонаж</li>
          <li>Пользователь 2: демонстрация списка</li>
          <li>Пользователь 3: placeholder для будущих данных</li>
        </ul>
      </div>
      <div className="home-page__images">
        <img
          src={programmerIllustration}
          alt="Схематичный разработчик"
          className="home-page__image"
        />
        <img
          src="/images/laptop.svg"
          alt="Ноутбук рабочего пространства"
          className="home-page__image"
        />
      </div>
    </section>
  );
}

export default HomePage;
