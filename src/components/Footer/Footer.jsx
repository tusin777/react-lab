import "./Footer.css";

function Footer() {
  // TODO(L1_6-T2): Подготовить Footer как UI-компонент с фоновой заливкой и текстом.
  // Шаги: 1) Подключить Footer.css и вернуть footer.footer. 2) Добавить краткий текст, объясняющий назначение подвала. 3) Экспортировать компонент для App.
  // DoD: - Footer.css подключён, `<footer className="footer">` отображается. - Внутри есть пояснение и год/название. - Компонент готов к импорту.
  return (
    <footer className="footer">
      <p>(c) 2026 Web Garage. Каркас урока загружен.</p>
    </footer>
  );
}

export default Footer;
