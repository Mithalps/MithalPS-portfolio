import { useLayoutEffect, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Navbar } from '@/components/Navbar';
import { Sidebar } from '@/components/Sidebar';
import { StatusBar } from '@/components/StatusBar';
import { useActiveSection } from '@/hooks/useActiveSection';
import { useTheme } from '@/hooks/useTheme';
import { About } from '@/sections/About';
import { Contact } from '@/sections/Contact';
import { Education } from '@/sections/Education';
import { Experience } from '@/sections/Experience';
import { Hero } from '@/sections/Hero';
import { Projects } from '@/sections/Projects';
import { Skills } from '@/sections/Skills';

gsap.registerPlugin(ScrollTrigger);

const sectionIds = ['home', 'about', 'skills', 'work', 'journey', 'education', 'contact'];

function App() {
  const { theme, toggleTheme } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);
  const activeSection = useActiveSection(sectionIds);

  const navigateTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setMenuOpen(false);
  };

  useLayoutEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const context = gsap.context(() => {
      const intro = gsap.timeline({ defaults: { ease: 'power3.out' } });
      intro.fromTo('.topbar, .sidebar, .statusbar', { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.8, stagger: 0.08 })
        .fromTo('[data-hero-title]', { y: 48, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 1.1 }, '-=0.3')
        .fromTo('.hero__ambient', { scale: 0.75, autoAlpha: 0 }, { scale: 1, autoAlpha: 1, duration: 1.6 }, '-=0.9');

      gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((element) => {
        gsap.fromTo(element, { y: 28, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.8, ease: 'power2.out', scrollTrigger: { trigger: element, start: 'top 88%', once: true } });
      });
    });

    return () => context.revert();
  }, []);

  return (
    <div className="app-shell">
      <div className="ambient-grid" aria-hidden="true" />
      <Navbar theme={theme} onToggleTheme={toggleTheme} menuOpen={menuOpen} onToggleMenu={() => setMenuOpen((open) => !open)} />
      <Sidebar activeSection={activeSection} menuOpen={menuOpen} onNavigate={navigateTo} />
      <main>
        <Hero onNavigate={navigateTo} />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Education />
        <Contact />
      </main>
      <StatusBar currentSection={activeSection} />
    </div>
  );
}

export default App;
