import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { JourneyTimeline } from './components/JourneyTimeline';
import { OpenSourceSection } from './components/OpenSourceSection';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsSection } from './components/SkillsSection';
import { CompetitiveProgramming } from './components/CompetitiveProgramming';
import { AboutSection, ContactAndFooter } from './components/AboutAndContact';

export function App() {
  return (
    <div className="min-h-screen bg-obsidian text-bone">
      <a
        href="#journey"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-sand focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:text-obsidian"
      >
        Skip to main content
      </a>
      <Navbar />
      <main>
        <Hero />
        <JourneyTimeline />
        <OpenSourceSection />
        <ProjectsSection />
        <SkillsSection />
        <CompetitiveProgramming />
        <AboutSection />
      </main>
      <ContactAndFooter />
    </div>
  );
}

export default App;
