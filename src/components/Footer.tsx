import React from 'react';
import { Github, Linkedin, Mail, Phone, Instagram, ArrowUp } from 'lucide-react';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-zinc-200 dark:border-white/[0.08] bg-white dark:bg-[#050510] py-12 relative transition-colors">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Brand & Copyright */}
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <div className="flex items-center gap-1.5 mb-2">
              <span className="font-display text-base font-bold tracking-tight text-zinc-900 dark:text-white">
                fiqrizulfikar<span className="text-blue-600 dark:text-cyan-400">.</span>
              </span>
              <span className="text-zinc-400 dark:text-zinc-600 text-xs font-mono">/</span>
              <span className="text-xs text-zinc-500 dark:text-zinc-400">M. Fiqri Zulfikar</span>
            </div>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              &copy; {new Date().getFullYear()} M. Fiqri Zulfikar. All rights reserved.
            </p>
            <p className="text-[11px] text-zinc-400 dark:text-zinc-500 mt-0.5">
              Built with React, TypeScript &amp; Tailwind CSS.
            </p>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-5">
            <a
              href="https://github.com/fiqrizulfikar"
              target="_blank"
              rel="noopener noreferrer"
              className="text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white transition-colors"
              aria-label="GitHub Profile"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href="https://www.linkedin.com/in/fikri-zulfikar-356368374/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white transition-colors"
              aria-label="LinkedIn Profile"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a
              href="mailto:fikrizulfikar588@gmail.com"
              className="text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white transition-colors"
              aria-label="Send Email"
            >
              <Mail className="w-4 h-4" />
            </a>
            <a
              href="https://wa.me/6281445320703?text=Halo%20Fiqri,%20saya%20menghubungi%20Anda%20melalui%20website%20portfolio"
              target="_blank"
              rel="noopener noreferrer"
              className="text-zinc-500 hover:text-emerald-600 dark:text-zinc-400 dark:hover:text-emerald-400 transition-colors"
              aria-label="WhatsApp (+62 814-4532-0703)"
            >
              <Phone className="w-4 h-4" />
            </a>
            <a
              href="https://www.instagram.com/frzulfiikar/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-zinc-500 hover:text-pink-600 dark:text-zinc-400 dark:hover:text-pink-400 transition-colors"
              aria-label="Instagram Profile (@frzulfiikar)"
            >
              <Instagram className="w-4 h-4" />
            </a>
            <button
              type="button"
              onClick={scrollToTop}
              className="ml-2 p-2 rounded-lg bg-zinc-100 dark:bg-white/[0.04] hover:bg-zinc-200 dark:hover:bg-white/[0.08] text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition-colors"
              aria-label="Scroll to top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
