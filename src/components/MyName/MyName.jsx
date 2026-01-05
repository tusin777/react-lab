export function MyName() {
  const cats = ["Лев", "Тигр", "Пума"];

  // TODO(L1_5-T2): показать, как cats превращается в список через map.
  // Шаги: 1) описать массив cats; 2) вернуть <ul> и отрендерить cats.map с <li key={cat}>; 3) применить объект-стиль через двойные {{}}.
  // DoD: - массив cats существует и содержит хотя бы три имени; - каждый <li> получает уникальный key и содержание {cat}; - стиль для <ul> задан объектом со свойствами color, fontSize, backgroundColor.
  return (
    <section>
      <h2>TODO: список cats</h2>
      <ul
        style={{
          color: "white",
          fontSize: "20px",
          backgroundColor: "darkslateblue",
          padding: "20px",
          borderRadius: "8px",
        }}
      >
        {cats.map((cat) => (
          <li key={cat}>{cat}</li>
        ))}
      </ul>
    </section>
  );
}
