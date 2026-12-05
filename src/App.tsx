import React, { useState, useEffect } from 'react';
import { ThemeProvider } from './context/ThemeContext';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Projects } from './components/Projects';
import { About } from './components/About';
import { Workflow } from './components/Workflow';
import { Skills } from './components/Skills';
import { Experience } from './components/Experience';
import { Certificates } from './components/Certificates';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { CommandMenu } from './components/CommandMenu';

import { StarryBackground } from './components/StarryBackground';

function PortfolioContent() {
  const [activeSection, setActiveSection] = useState('home');
  const [isCommandMenuOpen, setIsCommandMenuOpen] = useState(false);

  // Global shortcut: ⌘K or Ctrl+K to toggle command palette
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setIsCommandMenuOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    const sectionIds = ['home', 'about', 'projects', 'workflow', 'skills', 'experience', 'certificates', 'contact'];

    const handleScroll = () => {
      const scrollPosition = window.scrollY + 180;

      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const id = sectionIds[i];
        const element = document.getElementById(id);
        if (element) {
          const top = element.offsetTop;
          if (scrollPosition >= top) {
            setActiveSection(id);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToProjects = () => {
    const projectsEl = document.getElementById('projects');
    if (projectsEl) {
      const topOffset = 80;
      const elementPosition = projectsEl.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - topOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] dark:bg-[#050510] text-zinc-900 dark:text-[#f4f4f5] transition-colors duration-250 relative selection:bg-blue-600/20 dark:selection:bg-cyan-500/30 selection:text-blue-700 dark:selection:text-cyan-200 antialiased">
      {/* Living Starry Cosmic Background in dark mode / 3D Perspective Grid in light mode */}
      <StarryBackground />

      {/* Light Mode Subtle Architectural Grid Texture */}
      <div
        className="fixed inset-0 pointer-events-none z-0 dark:hidden bg-[linear-gradient(to_right,rgba(148,163,184,0.18)_1px,transparent_1px),linear-gradient(to_bottom,rgba(148,163,184,0.18)_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:radial-gradient(ellipse_90%_70%_at_50%_35%,#000_65%,transparent_100%)] opacity-70"
        aria-hidden="true"
      />

      {/* Main Container */}
      <div className="relative z-10">
        <Navbar
          activeSection={activeSection}
          onOpenCommandMenu={() => setIsCommandMenuOpen(true)}
        />

        <main id="main-content">
          <Hero onViewProjectsClick={scrollToProjects} />
          <About />
          <Projects />
          <Workflow />
          <Skills />
          <Experience />
          <Certificates />
          <Contact />
        </main>

        <Footer />
      </div>

      {/* Global Command Palette */}
      <CommandMenu
        isOpen={isCommandMenuOpen}
        onClose={() => setIsCommandMenuOpen(false)}
      />
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <PortfolioContent />
    </ThemeProvider>
  );
}
