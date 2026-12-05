import React, { useState, useRef, useEffect, useMemo } from 'react';
import { skillCategories, SkillItem } from '../data/skills';
import {
  Code2,
  FileCode2,
  Atom,
  Palette,
  Layout,
  Layers,
  Flame,
  Server,
  Network,
  Database,
  CloudLightning,
  Smartphone,
  TerminalSquare,
  GitBranch,
  Github,
  Cpu,
  Zap,
  Map,
  Compass,
  Wifi,
  PenTool
} from 'lucide-react';

const iconMap: Record<string, React.ElementType> = {
  Atom,
  FileCode2,
  Code2,
  Palette,
  Layout,
  Layers,
  Flame,
  Server,
  Network,
  Database,
  CloudLightning,
  Smartphone,
  TerminalSquare,
  GitBranch,
  Github,
  Cpu,
  Zap,
  Map,
  Compass,
  Wifi,
  PenTool
};

interface PillarItem {
  title: string;
  tagline: string;
  description: string;
  stack: string[];
  icon: React.ElementType;
  accentColor: string;
}

// Subcomponent for Core Pillar Cards with staggered entrance
const CorePillarCard: React.FC<{ pillar: PillarItem; index: number }> = ({ pillar, index }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const Icon = pillar.icon;

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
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

  const staggerDelay = `${index * 130 + 50}ms`;

  return (
    <div
      ref={cardRef}
      style={{
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? 'translateY(0) scale(1)' : 'translateY(32px) scale(0.97)',
        filter: isVisible ? 'blur(0px)' : 'blur(4px)',
        transition: 'opacity 0.75s cubic-bezier(0.16, 1, 0.3, 1), transform 0.75s cubic-bezier(0.16, 1, 0.3, 1), filter 0.75s cubic-bezier(0.16, 1, 0.3, 1)',
        transitionDelay: staggerDelay,
      }}
      className="group p-5 sm:p-6 rounded-2xl bg-white dark:bg-[#0c0d18]/90 border border-zinc-200/90 dark:border-white/[0.08] hover:border-blue-500/50 dark:hover:border-cyan-400/40 shadow-sm transition-all duration-300 flex flex-col justify-between overflow-hidden relative"
    >
      <div className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-blue-500/0 dark:via-cyan-400/0 to-transparent group-hover:via-blue-500/80 dark:group-hover:via-cyan-400/80 transition-all duration-500 pointer-events-none" />

      <div>
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-zinc-100 dark:bg-white/[0.04] border border-zinc-200 dark:border-white/[0.06]">
              <Icon className={`w-4 h-4 ${pillar.accentColor}`} />
            </div>
            <div>
              <h3 className="font-display text-base font-bold text-zinc-900 dark:text-white tracking-tight">
                {pillar.title}
              </h3>
              <div className="text-[11px] font-mono text-zinc-500 dark:text-zinc-400">
                {pillar.tagline}
              </div>
            </div>
          </div>
        </div>

        <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed mb-4">
          {pillar.description}
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-1.5 pt-3 border-t border-zinc-200 dark:border-white/[0.06]">
        {pillar.stack.map((item) => (
          <span
            key={item}
            className="px-2.5 py-0.5 rounded-md text-[11px] font-mono bg-zinc-100 dark:bg-white/[0.03] text-zinc-700 dark:text-zinc-300 border border-zinc-200/80 dark:border-white/[0.06]"
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  );
};

// Item card for marquee ticker
const MarqueeSkillCard: React.FC<{ skill: SkillItem }> = ({ skill }) => {
  const Icon = iconMap[skill.iconName] || Code2;

  return (
    <div className="group/item flex items-center gap-3 px-4 py-2.5 rounded-xl bg-zinc-50 dark:bg-[#121422] border border-zinc-200/80 dark:border-white/[0.06] hover:border-blue-500/50 dark:hover:border-cyan-400/50 hover:bg-white dark:hover:bg-[#181a2e] hover:shadow-md transition-all duration-200 shrink-0 cursor-default select-none">
      <div className="p-1.5 rounded-lg bg-zinc-100 dark:bg-white/[0.05] text-zinc-700 dark:text-zinc-300 group-hover/item:text-blue-600 dark:group-hover/item:text-cyan-400 group-hover/item:bg-blue-50 dark:group-hover/item:bg-blue-600/10 transition-colors shrink-0">
        <Icon className="w-4 h-4" />
      </div>
      <div className="min-w-0 pr-1 text-left">
        <div className="text-xs font-semibold text-zinc-900 dark:text-white whitespace-nowrap">
          {skill.name}
        </div>
        <div className="text-[10px] text-zinc-500 dark:text-zinc-400 font-mono whitespace-nowrap">
          {skill.category}
        </div>
      </div>
    </div>
  );
};

export const Skills: React.FC = () => {
  const corePillars: PillarItem[] = [
    {
      title: 'Full-Stack Web Engineering',
      tagline: 'Modern Web & REST API',
      description: 'Pengembangan web reaktif, perancangan database relasional, dan integrasi RESTful API.',
      stack: ['Laravel', 'React', 'TypeScript', 'MySQL', 'Tailwind CSS', 'REST API'],
      icon: Server,
      accentColor: 'text-blue-600 dark:text-blue-400',
    },
    {
      title: 'GIS & Spatial Cartography',
      tagline: 'Geospasial & Kartografi',
      description: 'Digitasi poligon batas administratif, zonasi wilayah, dan kartografi tematik berstandar resmi.',
      stack: ['QGIS 3.x', 'Digitasi Vektor', 'Ina-Geoportal BIG', 'Google Satellite', 'Kartografi'],
      icon: Map,
      accentColor: 'text-emerald-600 dark:text-emerald-400',
    },
    {
      title: 'IoT & Telemetry Automation',
      tagline: 'Sensor Cerdas & Cloud',
      description: 'Otomasi sensor mikrokontroler ESP32 dan pengiriman data telemetri real-time Blynk.',
      stack: ['ESP32', 'Arduino C++', 'HC-SR04', 'PIR Sensor', 'Blynk IoT Cloud'],
      icon: Cpu,
      accentColor: 'text-amber-600 dark:text-amber-400',
    },
    {
      title: 'UI/UX & Desain Grafis',
      tagline: 'Antarmuka & Komunikasi Data',
      description: 'Perancangan antarmuka fungsional, design system, dan prototipe responsif di Figma.',
      stack: ['Figma', 'Canva', 'Design Systems', 'Responsive Layout', 'Clean UI'],
      icon: Palette,
      accentColor: 'text-purple-600 dark:text-purple-400',
    }
  ];

  // Distribute all skills into 2 balanced rows for the marquee
  const allSkills = useMemo(() => {
    return skillCategories.flatMap((c) => c.skills);
  }, []);

  // Row 1: Frontend, Tools, UI/Design
  const row1Skills = useMemo(() => {
    return allSkills.filter(
      (s) =>
        s.category === 'Frontend' ||
        s.category === 'Tools' ||
        s.name === 'Canva'
    );
  }, [allSkills]);

  // Row 2: Backend, Database, Mobile, GIS, Networking
  const row2Skills = useMemo(() => {
    return allSkills.filter(
      (s) =>
        s.category === 'Backend' ||
        s.category === 'Database' ||
        s.category === 'Mobile' ||
        s.category === 'Networking' ||
        s.name === 'QGIS'
    );
  }, [allSkills]);

  // Duplicate arrays to produce seamless continuous loop
  const row1Loop = useMemo(() => [...row1Skills, ...row1Skills], [row1Skills]);
  const row2Loop = useMemo(() => [...row2Skills, ...row2Skills], [row2Skills]);

  return (
    <section id="skills" className="py-10 sm:py-12 border-t border-zinc-200 dark:border-white/[0.06] relative">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-6 sm:mb-8">
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-zinc-900 dark:text-white">
            Spesialisasi &amp; Kemampuan Teknis
          </h2>
        </div>

        {/* 4 Core Pillars Bento Grid - Animate one by one */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-10">
          {corePillars.map((pillar, idx) => (
            <CorePillarCard key={pillar.title} pillar={pillar} index={idx} />
          ))}
        </div>

        {/* Direktori Alat & Teknologi - 2-Row Animated Running Marquee */}
        <div className="p-5 sm:p-6 rounded-2xl bg-white dark:bg-[#0c0d18]/90 border border-zinc-200/90 dark:border-white/[0.08] shadow-sm overflow-hidden">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6 pb-4 border-b border-zinc-200 dark:border-white/[0.06]">
            <div>
              <h3 className="font-display text-base font-bold text-zinc-900 dark:text-white tracking-tight">
                Direktori Alat &amp; Teknologi
              </h3>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
                Alat, bahasa pemrograman, dan ekosistem yang biasa saya gunakan
              </p>
            </div>
            <div className="flex items-center gap-2 text-[11px] font-mono text-zinc-400 dark:text-zinc-500">
              <span className="inline-block w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>Hover untuk jeda</span>
            </div>
          </div>

          {/* Marquee Ticker Container with Left & Right Gradient Shadows */}
          <div className="relative overflow-hidden py-1">
            {/* Edge fade masks */}
            <div className="pointer-events-none absolute inset-y-0 left-0 w-12 sm:w-24 bg-gradient-to-r from-white dark:from-[#0c0d18] to-transparent z-10" />
            <div className="pointer-events-none absolute inset-y-0 right-0 w-12 sm:w-24 bg-gradient-to-l from-white dark:from-[#0c0d18] to-transparent z-10" />

            {/* Baris 1: Animasi Berjalan dari Kanan ke Kiri */}
            <div className="flex overflow-hidden py-1.5 mb-3">
              <div className="animate-marquee-left flex items-center gap-3">
                {row1Loop.map((skill, idx) => (
                  <MarqueeSkillCard key={`row1-${skill.name}-${idx}`} skill={skill} />
                ))}
              </div>
            </div>

            {/* Baris 2: Animasi Berjalan dari Kiri ke Kanan */}
            <div className="flex overflow-hidden py-1.5">
              <div className="animate-marquee-right flex items-center gap-3">
                {row2Loop.map((skill, idx) => (
                  <MarqueeSkillCard key={`row2-${skill.name}-${idx}`} skill={skill} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
