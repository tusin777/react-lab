function CourseExtras() {
  const startDate = new Date(2025, 1, 24);
  const today = new Date();
  const bonuses = [
    "Чек-листы и шаблоны для практики.",
    "Доступ к записям занятий на 12 месяцев.",
    "Разбор домашних заданий с обратной связью.",
    "Бонусный модуль по ускорению рабочих процессов.",
  ];
  const startUtc = Date.UTC(
    startDate.getFullYear(),
    startDate.getMonth(),
    startDate.getDate()
  );
  const todayUtc = Date.UTC(
    today.getFullYear(),
    today.getMonth(),
    today.getDate()
  );
  const daysUntilStart = Math.max(0, Math.ceil((startUtc - todayUtc) / 86400000));

  return (
    <section>
      <h2>Почему этот курс</h2>
      <ul>
        <li>Практика на реальных задачах с понятными шагами.</li>
        <li>Короткие лекции без воды и фокус на результат.</li>
        <li>Поддержка группы и разбор сложных моментов.</li>
        <li>Готовые материалы для быстрого старта в проектах.</li>
      </ul>
      {bonuses.length > 0 && (
        <>
          <h3>Бонусы</h3>
          <ul>
            {bonuses.map((bonus) => (
              <li key={bonus}>{bonus}</li>
            ))}
          </ul>
        </>
      )}
      <h3>Старт курса</h3>
      <p>
        24.02.2025 (через {daysUntilStart} дней)
      </p>
    </section>
  );
}

export default CourseExtras;
