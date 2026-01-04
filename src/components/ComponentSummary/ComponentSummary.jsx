import "./ComponentSummary.css";

export default function ComponentSummary() {
  return (
    <section className="component-summary">
      <h2>Краткое описание компонентов</h2>
      <ul className="component-summary__list">
        <li>
          <strong>Header:</strong> Содержит навигацию и логотип. Состоит из
          элементов &lt;header&gt;, &lt;nav&gt; и &lt;img&gt;.
        </li>
        <li>
          <strong>MyName:</strong> Простой презентационный компонент. Состоит из
          элемента &lt;h2&gt;.
        </li>
        <li>
          <strong>ElementDefinition:</strong> Информационный блок. Использует
          элементы &lt;div&gt;, &lt;h3&gt; и &lt;ul&gt;.
        </li>
      </ul>
    </section>
  );
}
