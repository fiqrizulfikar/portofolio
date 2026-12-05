import React, { useState, useMemo } from 'react';
import { projects, Project } from '../data/projects';
import { ProjectCard } from './ProjectCard';
import { ProjectDetailModal } from './ProjectDetailModal';

export const Projects: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [activeFilter, setActiveFilter] = useState<string>('all');

  const filterTabs = [
    { id: 'all', label: 'Semua Projek' },
    { id: 'web', label: 'Web & Full-Stack' },
    { id: 'gis', label: 'GIS & Kartografi' },
    { id: 'platform', label: 'Edukasi & Platform' },
  ];

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'all') return projects;
    if (activeFilter === 'web') {
      return projects.filter(
        (p) =>
          p.id === 'simkgb' ||
          p.id === 'sitoko-toko-lancar' ||
          p.id === 'moneytrack' ||
          p.id === 'iqu'
      );
    }
    if (activeFilter === 'gis') {
      return projects.filter((p) => p.id === 'qgis');
    }
    if (activeFilter === 'platform') {
      return projects.filter((p) => p.id === 'iqu' || p.id === 'ecoburen');
    }
    return projects;
  }, [activeFilter]);

  return (
    <section id="projects" className="py-12 sm:py-14 border-t border-zinc-200/80 dark:border-white/[0.08] relative">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6 sm:mb-8">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-zinc-900 dark:text-white">
              Projek yang Pernah Saya Bangun
            </h2>
          </div>

          {/* Clean Segmented Filter Tabs */}
          <div className="flex flex-wrap items-center gap-1.5 p-1 rounded-2xl bg-zinc-100 dark:bg-[#121422] border border-zinc-200/90 dark:border-white/[0.08] shrink-0 self-start md:self-auto shadow-sm">
            {filterTabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveFilter(tab.id)}
                className={`px-3.5 py-1.5 text-xs font-medium rounded-xl transition-all ${
                  activeFilter === tab.id
                    ? 'bg-blue-600 text-white shadow-md shadow-blue-600/25 font-semibold'
                    : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white hover:bg-white/60 dark:hover:bg-white/[0.04]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* 3-Column Card Grid with Staggered Left Scroll Animation */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
          {filteredProjects.map((project, idx) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={idx}
              onSelect={(proj) => setSelectedProject(proj)}
            />
          ))}
        </div>
      </div>

      {/* Modal Detail View */}
      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
};
