import "./App.css";
import { HeaderHero } from "./components/HeaderHero";
import { TimelineCanvas } from "./components/TimelineCanvas";
import { ProjectIntro } from "./components/ProjectIntro";

function App() {
  return (
    <div className="app-shell">
      <HeaderHero />
      <ProjectIntro />
      <TimelineCanvas />
    </div>
  );
}

export default App;
