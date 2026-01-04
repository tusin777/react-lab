import "./ComponentGuidelines.css";

function ComponentGuidelines() {
  return (
    <section className="guidelines-card">
      <h2>Компоненты и элементы</h2>

      <div className="guidelines-grid">
        <div className="guideline-item">
          <h3>Компонент (PascalCase)</h3>
          <p>
            Это "фабрика" или "чертеж". Функция, которая возвращает описание
            интерфейса. Мы пишем их сами, храним в отдельных папках со своими
            стилями.
          </p>
        </div>

        <div className="guideline-item">
          <h3>Элемент (описание)</h3>
          <p>
            Это то, что возвращает компонент. Обычный объект, который React
            использует для отрисовки DOM. Элементы неизменяемы (immutable).
          </p>
        </div>
      </div>

      <div className="guidelines-footer">
        <p>
          Обновляйте "App.jsx" через экспорт по умолчанию. Помните: JSX
          описывает интерфейс декларативно — мы говорим "что" хотим видеть, а
          React решает "как" это отрисовать.
        </p>
      </div>
    </section>
  );
}

export default ComponentGuidelines;
