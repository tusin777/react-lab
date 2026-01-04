// src/components/ElementDefinition/ElementDefinition.jsx
import "./ElementDefinition.css";

export default function ElementDefinition() {
  return (
    <article className="element-definition-card">
      <header className="card-header">
        <h2>Элемент vs Компонент</h2>
      </header>

      <div className="card-content">
        <p>
          <strong>Элемент</strong> — это неизменяемый объект, описывающий часть
          интерфейса. Он похож на один кадр в фильме или чертеж детали.
        </p>
        <p>
          <strong>Компонент</strong> — это «фабрика» или функция. Она позволяет
          переиспользовать код, собирая интерфейс из отдельных самостоятельных
          блоков, которые возвращают JSX-элементы.
        </p>
      </div>
    </article>
  );
}
