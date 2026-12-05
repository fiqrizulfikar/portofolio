import React, { useRef, useState, useEffect } from 'react';
import { Compass, Database, Terminal, CheckCircle2 } from 'lucide-react';

interface WorkflowStep {
  step: string;
  title: string;
  tagline: string;
  icon: React.ElementType;
  description: string;
  keyPoints: string[];
}

interface WorkflowCardProps {
  item: WorkflowStep;
  index: number;
}

const WorkflowCard: React.FC<WorkflowCardProps> = ({ item, index }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const Icon = item.icon;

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

  // Compute staggered delay so they appear sequentially from the right
  const staggerDelay = `${(index % 4) * 140 + 60}ms`;

  return (
    <div
      ref={cardRef}
      style={{
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? 'translateX(0)' : 'translateX(48px)',
        filter: isVisible ? 'blur(0px)' : 'blur(4px)',
        transition: 'opacity 0.75s cubic-bezier(0.16, 1, 0.3, 1), transform 0.75s cubic-bezier(0.16, 1, 0.3, 1), filter 0.75s cubic-bezier(0.16, 1, 0.3, 1)',
        transitionDelay: staggerDelay,
      }}
      className="group relative p-5 rounded-2xl bg-white dark:bg-[#0c0d18]/90 border border-zinc-200/90 dark:border-white/[0.08] hover:border-blue-500/50 dark:hover:cyan-400/40 shadow-sm transition-all duration-300 flex flex-col justify-between overflow-hidden"
    >
      {/* Subtle top glow highlight on hover */}
      <div className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-blue-500/0 dark:via-cyan-400/0 to-transparent group-hover:via-blue-500/80 dark:group-hover:via-cyan-400/80 transition-all duration-500 pointer-events-none" />

      <div>
        {/* Step Number & Icon */}
        <div className="flex items-center justify-between mb-4">
          <span className="text-xl font-mono font-bold text-zinc-300 dark:text-zinc-600 group-hover:text-blue-600 dark:group-hover:text-cyan-400 transition-colors">
            {item.step}
          </span>
          <div className="p-2 rounded-xl bg-zinc-100 dark:bg-white/[0.04] border border-zinc-200 dark:border-white/[0.06] text-zinc-700 dark:text-zinc-400 group-hover:text-zinc-950 dark:group-hover:text-white transition-colors">
            <Icon className="w-4 h-4" />
          </div>
        </div>

        <div className="text-[11px] font-mono text-blue-600 dark:text-cyan-400 font-medium mb-1">
          {item.tagline}
        </div>
        <h3 className="font-display text-base font-bold text-zinc-900 dark:text-white mb-2 tracking-tight">
          {item.title}
        </h3>
        <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed mb-4">
          {item.description}
        </p>
      </div>

      {/* Key Points */}
      <div className="pt-3 border-t border-zinc-200 dark:border-white/[0.06] space-y-1">
        {item.keyPoints.map((point, pIdx) => (
          <div key={pIdx} className="flex items-start gap-1.5 text-[11px] text-zinc-600 dark:text-zinc-400">
            <span className="text-blue-500 dark:text-cyan-400 font-mono mt-0.5">•</span>
            <span>{point}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export const Workflow: React.FC = () => {
  const steps: WorkflowStep[] = [
    {
      step: '01',
      title: 'Riset & Kebutuhan',
      tagline: 'Eksplorasi Masalah',
      icon: Compass,
      description: 'Identifikasi alur kerja, kebutuhan pengguna, dan batasan teknis sistem.',
      keyPoints: [
        'Wawancara kebutuhan & observasi alur',
        'Penetapan batasan teknis solusi'
      ]
    },
    {
      step: '02',
      title: 'Arsitektur & Desain',
      tagline: 'Fondasi Sistem',
      icon: Database,
      description: 'Penyusunan skema database relasional, antarmuka efisien, dan struktur data.',
      keyPoints: [
        'Skema relasional & alur entitas',
        'Wireframe antarmuka fungsional'
      ]
    },
    {
      step: '03',
      title: 'Rekayasa & Integrasi',
      tagline: 'Implementasi Kode',
      icon: Terminal,
      description: 'Pengembangan web modular, REST API terproteksi, dan pemrosesan data geospasial.',
      keyPoints: [
        'Komponen modular & type-safe',
        'Validasi data & integrasi API'
      ]
    },
    {
      step: '04',
      title: 'Pengujian & Delivery',
      tagline: 'Validasi & Rilis',
      icon: CheckCircle2,
      description: 'Uji coba fungsi menyeluruh, verifikasi hasil, dan dokumentasi operasional.',
      keyPoints: [
        'Pengujian alur pengguna',
        'Dokumentasi & serah terima'
      ]
    }
  ];

  return (
    <section id="workflow" className="py-10 sm:py-12 border-t border-zinc-200 dark:border-white/[0.06] relative">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-6 sm:mb-8">
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-zinc-900 dark:text-white">
            Alur Pengerjaan Sistem
          </h2>
        </div>

        {/* Steps Grid - Animate smoothly emerging from right */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {steps.map((item, idx) => (
            <WorkflowCard key={item.step} item={item} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
};
