import React, { useState, useEffect } from 'react';
import { Menu, X, Search, Sun, Moon } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

interface NavbarProps {
  activeSection: string;
  onOpenCommandMenu: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ activeSection, onOpenCommandMenu }) => {
  const { theme, toggleTheme } = useTheme();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navLinks = [
    { id: 'home', label: 'Home', href: '#home' },
    { id: 'about', label: 'About', href: '#about' },
    { id: 'projects', label: 'Portfolio', href: '#projects' },
    { id: 'workflow', label: 'Workflow', href: '#workflow' },
    { id: 'skills', label: 'Skills', href: '#skills' },
    { id: 'experience', label: 'Experience', href: '#experience' },
    { id: 'contact', label: 'Contact', href: '#contact' },
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);
    const targetElement = document.querySelector(href);
    if (targetElement) {
      const topOffset = 80;
      const elementPosition = targetElement.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - topOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-40 py-3 sm:py-4 px-4 pointer-events-none">
      <div className="max-w-5xl mx-auto flex items-center justify-between gap-3">
        {/* Left: Brand Identity Lockup */}
        <a
          href="#home"
          onClick={(e) => handleNavClick(e, '#home')}
          className="pointer-events-auto flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/85 dark:bg-[#121215]/85 hover:bg-zinc-100 dark:hover:bg-[#18181c] border border-zinc-200/80 dark:border-white/[0.08] backdrop-blur-md transition-all shadow-sm group"
          aria-label="Fiqri Zulfikar Home"
        >
          <div className="w-5 h-5 rounded-full overflow-hidden bg-zinc-200 dark:bg-zinc-800 shrink-0 border border-black/10 dark:border-white/20">
            <img
              src="/images/fiqri.png"
              alt="Fiqri"
              className="w-full h-full object-cover object-top"
              onError={(e) => {
                const target = e.target as HTMLImageElement;
                if (!target.src.includes('src/assets/images/fiqri.png')) {
                  target.src = '/src/assets/images/fiqri.png';
                }
              }}
            />
          </div>
          <span className="text-xs font-semibold text-zinc-900 dark:text-white tracking-tight group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
            fiqrizulfikar
          </span>
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
        </a>

        {/* Center: Floating Capsule / Pill Menu with integrated Theme Toggle (matching ngorz.xyz) */}
        <nav
          className="pointer-events-auto hidden md:flex items-center gap-1 p-1 rounded-full bg-white/90 dark:bg-[#121215]/90 border border-zinc-200/80 dark:border-white/[0.08] backdrop-blur-xl shadow-lg shadow-black/5 dark:shadow-black/30"
          aria-label="Main Navigation"
        >
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className={`px-3.5 py-1 text-xs font-medium rounded-full transition-all duration-200 ${
                  isActive
                    ? 'bg-zinc-900 text-white dark:bg-zinc-800 dark:text-white shadow-sm'
                    : 'text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white hover:bg-black/[0.03] dark:hover:bg-white/[0.04]'
                }`}
              >
                {link.label}
              </a>
            );
          })}

          {/* Theme Toggle Button inside the Pill Navbar */}
          <button
            type="button"
            onClick={toggleTheme}
            className="p-1.5 ml-1 rounded-full text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white hover:bg-black/[0.04] dark:hover:bg-white/[0.06] transition-colors"
            title={theme === 'dark' ? 'Ganti ke Mode Terang' : 'Ganti ke Mode Gelap'}
            aria-label="Toggle theme"
          >
            {theme === 'dark' ? (
              <Sun className="w-3.5 h-3.5 text-amber-300 hover:text-amber-200" />
            ) : (
              <Moon className="w-3.5 h-3.5 text-zinc-700 hover:text-zinc-900" />
            )}
          </button>
        </nav>

        {/* Right: Quick Command Palette Button (⌘K) & Mobile Controls */}
        <div className="pointer-events-auto flex items-center gap-2">
          {/* Quick Command Palette Button */}
          <button
            type="button"
            onClick={onOpenCommandMenu}
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-full bg-white/85 dark:bg-[#121215]/85 hover:bg-zinc-100 dark:hover:bg-[#18181c] border border-zinc-200/80 dark:border-white/[0.08] text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white text-xs backdrop-blur-md transition-all shadow-sm"
            title="Buka menu cepat (Ctrl+K)"
          >
            <Search className="w-3.5 h-3.5" />
            <kbd className="hidden sm:inline-flex items-center px-1 py-0.2 text-[9px] font-mono text-zinc-500 dark:text-zinc-400 bg-zinc-100 dark:bg-white/[0.06] rounded border border-zinc-200 dark:border-white/[0.06]">
              ⌘K
            </kbd>
          </button>

          {/* Mobile Theme Toggle Button */}
          <button
            type="button"
            onClick={toggleTheme}
            className="md:hidden p-1.5 rounded-full bg-white/85 dark:bg-[#121215]/85 border border-zinc-200/80 dark:border-white/[0.08] text-zinc-600 dark:text-zinc-400 backdrop-blur-md"
            aria-label="Toggle theme"
          >
            {theme === 'dark' ? (
              <Sun className="w-4 h-4 text-amber-300" />
            ) : (
              <Moon className="w-4 h-4 text-zinc-700" />
            )}
          </button>

          {/* Mobile Hamburger Button */}
          <button
            type="button"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-1.5 rounded-full bg-white/85 dark:bg-[#121215]/85 border border-zinc-200/80 dark:border-white/[0.08] text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white backdrop-blur-md"
            aria-expanded={isMobileMenuOpen}
            aria-label="Toggle Navigation Menu"
          >
            {isMobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Floating Dropdown Menu */}
      {isMobileMenuOpen && (
        <div className="pointer-events-auto md:hidden max-w-xs mx-auto mt-2 p-2 bg-white/98 dark:bg-[#0e0e11]/98 border border-zinc-200 dark:border-white/[0.12] rounded-2xl shadow-2xl backdrop-blur-2xl">
          <nav className="flex flex-col gap-0.5" aria-label="Mobile Navigation">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className={`px-3 py-2 text-xs rounded-xl transition-colors flex items-center justify-between ${
                    isActive
                      ? 'text-white bg-zinc-900 dark:bg-zinc-800 font-semibold'
                      : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white hover:bg-black/[0.03] dark:hover:bg-white/[0.04]'
                  }`}
                >
                  <span>{link.label}</span>
                  {isActive && <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />}
                </a>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
};
