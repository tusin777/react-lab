const practiceSections = [
  {
    id: "base",
    label: "Base",
    status: "Каркас построен",
    tone: "done",
    summary:
      "Нормализуем историю, концепции и сравнительный блок в едином шеле, чтобы каркас уже подсказывал, о чем урок.",
    tasks: [
      "TimelineSection отображает ключевые вехи от Web 1.0 до React.",
      "ConceptCard закрепляет тезисы про реактивность, декларативность и Virtual DOM.",
      "ComparisonPanel вводит отличие React от Angular/Vue без раздувания логики."
    ]
  },
  {
    id: "logic",
    label: "Logic",
    status: "В работе",
    tone: "progress",
    summary:
      "Применяем состояние и фильтрацию, чтобы акцентировать внимание на нужной эпохе и плюсах SPA.",
    tasks: [
      "Переключатель эпох объясняет, какие события нужны для Web 1.0, SPA и React.",
      "Панель плюсов/минусов SPA реагирует на клики и подчёркивает контекст из лекции."
    ]
  },
  {
    id: "pro",
    label: "Pro",
    status: "Планируется",
    tone: "planned",
    summary:
      "Вынесем источники данных и расширим сравнительный блок, чтобы можно было менять акценты и переиспользовать текст.",
    tasks: [
      "Перенести всю информацию урока в центр данных (история, преимущества, концепции).",
      "Сравнительный блок React vs Vue vs Angular получает список различий и вынесенные акценты."
    ]
  }
];

export function PracticeReport() {
  return (
    <section className="section-card practice-report">
      <header className="practice-report-header">
        <h2>Отчёт о выполнении практики</h2>
        <p>
          Состояние работы по блокам Base / Logic / Pro, чтобы было видно, какие задачи уже решены
          и что еще требует усилий.
        </p>
      </header>
      <div className="practice-grid">
        {practiceSections.map((section) => (
          <article key={section.id} className="practice-card">
            <div className="practice-card-top">
              <span className={`status-chip status-chip--${section.tone}`}>{section.status}</span>
              <p className="practice-summary">{section.summary}</p>
            </div>
            <h3>{section.label}</h3>
            <ul>
              {section.tasks.map((task) => (
                <li key={task}>{task}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
