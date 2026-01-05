export function Email() {
  const email = "alexei@gmail.com";
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const check = emailRegex.test(email);

  // TODO(L1_5-T3): подготовить проверку email через регулярку.
  // Шаги: 1) описать строку email и паттерн emailRegex; 2) выполнить test и сохранить результат в check;
  // 3) вернуть email, если check true, иначе заглушку null.
  // DoD: - emailRegex описан в camelCase и покрывает формат user@host.domain;
  // - переменная check хранит результат test; - JSX пока выводит заглушку с пояснением о статусе.
  return (
    <section>
      <p className="lesson-email">{check ? email : null}</p>
    </section>
  );
}
