import { useMemo, useState } from "react";
import { lessonContent } from "../data/lessonContent";

const eraFilters = [
  { id: "all", label: "Все эпохи" },
  { id: "web", label: "Web 1.0" },
  { id: "ajax", label: "AJAX" },
  { id: "spa", label: "SPA" },
  { id: "react", label: "React" },
];

export function TimelineSection() {
  const { timeline } = lessonContent;
  const [activeFilter, setActiveFilter] = useState("all");
  const filteredTimeline = useMemo(() => {
    if (activeFilter === "all") {
      return timeline;
    }
    return timeline.filter((event) => event.category === activeFilter);
  }, [activeFilter, timeline]);

  return (
    <section className="section-card">
      <header>
        <h2>История Web и React</h2>
        <p>Зафиксируем ключевые этапы — от гипертекста до декларативных интерфейсов.</p>
      </header>
      <div className="timeline-filter">
        {eraFilters.map((filter) => (
          <button
            type="button"
            key={filter.id}
            className={`timeline-pill${activeFilter === filter.id ? " is-active" : ""}`}
            onClick={() => setActiveFilter(filter.id)}
          >
            {filter.label}
          </button>
        ))}
      </div>
      <div className="timeline-row">
        {filteredTimeline.map((event) => (
          <article key={event.id} className="timeline-item">
            <strong>{event.period}</strong>
            <h3>{event.title}</h3>
            <p>{event.detail}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
