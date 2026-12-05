import React, { useState, useEffect } from 'react';
import { Project } from '../data/projects';
import {
  ArrowLeft,
  ChevronRight,
  ExternalLink,
  Github,
  MapPin,
  Layers,
  Code2,
  Globe,
  Maximize2,
} from 'lucide-react';

interface ProjectDetailModalProps {
  project: Project | null;
  onClose: () => void;
}

// Tech icon visual resolver for clean badge pills
const getTechIcon = (tech: string) => {
  const t = tech.toLowerCase();
  if (t.includes('html')) {
    return (
      <span className="w-4 h-4 rounded bg-[#E44D26] text-white flex items-center justify-center text-[10px] font-black">
        5
      </span>
    );
  }
  if (t.includes('css')) {
    return (
      <span className="w-4 h-4 rounded bg-[#264DE4] text-white flex items-center justify-center text-[10px] font-black">
        3
      </span>
    );
  }
  if (t.includes('javascript') || t === 'js') {
    return (
      <span className="w-4 h-4 rounded bg-[#F7DF1E] text-black flex items-center justify-center text-[10px] font-black">
        JS
      </span>
    );
  }
  if (t.includes('typescript') || t === 'ts') {
    return (
      <span className="w-4 h-4 rounded bg-[#3178C6] text-white flex items-center justify-center text-[10px] font-black">
        TS
      </span>
    );
  }
  if (t.includes('react')) {
    return <span className="text-cyan-400 font-bold text-xs">⚛</span>;
  }
  if (t.includes('laravel')) {
    return (
      <span className="w-4 h-4 rounded bg-[#FF2D20] text-white flex items-center justify-center text-[10px] font-bold">
        L
      </span>
    );
  }
  if (t.includes('php')) {
    return (
      <span className="w-4 h-4 rounded bg-[#777BB4] text-white flex items-center justify-center text-[9px] font-bold">
        php
      </span>
    );
  }
  if (t.includes('mysql')) {
    return (
      <span className="w-4 h-4 rounded bg-[#4479A1] text-white flex items-center justify-center text-[9px] font-bold">
        SQL
      </span>
    );
  }
  if (t.includes('qgis') || t.includes('gis')) {
    return (
      <span className="w-4 h-4 rounded bg-[#589632] text-white flex items-center justify-center text-[9px] font-bold">
        GIS
      </span>
    );
  }
  if (t.includes('flutter')) {
    return <span className="text-sky-400 font-bold text-xs">▲</span>;
  }
  if (t.includes('firebase')) {
    return (
      <span className="w-4 h-4 rounded bg-[#FFA611] text-black flex items-center justify-center text-[9px] font-bold">
        🔥
      </span>
    );
  }
  if (t.includes('tailwind')) {
    return <span className="text-teal-400 font-bold text-xs">🌊</span>;
  }
  return <Code2 className="w-3.5 h-3.5 text-blue-400" />;
};

export const ProjectDetailModal: React.FC<ProjectDetailModalProps> = ({ project, onClose }) => {
  const [activeMapIndex, setActiveMapIndex] = useState<number>(0);

  useEffect(() => {
    setActiveMapIndex(0);
  }, [project]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    if (project) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }

    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  const currentGalleryItem =
    project.gallery && project.gallery[activeMapIndex]
      ? project.gallery[activeMapIndex]
      : null;
  const displayedImage = currentGalleryItem ? currentGalleryItem.image : project.image;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 md:p-8 bg-black/85 backdrop-blur-xl overflow-y-auto animate-in fade-in duration-200"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-6xl bg-[#070913] border border-white/10 rounded-2xl sm:rounded-3xl shadow-[0_25px_70px_rgba(0,0,0,0.9)] p-5 sm:p-8 md:p-10 my-auto text-white overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Subtle Background Glow */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-cyan-600/10 rounded-full blur-3xl pointer-events-none" />

        {/* Top Navigation Bar: Back Pill & Breadcrumb matching reference Image */}
        <div className="flex items-center gap-3 sm:gap-4 mb-8 relative z-10">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#101322] hover:bg-[#181d33] border border-white/10 text-zinc-300 hover:text-white text-xs sm:text-sm font-medium transition-all shadow-sm active:scale-95"
            aria-label="Kembali ke daftar projek"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back</span>
          </button>

          {/* Breadcrumb: Projects > [Project Name] */}
          <div className="flex items-center gap-2 text-xs sm:text-sm font-mono text-zinc-400">
            <span
              onClick={onClose}
              className="hover:text-white cursor-pointer transition-colors"
            >
              Projects
            </span>
            <ChevronRight className="w-3.5 h-3.5 text-zinc-600" />
            <span className="text-white font-semibold truncate max-w-[200px] sm:max-w-none">
              {project.title}
            </span>
          </div>
        </div>

        {/* 2-Column Split matching reference Image 4 */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center relative z-10">
          
          {/* Left Column: Title, Description, Technologies Used, Action Buttons */}
          <div className="lg:col-span-5 flex flex-col justify-center">
            {project.year && (
              <div className="flex items-center gap-2 mb-2">
                <span className="px-2.5 py-0.5 rounded-md bg-white/5 border border-white/10 text-cyan-300 font-mono text-[11px] font-medium">
                  {project.year}
                </span>
                {project.badge && (
                  <span className="text-zinc-400 font-mono text-[11px]">
                    · {project.badge}
                  </span>
                )}
              </div>
            )}
            {/* Big Bold Headline */}
            <h1 className="font-display text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-tight uppercase leading-[1.08] mb-4">
              {project.title}
            </h1>

            {/* Clean, Non-AI Slop Human Description */}
            <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed mb-6 font-normal">
              {project.fullDescription || project.shortDescription}
            </p>

            {/* Technologies Used Section */}
            <div className="mb-6">
              <div className="flex items-center gap-2 text-xs sm:text-sm font-mono font-bold text-white mb-3 tracking-wide">
                <span className="text-cyan-400">&lt;/&gt;</span>
                <span>Technologies Used</span>
              </div>

              {/* Styled Badge Pills matching reference Image */}
              <div className="flex flex-wrap gap-2 sm:gap-2.5">
                {project.technologies.map((tech, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[#101322] border border-white/10 hover:border-cyan-400/40 text-xs font-mono font-medium text-zinc-200 transition-colors shadow-sm"
                  >
                    {getTechIcon(tech)}
                    <span>{tech}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Action Buttons: Live Demo & GitHub */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              {project.liveDemoUrl && (
                <a
                  href={project.liveDemoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold text-xs sm:text-sm transition-all shadow-md shadow-blue-600/30 active:scale-98"
                >
                  <Globe className="w-4 h-4" />
                  <span>Kunjungi Website</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}

              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#101322] hover:bg-[#1a1e36] border border-white/10 text-zinc-300 hover:text-white font-mono text-xs sm:text-sm transition-all shadow-sm"
                >
                  <Github className="w-4 h-4" />
                  <span>Repository</span>
                </a>
              )}
            </div>

            {/* Multi-Map switcher tabs if QGIS project */}
            {project.gallery && project.gallery.length > 1 && (
              <div className="mt-6 pt-5 border-t border-white/10">
                <div className="text-[11px] font-mono text-cyan-400 uppercase tracking-wider mb-2 font-semibold">
                  Pilih Wilayah Peta ({project.gallery.length} Desa):
                </div>
                <div className="flex gap-2">
                  {project.gallery.map((g, idx) => (
                    <button
                      key={g.id}
                      type="button"
                      onClick={() => setActiveMapIndex(idx)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-all border ${
                        activeMapIndex === idx
                          ? 'bg-blue-600 border-blue-400 text-white font-bold'
                          : 'bg-[#101322] border-white/10 text-zinc-400 hover:text-white'
                      }`}
                    >
                      {g.title}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right Column: Sleek Container with Device Showcase Mockup matching Image 4 */}
          <div className="lg:col-span-7 flex items-center justify-center">
            <div className="w-full rounded-2xl bg-[#0a0c18] border border-white/10 p-3 sm:p-5 shadow-2xl relative overflow-hidden group">
              {/* Subtle Ambient Glow */}
              <div className="absolute inset-0 bg-gradient-to-tr from-blue-600/5 via-transparent to-cyan-400/5 pointer-events-none" />

              {/* Image Frame */}
              <div className="relative rounded-xl overflow-hidden bg-black/60 border border-white/5 aspect-[16/10] sm:aspect-[16/9] flex items-center justify-center">
                <img
                  src={displayedImage}
                  alt={currentGalleryItem ? currentGalleryItem.title : project.title}
                  className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-[1.02]"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    if (project.id === 'sitoko-toko-lancar') {
                      target.src = '/src/assets/images/sitoko_store_dashboard_1790689124238.jpg';
                    } else if (project.id === 'simkgb') {
                      target.src = '/src/assets/images/simkgb_pktj_dashboard_1790687523911.jpg';
                    } else if (project.id === 'moneytrack') {
                      target.src = '/src/assets/images/moneytrack_app_showcase_1790690364516.jpg';
                    } else if (project.id === 'iqu') {
                      target.src = '/images/IQU.png';
                    } else if (project.id === 'qgis') {
                      target.src =
                        activeMapIndex === 0
                          ? '/src/assets/images/peta administrasi desa Jati lor2.png'
                          : '/src/assets/images/peta adminstrasi desa jeruk giling.png';
                    }
                  }}
                />

                {/* Quick zoom / Full-res button */}
                <a
                  href={displayedImage}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="absolute bottom-3 right-3 p-2 rounded-lg bg-black/80 hover:bg-black text-white text-xs border border-white/20 backdrop-blur-md transition-all opacity-0 group-hover:opacity-100 shadow-lg"
                  title="Buka gambar resolusi penuh di tab baru"
                >
                  <Maximize2 className="w-4 h-4 text-cyan-400" />
                </a>
              </div>

              {/* Caption Tag below preview */}
              <div className="mt-3 flex items-center justify-between text-[11px] font-mono text-zinc-400 px-1">
                <span className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-400" />
                  <span>
                    {currentGalleryItem
                      ? `${currentGalleryItem.title} · ${currentGalleryItem.location}`
                      : `${project.title} · ${project.role}`}
                  </span>
                </span>
                <span className="text-zinc-500">{project.year || '2024'}</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};
