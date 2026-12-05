import React, { useRef, useState, useEffect } from 'react';
import { Project } from '../data/projects';
import { ArrowUpRight, ArrowRight, ExternalLink, Sparkles, MapPin } from 'lucide-react';

interface ProjectCardProps {
  project: Project;
  index: number;
  onSelect: (project: Project) => void;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project, index, onSelect }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          // Once animated, unobserve to keep it visible
          if (cardRef.current) observer.unobserve(cardRef.current);
        }
      },
      {
        threshold: 0.15,
        rootMargin: '0px 0px -40px 0px',
      }
    );

    if (cardRef.current) {
      observer.observe(cardRef.current);
    }

    return () => observer.disconnect();
  }, []);

  // Compute staggered delay so they appear from left one by one
  const staggerDelay = `${(index % 3) * 130 + 60}ms`;

  return (
    <div
      ref={cardRef}
      onClick={() => onSelect(project)}
      style={{
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? 'translateX(0)' : 'translateX(-48px)',
        filter: isVisible ? 'blur(0px)' : 'blur(4px)',
        transition: 'opacity 0.75s cubic-bezier(0.16, 1, 0.3, 1), transform 0.75s cubic-bezier(0.16, 1, 0.3, 1), filter 0.75s cubic-bezier(0.16, 1, 0.3, 1)',
        transitionDelay: staggerDelay,
      }}
      className="group cursor-pointer relative flex flex-col justify-between rounded-2xl bg-white dark:bg-[#0c0d18]/90 border border-slate-200/90 dark:border-white/[0.08] hover:border-blue-500/50 dark:hover:border-cyan-400/40 p-4 sm:p-5 transition-all duration-300 shadow-[0_4px_20px_rgba(15,23,42,0.06)] hover:shadow-[0_12px_32px_rgba(15,23,42,0.12)] dark:shadow-none dark:hover:shadow-cyan-500/10 overflow-hidden"
    >
      {/* Subtle top glow highlight on hover (alfari.my.id inspired) */}
      <div className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-blue-500/0 dark:via-cyan-400/0 to-transparent group-hover:via-blue-500/80 dark:group-hover:via-cyan-400/80 transition-all duration-500 pointer-events-none" />

      <div>
        {/* 1. Preview Image Box */}
        <div className="relative aspect-[16/10] w-full rounded-xl overflow-hidden bg-zinc-100 dark:bg-zinc-950 border border-zinc-200/80 dark:border-white/[0.06] mb-4">
          <img
            src={project.image}
            alt={project.title}
            referrerPolicy="no-referrer"
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            onError={(e) => {
              const target = e.target as HTMLImageElement;
              if (project.id === 'sitoko-toko-lancar') {
                if (!target.src.includes('sitoko_store_dashboard.svg')) {
                  target.src = '/images/sitoko_store_dashboard.svg';
                } else {
                  target.src = '/src/assets/images/sitoko_store_dashboard_1790689124238.jpg';
                }
              } else if (project.id === 'simkgb') {
                if (!target.src.includes('simkgb_app_dashboard.svg')) {
                  target.src = '/images/simkgb_app_dashboard.svg';
                } else {
                  target.src = '/src/assets/images/simkgb_pktj_dashboard_1790687523911.jpg';
                }
              } else if (project.id === 'moneytrack') {
                if (!target.src.includes('moneytrack_app_showcase.svg')) {
                  target.src = '/images/moneytrack_app_showcase.svg';
                } else {
                  target.src = '/src/assets/images/moneytrack_app_showcase_1790690364516.jpg';
                }
              } else if (project.id === 'qgis' || project.id === 'peta-desa-jatilor-qgis') {
                if (!target.src.includes('src/assets/images/peta administrasi desa Jati lor2.png')) {
                  target.src = '/src/assets/images/peta administrasi desa Jati lor2.png';
                } else if (!target.src.includes('peta_desa_jatilor.png')) {
                  target.src = '/images/peta_desa_jatilor.png';
                } else {
                  target.src = '/images/qgis_peta_desa_jatilor.svg';
                }
              } else if (project.id === 'iqu') {
                if (!target.src.includes('src/assets/images/IQU.png')) {
                  target.src = '/src/assets/images/IQU.png';
                } else {
                  target.src = '/images/IQU.png';
                }
              } else {
                target.style.display = 'none';
              }
            }}
          />

          {/* Vignette contrast */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-40 group-hover:opacity-70 transition-opacity duration-300 pointer-events-none" />

          {/* Floating Category Tag on Image Top-Left */}
          <div className="absolute top-2.5 left-2.5 flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-black/75 border border-white/15 text-cyan-300 text-[10px] font-mono font-medium backdrop-blur-md shadow-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
            <span>{project.badge || project.role.split(' ')[0]}</span>
          </div>

          {/* Floating Year Tag on Image Top-Right */}
          {project.year && (
            <div className="absolute top-2.5 right-2.5 px-2 py-0.5 rounded-md bg-black/60 border border-white/10 text-zinc-300 text-[10px] font-mono backdrop-blur-md">
              {project.year}
            </div>
          )}

          {/* Dual Map Tag for QGIS */}
          {project.gallery && project.gallery.length > 1 && (
            <div className="absolute bottom-2.5 left-2.5 flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-black/85 border border-white/15 text-emerald-300 text-[10px] font-mono font-medium backdrop-blur-md">
              <MapPin className="w-3 h-3 text-emerald-400" />
              <span>2 Peta Wilayah (Grobogan &amp; Kendal)</span>
            </div>
          )}

          {/* Hover Arrow Icon Button */}
          <div className="absolute bottom-2.5 right-2.5 w-7 h-7 rounded-lg bg-blue-600/90 hover:bg-blue-600 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-200 shadow-md backdrop-blur-sm">
            <ArrowUpRight className="w-4 h-4" />
          </div>
        </div>

        {/* 2. Content Section */}
        <div className="space-y-1">
          <div className="flex items-baseline justify-between gap-2">
            <h3 className="font-display text-base sm:text-lg font-bold text-zinc-900 dark:text-white tracking-tight group-hover:text-blue-600 dark:group-hover:text-cyan-400 transition-colors">
              {project.title}
            </h3>
          </div>

          {project.subtitle && (
            <div className="text-xs font-mono text-blue-600 dark:text-cyan-400/90 font-medium truncate">
              {project.subtitle}
            </div>
          )}
        </div>

        {/* 3. Tech Stack Tags */}
        <div className="flex flex-wrap gap-1.5 mt-4 pt-3 border-t border-zinc-100 dark:border-white/[0.06]">
          {project.technologies.slice(0, 4).map((tech, idx) => (
            <span
              key={idx}
              className="px-2 py-0.5 rounded-md text-[10px] font-mono bg-zinc-100 dark:bg-white/[0.04] text-zinc-700 dark:text-zinc-300 border border-zinc-200/80 dark:border-white/[0.06]"
            >
              {tech}
            </span>
          ))}
          {project.technologies.length > 4 && (
            <span className="px-1.5 py-0.5 rounded-md text-[10px] font-mono text-zinc-500">
              +{project.technologies.length - 4}
            </span>
          )}
        </div>
      </div>

      {/* 4. Bottom Action Bar */}
      <div className="mt-4 pt-3 border-t border-zinc-100 dark:border-white/[0.06] flex items-center justify-between text-xs font-semibold">
        <span className="inline-flex items-center gap-1 text-blue-600 dark:text-cyan-400 group-hover:translate-x-1 transition-transform">
          <span>Detail Projek</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </span>

        {project.liveDemoUrl && (
          <span className="text-[11px] font-mono text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            <span>Live Demo</span>
          </span>
        )}
      </div>
    </div>
  );
};
