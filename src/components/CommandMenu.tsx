import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  Search,
  X,
  FileCode2,
  FolderGit2,
  Briefcase,
  Award,
  Mail,
  MessageSquare,
  Github,
  Linkedin,
  Copy,
  Check,
  Download,
  Layers,
  Sparkles,
  ArrowRight
} from 'lucide-react';
import { projects } from '../data/projects';

interface CommandMenuProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectProject?: (projectId: string) => void;
  onDownloadCv?: () => void;
}

export const CommandMenu: React.FC<CommandMenuProps> = ({
  isOpen,
  onClose,
  onSelectProject,
  onDownloadCv
}) => {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  // Focus input when opened
  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setSelectedIndex(0);
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [isOpen]);

  // Handle keyboard shortcut escape
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const quickActions = [
    {
      id: 'copy-email',
      title: 'Salin Alamat Email',
      subtitle: 'fikrizulfikar588@gmail.com',
      icon: copiedEmail ? Check : Copy,
      category: 'Aksi Cepat',
      action: () => {
        navigator.clipboard.writeText('fikrizulfikar588@gmail.com');
        setCopiedEmail(true);
        setTimeout(() => {
          setCopiedEmail(false);
          onClose();
        }, 1200);
      }
    },
    {
      id: 'chat-wa',
      title: 'Chat WhatsApp Langsung',
      subtitle: '+62 814-4532-0703',
      icon: MessageSquare,
      category: 'Aksi Cepat',
      action: () => {
        window.open('https://wa.me/6281445320703?text=Halo%20Fiqri,%20saya%20melihat%20portofolio%20Anda%20dan%20tertarik%20untuk%20berdiskusi.', '_blank');
        onClose();
      }
    },
    {
      id: 'download-cv',
      title: 'Unduh Curriculum Vitae (CV)',
      subtitle: 'Format PDF Resmi M. Fiqri Zulfikar',
      icon: Download,
      category: 'Aksi Cepat',
      action: () => {
        if (onDownloadCv) onDownloadCv();
        onClose();
      }
    },
    {
      id: 'open-github',
      title: 'Kunjungi Profil GitHub',
      subtitle: 'github.com/fiqrizulfikar',
      icon: Github,
      category: 'Tautan Luar',
      action: () => {
        window.open('https://github.com/fiqrizulfikar', '_blank');
        onClose();
      }
    },
    {
      id: 'open-linkedin',
      title: 'Kunjungi Profil LinkedIn',
      subtitle: 'linkedin.com/in/fikri-zulfikar-356368374',
      icon: Linkedin,
      category: 'Tautan Luar',
      action: () => {
        window.open('https://www.linkedin.com/in/fikri-zulfikar-356368374/', '_blank');
        onClose();
      }
    }
  ];

  const sectionLinks = [
    { id: 'sec-home', title: 'Overview & Profil', subtitle: 'Halaman utama & identitas', icon: Sparkles, category: 'Navigasi', href: '#home' },
    { id: 'sec-projects', title: 'Yang Sudah Saya Buat', subtitle: 'Karya web, QGIS & e-learning', icon: FolderGit2, category: 'Navigasi', href: '#projects' },
    { id: 'sec-about', title: 'Tentang Saya', subtitle: 'Latar belakang & filosofi', icon: Layers, category: 'Navigasi', href: '#about' },
    { id: 'sec-workflow', title: 'Metodologi Kerja', subtitle: '4 tahapan rekayasa & delivery', icon: FileCode2, category: 'Navigasi', href: '#workflow' },
    { id: 'sec-skills', title: 'Spesialisasi & Keahlian', subtitle: 'Full-Stack, GIS & Desain', icon: Briefcase, category: 'Navigasi', href: '#skills' },
    { id: 'sec-experience', title: 'Pengalaman & Rekam Jejak', subtitle: 'PKTJ Tegal, HMTI, KKN', icon: Award, category: 'Navigasi', href: '#experience' },
    { id: 'sec-certificates', title: 'Sertifikasi & Lisensi', subtitle: 'Kompetensi terverifikasi', icon: Award, category: 'Navigasi', href: '#certificates' },
    { id: 'sec-contact', title: 'Hubungi & Kolaborasi', subtitle: 'WhatsApp, email, dan ketersediaan', icon: Mail, category: 'Navigasi', href: '#contact' },
  ];

  const projectItems = projects.map(p => ({
    id: `project-${p.id}`,
    title: p.title,
    subtitle: `${p.badge || p.role} · ${p.technologies.slice(0, 3).join(', ')}`,
    icon: FolderGit2,
    category: 'Proyek Terpilih',
    action: () => {
      if (onSelectProject) onSelectProject(p.id);
      const el = document.getElementById('projects');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
      onClose();
    }
  }));

  const allItems = useMemo(() => {
    return [
      ...quickActions,
      ...sectionLinks.map(s => ({
        ...s,
        action: () => {
          const el = document.querySelector(s.href);
          if (el) el.scrollIntoView({ behavior: 'smooth' });
          onClose();
        }
      })),
      ...projectItems
    ];
  }, [copiedEmail]);

  const filteredItems = useMemo(() => {
    if (!query.trim()) return allItems;
    const lower = query.toLowerCase();
    return allItems.filter(item =>
      item.title.toLowerCase().includes(lower) ||
      item.subtitle.toLowerCase().includes(lower) ||
      item.category.toLowerCase().includes(lower)
    );
  }, [allItems, query]);

  // Key navigation (up / down / enter)
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex(prev => (prev + 1) % Math.max(1, filteredItems.length));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex(prev => (prev - 1 + filteredItems.length) % Math.max(1, filteredItems.length));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      const item = filteredItems[selectedIndex];
      if (item && item.action) {
        item.action();
      }
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4 bg-black/70 backdrop-blur-md animate-in fade-in duration-200">
      <div
        className="w-full max-w-xl bg-white dark:bg-[#0e0e11] border border-zinc-200 dark:border-white/[0.12] rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[75vh]"
        onClick={e => e.stopPropagation()}
      >
        {/* Search Input Bar */}
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-zinc-200 dark:border-white/[0.08]">
          <Search className="w-4 h-4 text-zinc-400 shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={e => {
              setQuery(e.target.value);
              setSelectedIndex(0);
            }}
            onKeyDown={handleKeyDown}
            placeholder="Ketik untuk mencari proyek, navigasi, atau aksi cepat..."
            className="w-full bg-transparent text-sm text-zinc-900 dark:text-white placeholder-zinc-400 dark:placeholder-zinc-500 focus:outline-none"
          />
          {query ? (
            <button
              onClick={() => setQuery('')}
              className="p-1 text-zinc-400 hover:text-zinc-900 dark:hover:text-white rounded"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          ) : (
            <kbd className="hidden sm:inline-block px-1.5 py-0.5 text-[10px] font-mono text-zinc-500 dark:text-zinc-400 bg-zinc-100 dark:bg-white/[0.06] rounded border border-zinc-200 dark:border-white/[0.08]">
              ESC
            </kbd>
          )}
        </div>

        {/* Results List */}
        <div className="overflow-y-auto p-2 divide-y divide-transparent space-y-1">
          {filteredItems.length === 0 ? (
            <div className="py-12 text-center text-sm text-zinc-400 dark:text-zinc-500">
              Tidak ada hasil yang cocok dengan "{query}"
            </div>
          ) : (
            filteredItems.map((item, idx) => {
              const Icon = item.icon;
              const isSelected = idx === selectedIndex;
              return (
                <button
                  key={item.id}
                  onClick={item.action}
                  onMouseEnter={() => setSelectedIndex(idx)}
                  className={`w-full text-left flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl transition-all ${
                    isSelected
                      ? 'bg-blue-50 dark:bg-blue-600/15 text-blue-900 dark:text-white border border-blue-200 dark:border-blue-500/30'
                      : 'text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-white/[0.04] border border-transparent'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className={`p-1.5 rounded-lg shrink-0 ${isSelected ? 'bg-blue-100 dark:bg-blue-500/20 text-blue-600 dark:text-blue-400' : 'bg-zinc-100 dark:bg-white/[0.04] text-zinc-500 dark:text-zinc-400'}`}>
                      <Icon className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-xs font-semibold tracking-tight truncate text-zinc-900 dark:text-white">
                        {item.title}
                      </div>
                      <div className="text-[11px] text-zinc-500 dark:text-zinc-400 truncate">
                        {item.subtitle}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-zinc-100 dark:bg-white/[0.03] text-zinc-500 dark:text-zinc-400 border border-zinc-200 dark:border-white/[0.04]">
                      {item.category}
                    </span>
                    {isSelected && <ArrowRight className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />}
                  </div>
                </button>
              );
            })
          )}
        </div>

        {/* Footer shortcuts */}
        <div className="px-4 py-2.5 bg-zinc-50 dark:bg-[#09090b] border-t border-zinc-200 dark:border-white/[0.06] flex items-center justify-between text-[11px] text-zinc-500">
          <div className="flex items-center gap-3">
            <span>Navigasi: <kbd className="font-mono text-zinc-600 dark:text-zinc-400">↑</kbd> <kbd className="font-mono text-zinc-600 dark:text-zinc-400">↓</kbd></span>
            <span>Pilih: <kbd className="font-mono text-zinc-600 dark:text-zinc-400">↵</kbd></span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
            <span className="text-zinc-600 dark:text-zinc-400 font-medium">M. Fiqri Zulfikar</span>
          </div>
        </div>
      </div>
    </div>
  );
};
