import "./App.css";
import { TimelineSection } from "./components/TimelineSection";
import { ConceptCard } from "./components/ConceptCard";
import { ComparisonPanel } from "./components/ComparisonPanel";
import { PracticeReport } from "./components/PracticeReport";
import { lessonContent } from "./data/lessonContent";

function App() {
  const { hero, footer } = lessonContent;
  return (
    <div className="lesson-shell">
      <header className="lesson-hero">
        <p className="lesson-label">{hero.label}</p>
        <h1>{hero.title}</h1>
        <p className="lesson-subtitle">{hero.subtitle}</p>
      </header>
      <main className="lesson-grid">
        <TimelineSection />
        <div className="lesson-aside">
          <ConceptCard />
          <ComparisonPanel />
        </div>
      </main>
      <footer className="lesson-footer">
        <PracticeReport />
        <p>{footer.note}</p>
      </footer>
    </div>
  );
}

export default App;
