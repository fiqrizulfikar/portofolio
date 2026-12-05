import React from 'react';
import {
  Code2,
  Briefcase,
  Map,
  ArrowUpRight,
  Send,
} from 'lucide-react';

export const About: React.FC = () => {
  const metrics = [
    { label: 'Projek Selesai', value: '5+', desc: 'Sistem Web & GIS Teruji', icon: Code2 },
    { label: 'Pengalaman Magang', value: '2', desc: 'PKTJ Tegal & AA Computer', icon: Briefcase },
    { label: 'Peta Administratif', value: '2 Desa', desc: 'Desa Jatilor & Jerukgiling', icon: Map },
  ];

  const scrollToContact = () => {
    const el = document.getElementById('contact');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToProjects = () => {
    const el = document.getElementById('projects');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="about" className="py-12 sm:py-16 border-t border-zinc-200/80 dark:border-white/[0.08] relative overflow-hidden">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Top Glitch / Echo Title "About Me" matching reference design */}
        <div className="text-center mb-8 sm:mb-10 relative">
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-zinc-900 dark:text-white relative z-10 select-none">
            About Me
          </h2>
          {/* Echo Glitch Duplicate Layer behind */}
          <span
            className="font-display text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-transparent select-none absolute top-0 left-1/2 -translate-x-1/2 z-0 opacity-25 pointer-events-none [webkit-text-stroke:1px_#38bdf8] -translate-y-1.5"
            aria-hidden="true"
          >
            About Me
          </span>
        </div>

        {/* 2-Column Balanced Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center mb-10 sm:mb-12">
          
          {/* Left Column: Greeting & Action Button */}
          <div className="lg:col-span-5 flex flex-col items-center lg:items-start text-center lg:text-left">
            <span className="font-display text-2xl sm:text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-sky-400 mb-1">
              Hi, I'm
            </span>
            
            <h3 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-zinc-900 dark:text-white leading-[1.12] mb-6">
              M. Fiqri<br className="hidden sm:inline" /> Zulfikar
            </h3>

            <button
              type="button"
              onClick={scrollToContact}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-blue-600 hover:bg-blue-500 text-white font-semibold text-xs sm:text-sm transition-all shadow-md shadow-blue-600/30 active:scale-98"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Hubungi Saya</span>
            </button>
          </div>

          {/* Right Column: Clean Bio Narrative */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            <div className="space-y-4 text-sm sm:text-base text-zinc-600 dark:text-zinc-300 leading-relaxed font-normal mb-6">
              <p>
                Saya adalah <strong className="text-zinc-900 dark:text-white font-semibold">Junior Developer</strong> yang berfokus pada pengembangan aplikasi web fungsional dan sistem informasi. Saya senang memadukan kode terstruktur, antarmuka bersih, dan integrasi database untuk menghadirkan produk digital yang bermanfaat.
              </p>
              <p>
                Dengan <span className="text-zinc-900 dark:text-white font-medium">Laravel, React, TypeScript, MySQL, dan QGIS</span>, saya merancang dan merealisasikan sistem operasional instansi maupun pemetaan spasial desa.
              </p>
            </div>

            <button
              type="button"
              onClick={scrollToProjects}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-white dark:bg-[#121422] hover:bg-zinc-100 dark:hover:bg-[#1a1c30] border border-zinc-200 dark:border-white/10 text-zinc-800 dark:text-zinc-200 hover:text-blue-600 dark:hover:text-cyan-400 font-mono font-semibold text-xs transition-all shadow-sm active:scale-98"
            >
              <span>&lt;/&gt; · Lihat Projek</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>

        </div>

        {/* 3 Clean Metric Counters */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {metrics.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="p-5 rounded-2xl bg-white dark:bg-[#0c0d18]/90 border border-zinc-200/90 dark:border-white/[0.08] shadow-sm hover:border-blue-500/40 dark:hover:border-cyan-400/40 transition-colors"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-2xl sm:text-3xl font-bold font-mono text-zinc-900 dark:text-white tracking-tight tabular-nums">
                    {item.value}
                  </span>
                  <Icon className="w-4 h-4 text-blue-500 dark:text-cyan-400" />
                </div>
                <div className="text-xs font-semibold text-zinc-800 dark:text-zinc-200">{item.label}</div>
                <div className="text-[11px] text-zinc-500 dark:text-zinc-400 mt-0.5">{item.desc}</div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
