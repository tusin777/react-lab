import { lessonContent } from "../data/lessonContent";

export function ConceptCard() {
  const { concepts } = lessonContent;
  return (
    <section className="section-card">
      <h2>Концепции React</h2>
      <p>
        Коротко повторим тезисы урока, чтобы понимать, что лежит в основе библиотек.
      </p>
      <ul className="concept-list">
        {concepts.map((concept) => (
          <li key={concept.id}>
            <h3>{concept.title}</h3>
            <p>{concept.detail}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
