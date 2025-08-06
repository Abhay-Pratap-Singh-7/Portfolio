import HorizontalNav from '@/components/common/HorizontalNav';
import Hero from '@/components/sections/Hero';
import About from '@/components/sections/About';
import Projects from '@/components/sections/Projects';
import Contact from '@/components/sections/Contact';

export default function Home() {
  return (
    <div className="relative">
      <HorizontalNav />
      <main className="h-scroll-container ml-16">
        <div id="hero" className="h-scroll-section">
          <Hero />
        </div>
        <div id="about" className="h-scroll-section bg-secondary">
          <About />
        </div>
        <div id="projects" className="h-scroll-section h-scroll-section-projects">
          <Projects />
        </div>
        <div id="contact" className="h-scroll-section bg-secondary">
          <Contact />
        </div>
      </main>
    </div>
  );
}
