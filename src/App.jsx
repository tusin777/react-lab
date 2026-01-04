import CourseExtras from "./components/CourseExtras.jsx";
import CourseIntro from "./components/CourseIntro.jsx";
import CourseModules from "./components/CourseModules.jsx";

function App() {
  return (
    <div className="App">
      <h1>Урок 0: Вводный урок</h1>
      <CourseIntro />
      <CourseModules />
      <CourseExtras />
    </div>
  );
}

export default App;
