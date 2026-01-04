import "./MyName.css";

export default function MyName() {
  return (
    <section className="my-name-card">
      <h2>Руслан</h2>
      <p>Начинающий React-разработчик</p>
      <div className="my-name-card__status">
        <span>Статус: Изучаю основы JSX и Компонентов</span>
      </div>
    </section>
  );
}
