function CourseModules() {
  const modules = [
    { id: 1, title: "Введение и цели обучения" },
    { id: 2, title: "Инструменты и рабочее окружение" },
    { id: 3, title: "Основы интерфейсной разработки" },
    { id: 4, title: "Компоненты и композиция" },
    { id: 5, title: "Состояние и события" },
    { id: 6, title: "Маршрутизация и структура приложения" },
    { id: 7, title: "Работа с данными" },
    { id: 8, title: "Оптимизация и производительность" },
    { id: 9, title: "Итоговый проект" },
  ];

  return (
    <section>
      <h2>Программа курса ({modules.length})</h2>
      <ol>
        {modules.map((module) => (
          <li key={module.id}>{module.title}</li>
        ))}
      </ol>
    </section>
  );
}

export default CourseModules;
