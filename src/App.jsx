import { Analytics } from '@vercel/analytics/react';
import Navbar from './components/Navbar';
import Scene from './components/Scene';
import Hero from './sections/Hero';
import About from './sections/About';
import Projects from './sections/Projects';
import Achievements from './sections/Achievements';
import Contact from './sections/Contact';
import Snowfall from './winter/Snowfall';
import WinterToggle from './winter/WinterToggle';
import { useWinterTheme } from './winter/useWinterTheme';
import './winter/winter.css';

function App() {
  const { inSeason, isWinter, greeting, toggle } = useWinterTheme();

  return (
    <div className={isWinter ? 'winter' : undefined}>
      <Navbar />
      <div style={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', zIndex: -1, pointerEvents: 'none' }}>
        {isWinter ? <Snowfall /> : <Scene />}
      </div>
      <main className="content">
        <Hero greeting={greeting} />
        <About />
        <Projects />
        <Achievements />
        <Contact />
      </main>
      {inSeason && <WinterToggle isWinter={isWinter} onToggle={toggle} />}
      <Analytics />
    </div>
  );
}

export default App;
