import React, { useState, useEffect } from 'react';
import {
  ArrowRight,
  Send,
  Github,
  Linkedin,
  Instagram,
  Phone,
  FileText,
  Mail,
  X,
  Sparkles,
} from 'lucide-react';
import { LanyardBadge } from './LanyardBadge';

interface HeroProps {
  onViewProjectsClick: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onViewProjectsClick }) => {
  const [showCvModal, setShowCvModal] = useState(false);

  // Typewriter effect matching Image 1
  const titles = [
    'Full-Stack Developer',
    'GIS & Spatial Specialist',
    'Laravel & React Engineer',
    'Information Technology Student',
  ];
  const [titleIndex, setTitleIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentFullTitle = titles[titleIndex];
    let timeout: NodeJS.Timeout;

    if (!isDeleting) {
      if (displayedText.length < currentFullTitle.length) {
        timeout = setTimeout(() => {
          setDisplayedText(currentFullTitle.slice(0, displayedText.length + 1));
        }, 80);
      } else {
        // Pause at full word before deleting
        timeout = setTimeout(() => setIsDeleting(true), 2000);
      }
    } else {
      if (displayedText.length > 0) {
        timeout = setTimeout(() => {
          setDisplayedText(currentFullTitle.slice(0, displayedText.length - 1));
        }, 40);
      } else {
        setIsDeleting(false);
        setTitleIndex((prev) => (prev + 1) % titles.length);
      }
    }

    return () => clearTimeout(timeout);
  }, [displayedText, isDeleting, titleIndex]);

  const scrollToContact = () => {
    const el = document.getElementById('contact');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="pt-24 sm:pt-32 pb-12 sm:pb-16 relative overflow-hidden">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          
          {/* Left Column: Welcome Concept from Image 1 */}
          <div className="lg:col-span-7 flex flex-col items-start z-20">
            {/* Big Headline */}
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.08] mb-3">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 via-sky-400 to-cyan-300">
                Welcome to
              </span>
              <br />
              <span className="text-zinc-900 dark:text-white">
                My Portfolio
              </span>
            </h1>

            {/* Typewriter Subtitle */}
            <div className="flex items-center min-h-[32px] mb-5">
              <span className="text-base sm:text-lg font-mono font-semibold text-blue-600 dark:text-cyan-400">
                {displayedText}
              </span>
              <span className="w-[2px] h-5 bg-blue-600 dark:bg-cyan-400 ml-1 animate-pulse" />
            </div>

            {/* Narrative Paragraph matching Image 1 */}
            <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-300 leading-relaxed mb-8 max-w-xl">
              Berawal dari rasa penasaran, sekarang jadi passion. Aku suka bereksperimen dengan kode, mengeksplorasi teknologi baru, dan mengubah ide menjadi sesuatu yang nyata. Dari tampilan web yang menarik sampai sistem produksi yang andal, aku selalu berusaha bikin sesuatu yang bukan cuma keren dilihat, tapi juga nyaman digunakan.
            </p>

            {/* CTA Buttons matching Image 1 */}
            <div className="flex flex-wrap items-center gap-3.5 mb-10 w-full sm:w-auto">
              <button
                type="button"
                onClick={onViewProjectsClick}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-blue-600 hover:bg-blue-500 text-white font-semibold text-sm transition-all shadow-lg shadow-blue-600/30 active:scale-98"
              >
                <span>Lihat Projek</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={scrollToContact}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-zinc-900/90 hover:bg-zinc-800 text-white dark:bg-white/[0.06] dark:hover:bg-white/[0.12] border border-zinc-700/60 dark:border-white/15 font-semibold text-sm transition-all backdrop-blur-md shadow-sm active:scale-98"
              >
                <span>Hubungi Saya</span>
                <Send className="w-3.5 h-3.5 text-cyan-400" />
              </button>

              <button
                type="button"
                onClick={() => setShowCvModal(true)}
                className="inline-flex items-center justify-center gap-1.5 px-4 py-3 rounded-full bg-white dark:bg-[#121422] hover:bg-zinc-100 dark:hover:bg-[#1a1c30] border border-zinc-200 dark:border-white/[0.08] text-zinc-700 dark:text-zinc-300 text-xs sm:text-sm font-medium transition-all"
                title="Lihat Curriculum Vitae"
              >
                <FileText className="w-3.5 h-3.5 text-zinc-400" />
                <span>Curriculum Vitae</span>
              </button>
            </div>

            {/* "FIND ME" Strip matching Image 1 */}
            <div className="flex items-center gap-4 text-xs font-mono">
              <span className="font-bold tracking-widest text-zinc-500 dark:text-zinc-400 uppercase">
                FIND ME
              </span>
              <div className="flex items-center gap-2">
                <a
                  href="https://github.com/fiqrizulfikar"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-xl bg-white dark:bg-white/[0.05] hover:bg-zinc-100 dark:hover:bg-white/[0.12] border border-zinc-200 dark:border-white/10 text-zinc-700 dark:text-zinc-300 hover:text-blue-500 dark:hover:text-cyan-400 transition-colors shadow-sm"
                  aria-label="GitHub Profile"
                  title="GitHub"
                >
                  <Github className="w-4 h-4" />
                </a>

                <a
                  href="https://www.instagram.com/frzulfiikar/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-xl bg-white dark:bg-white/[0.05] hover:bg-zinc-100 dark:hover:bg-white/[0.12] border border-zinc-200 dark:border-white/10 text-zinc-700 dark:text-zinc-300 hover:text-pink-500 transition-colors shadow-sm"
                  aria-label="Instagram Profile"
                  title="Instagram"
                >
                  <Instagram className="w-4 h-4" />
                </a>

                <a
                  href="https://www.linkedin.com/in/fikri-zulfikar-356368374/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-xl bg-white dark:bg-white/[0.05] hover:bg-zinc-100 dark:hover:bg-white/[0.12] border border-zinc-200 dark:border-white/10 text-zinc-700 dark:text-zinc-300 hover:text-blue-500 dark:hover:text-cyan-400 transition-colors shadow-sm"
                  aria-label="LinkedIn Profile"
                  title="LinkedIn"
                >
                  <Linkedin className="w-4 h-4" />
                </a>

                <a
                  href="https://wa.me/6281445320703?text=Halo%20Fiqri,%20saya%20melihat%20portfolio%20Anda."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-xl bg-white dark:bg-white/[0.05] hover:bg-zinc-100 dark:hover:bg-white/[0.12] border border-zinc-200 dark:border-white/10 text-zinc-700 dark:text-zinc-300 hover:text-emerald-500 transition-colors shadow-sm"
                  aria-label="WhatsApp"
                  title="WhatsApp"
                >
                  <Phone className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Lanyard Hanging Badge from Image 1 */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end relative">
            <LanyardBadge />
          </div>

        </div>
      </div>

      {/* CV Modal */}
      {showCvModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-in fade-in duration-200">
          <div
            className="w-full max-w-md bg-white dark:bg-[#121422] border border-zinc-200 dark:border-white/[0.12] rounded-2xl shadow-2xl p-6 relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setShowCvModal(false)}
              className="absolute top-4 right-4 p-1.5 text-zinc-400 hover:text-zinc-900 dark:hover:text-white rounded-lg hover:bg-zinc-100 dark:hover:bg-white/[0.06]"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-3 mb-4">
              <div className="p-2.5 rounded-xl bg-blue-50 dark:bg-blue-600/15 text-blue-600 dark:text-blue-400 border border-blue-200 dark:border-blue-500/20">
                <FileText className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base font-bold text-zinc-900 dark:text-white font-display">Curriculum Vitae</h3>
                <p className="text-xs text-zinc-500 dark:text-zinc-400">M. Fiqri Zulfikar · Profil Profesional</p>
              </div>
            </div>

            <div className="space-y-3 text-xs text-zinc-700 dark:text-zinc-300 bg-zinc-50 dark:bg-[#0a0b14] p-4 rounded-xl border border-zinc-200/80 dark:border-white/[0.06] mb-5">
              <div>
                <div className="font-semibold text-zinc-900 dark:text-white text-sm">M. Fiqri Zulfikar</div>
                <div className="text-zinc-600 dark:text-zinc-400">S1 Teknologi Informasi · Universitas Muhammadiyah Semarang</div>
                <div className="text-zinc-500 mt-0.5">Semarang, Indonesia · fikrizulfikar588@gmail.com</div>
              </div>
              <div className="pt-2 border-t border-zinc-200 dark:border-white/[0.06]">
                <div className="font-semibold text-blue-600 dark:text-cyan-400">Spesialisasi:</div>
                <p className="text-zinc-600 dark:text-zinc-400 mt-0.5">
                  Full-Stack Web (Laravel, React, TypeScript, MySQL), GIS (QGIS Kartografi Desa), E-Learning (IQU.com).
                </p>
              </div>
              <div className="pt-2 border-t border-zinc-200 dark:border-white/[0.06]">
                <div className="font-semibold text-emerald-600 dark:text-emerald-400">Pengalaman Utama:</div>
                <p className="text-zinc-600 dark:text-zinc-400 mt-0.5">
                  Kerja Praktik di PKTJ Tegal (Pengembang simKGB) &amp; Pemetaan Desa Jatilor / Jerukgiling.
                </p>
              </div>
            </div>

            <div className="flex items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setShowCvModal(false)}
                className="px-4 py-2 text-xs font-medium text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition-colors"
              >
                Tutup
              </button>
              <a
                href="mailto:fikrizulfikar588@gmail.com?subject=Permintaan%20Dokumen%20CV%20-%20M.%20Fiqri%20Zulfikar"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold transition-colors shadow-sm"
              >
                <Mail className="w-3.5 h-3.5" />
                <span>Minta PDF Lengkap</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
