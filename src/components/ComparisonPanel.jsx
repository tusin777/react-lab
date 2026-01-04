import { useState } from "react";
import { lessonContent } from "../data/lessonContent";

const metricOptions = [
  { id: "learning", label: "Кривая изучения" },
  { id: "productivity", label: "Производительность" },
  { id: "community", label: "Сообщество" },
  { id: "maturity", label: "Зрелость" },
];

export function ComparisonPanel() {
  const { comparisons } = lessonContent;
  const [selectedFrameworks, setSelectedFrameworks] = useState(
    comparisons.slice(0, 2).map((framework) => framework.id)
  );
  const [activeMetric, setActiveMetric] = useState(metricOptions[0].id);
  const filteredFrameworks = comparisons.filter((framework) =>
    selectedFrameworks.includes(framework.id)
  );

  const toggleFramework = (id) => {
    setSelectedFrameworks((prev) => {
      if (prev.includes(id)) {
        if (prev.length === 1) {
          return prev;
        }
        return prev.filter((frameworkId) => frameworkId !== id);
      }
      return [...prev, id];
    });
  };

  const activeMetricItem = metricOptions.find((metric) => metric.id === activeMetric);

  return (
    <section className="section-card comparison-panel">
      <div>
        <h2>React и другие подходы</h2>
        <p>Сравним React с Vue и Angular, чтобы понять разницу между библиотекой и фреймворком.</p>
      </div>
      <div className="comparison-toggle">
        {comparisons.map((framework) => {
          const isSelected = selectedFrameworks.includes(framework.id);
          return (
            <button
              key={framework.id}
              type="button"
              className={`comparison-pill${isSelected ? " comparison-pill--active" : ""}`}
              onClick={() => toggleFramework(framework.id)}
            >
              <span>{framework.name}</span>
              <small>{framework.category}</small>
            </button>
          );
        })}
      </div>
      <div className="comparison-metrics">
        <div className="metric-description">
          <strong>{activeMetricItem?.label}</strong>
          <p>Метрика показывает, как каждый подход проявляет себя в проекте.</p>
        </div>
        <div className="metric-buttons">
          {metricOptions.map((metric) => (
            <button
              key={metric.id}
              type="button"
              className={`metric-button${activeMetric === metric.id ? " metric-button--active" : ""}`}
              onClick={() => setActiveMetric(metric.id)}
            >
              {metric.label}
            </button>
          ))}
        </div>
        <div className="comparison-grid">
          {filteredFrameworks.map((framework) => (
            <article key={framework.id} className="comparison-card">
              <header>
                <h3>
                  {framework.name}
                  <span> · {framework.release}</span>
                </h3>
                <p>{framework.tagline}</p>
              </header>
              <p className="comparison-card__insight">{framework.insight}</p>
              <div className="comparison-card__list">
                {framework.highlights.map((point) => (
                  <span key={point}>{point}</span>
                ))}
              </div>
              <div className="metric-score">
                <span>{framework.metrics[activeMetric]}%</span>
                <small>{activeMetricItem?.label}</small>
              </div>
              <div className="metric-bar">
                <div
                  className="metric-bar__fill"
                  style={{ width: `${framework.metrics[activeMetric]}%` }}
                />
              </div>
              <p className="comparison-card__accent">{framework.accent}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
