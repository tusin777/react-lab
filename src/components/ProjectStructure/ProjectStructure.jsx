import "./ProjectStructure.css";

function ProjectStructure() {
  return (
    <section className="project-structure">
      <h2>Структура проекта</h2>
      <p>
        Node-модули в папке "node_modules" добавляются автоматически, "public"
        содержит статические ресурсы, а всё, что нужно редактировать, лежит
        только в "src".
      </p>

      {/* Визуальная карта структуры */}
      <div className="structure-map">
        <pre>
          {`src/
  ├── components/  # Переисполняемые блоки (UI)
  ├── pages/       # Целые экраны приложения
  ├── hooks/       # Пользовательские хуки (логика)
  ├── services/    # API и внешние запросы
  └── utils/       # Вспомогательные функции`}
        </pre>
      </div>

      <p>
        Такое разделение помогает быстро находить нужные блоки и поддерживать
        порядок при росте приложения.
      </p>
    </section>
  );
}

export default ProjectStructure;
