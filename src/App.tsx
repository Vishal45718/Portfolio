import { AboutSection } from './sections/AboutSection';
import { ContactFooterSection } from './sections/ContactFooterSection';
import { HeroSection } from './sections/HeroSection';
import { MarqueeSection } from './sections/MarqueeSection';
import { ProjectsSection } from './sections/ProjectsSection';
import { ServicesSection } from './sections/ServicesSection';

export function App() {
  return (
    <main
      className="min-h-screen bg-[#0C0C0C]"
      style={{ overflowX: 'clip' }}
    >
      <HeroSection />
      <MarqueeSection />
      <AboutSection />
      <ServicesSection />
      <ProjectsSection />
      <ContactFooterSection />
    </main>
  );
}

export default App;
