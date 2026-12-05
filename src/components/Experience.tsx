import React, { useRef, useState, useEffect } from 'react';
import { experiences, ExperienceItem } from '../data/experience';
import { Briefcase, Building2, Calendar, CheckCircle2 } from 'lucide-react';

interface ExperienceCardProps {
  exp: ExperienceItem;
  index: number;
}

const ExperienceCard: React.FC<ExperienceCardProps> = ({ exp, index }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          if (cardRef.current) observer.unobserve(cardRef.current);
        }
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -30px 0px',
      }
    );

    if (cardRef.current) {
      observer.observe(cardRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const staggerDelay = `${index * 120 + 50}ms`;

  return (
    <div
      ref={cardRef}
      style={{
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? 'translateX(0)' : 'translateX(-28px)',
        filter: isVisible ? 'blur(0px)' : 'blur(3px)',
        transition: 'opacity 0.75s cubic-bezier(0.16, 1, 0.3, 1), transform 0.75s cubic-bezier(0.16, 1, 0.3, 1), filter 0.75s cubic-bezier(0.16, 1, 0.3, 1)',
        transitionDelay: staggerDelay,
      }}
      className="relative group"
    >
      {/* Clean Timeline Node Marker */}
      <div className="absolute -left-[31px] sm:-left-[39px] top-6 w-3.5 h-3.5 rounded-full bg-blue-600 dark:bg-cyan-400 ring-4 ring-[#fafafa] dark:ring-[#050510] transition-transform duration-200 group-hover:scale-125 z-10" />

      {/* Experience Card */}
      <div className="p-5 sm:p-6 rounded-2xl bg-white dark:bg-[#0c0d18]/90 border border-zinc-200/90 dark:border-white/[0.08] hover:border-blue-500/50 dark:hover:border-cyan-400/40 transition-all duration-300 shadow-sm overflow-hidden relative">
        <div className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-blue-500/0 dark:via-cyan-400/0 to-transparent group-hover:via-blue-500/80 dark:group-hover:via-cyan-400/80 transition-all duration-500 pointer-events-none" />

        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1.5 mb-2.5">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono text-zinc-500 dark:text-zinc-400 mb-1">
              <span className="text-blue-600 dark:text-cyan-400 font-semibold">{exp.type}</span>
              {exp.projectOrDivision && (
                <>
                  <span className="text-zinc-400 dark:text-zinc-600" aria-hidden="true">·</span>
                  <span>{exp.projectOrDivision}</span>
                </>
              )}
            </div>
            <h3 className="font-display text-lg font-bold text-zinc-900 dark:text-white tracking-tight">
              {exp.role}
            </h3>
            <div className="text-xs text-zinc-500 dark:text-zinc-400 flex items-center gap-1.5 mt-0.5">
              <Building2 className="w-3.5 h-3.5 text-zinc-400 dark:text-zinc-500 shrink-0" />
              <span>{exp.organization}</span>
            </div>
          </div>

          <div className="flex items-center gap-1 text-xs font-mono text-blue-600 dark:text-cyan-400 font-medium shrink-0 bg-blue-50 dark:bg-blue-600/10 px-2.5 py-1 rounded-md border border-blue-200/60 dark:border-blue-500/20">
            <Calendar className="w-3 h-3" />
            <span>{exp.period}</span>
          </div>
        </div>

        <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed mb-3">
          {exp.description}
        </p>

        {/* Highlights */}
        <div className="space-y-1.5 pt-2.5 border-t border-zinc-200 dark:border-white/[0.06]">
          {exp.highlights.map((item, idx) => (
            <div key={idx} className="flex items-start gap-2 text-xs text-zinc-600 dark:text-zinc-300">
              <span className="text-blue-500 dark:text-cyan-400 font-mono mt-0.5 text-sm leading-none">•</span>
              <span className="leading-relaxed">{item}</span>
            </div>
          ))}
        </div>

        {/* Technologies Tags */}
        {exp.technologies && exp.technologies.length > 0 && (
          <div className="flex flex-wrap gap-1.5 pt-3 border-t border-zinc-200/70 dark:border-white/[0.04] mt-3">
            {exp.technologies.map((tech) => (
              <span
                key={tech}
                className="px-2 py-0.5 rounded text-[10px] font-mono bg-zinc-100 dark:bg-white/[0.03] text-zinc-700 dark:text-zinc-400 border border-zinc-200/80 dark:border-white/[0.06]"
              >
                {tech}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export const Experience: React.FC = () => {
  return (
    <section id="experience" className="py-10 sm:py-12 border-t border-zinc-200 dark:border-white/[0.06] relative">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-6 sm:mb-8">
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-zinc-900 dark:text-white">
            Pengalaman &amp; Kontribusi
          </h2>
        </div>

        {/* Clean Vertical Timeline */}
        <div className="relative pl-6 sm:pl-8 border-l border-zinc-200 dark:border-white/[0.08] space-y-6">
          {experiences.map((exp, idx) => (
            <ExperienceCard key={exp.id} exp={exp} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
};
