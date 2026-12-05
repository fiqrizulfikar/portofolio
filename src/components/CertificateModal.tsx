import React, { useEffect } from 'react';
import { Certificate } from '../data/certificates';
import { X, Award, CheckCircle, Calendar, ShieldCheck, Building2, ExternalLink } from 'lucide-react';

interface CertificateModalProps {
  certificate: Certificate | null;
  onClose: () => void;
}

export const CertificateModal: React.FC<CertificateModalProps> = ({ certificate, onClose }) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };

    if (certificate) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }

    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [certificate, onClose]);

  if (!certificate) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md animate-in fade-in duration-200"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cert-modal-title"
    >
      <div className="relative w-full max-w-xl bg-white dark:bg-[#121212] border border-zinc-200 dark:border-white/[0.1] rounded-2xl shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-zinc-200 dark:border-white/[0.08] bg-zinc-50 dark:bg-[#0E0E0E]">
          <div className="flex items-center gap-2.5">
            <Award className="w-5 h-5 text-blue-600 dark:text-blue-400" />
            <span className="text-xs font-mono text-zinc-500 dark:text-zinc-400 uppercase tracking-wider">
              {certificate.category}
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1 text-zinc-400 hover:text-zinc-900 dark:hover:text-white rounded-lg hover:bg-zinc-200 dark:hover:bg-white/[0.06] transition-colors"
            aria-label="Close certificate dialog"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Certificate Display Canvas */}
        <div className="p-6 space-y-6">
          {/* Certificate Decorative Border Container */}
          <div className="relative p-6 sm:p-8 rounded-xl bg-gradient-to-b from-zinc-50 to-white dark:from-[#18181B] dark:to-[#0F0F12] border-2 border-zinc-200 dark:border-white/[0.08] text-center shadow-inner">
            <div className="w-12 h-12 mx-auto rounded-full bg-blue-50 dark:bg-blue-600/10 border border-blue-200 dark:border-blue-500/20 flex items-center justify-center text-blue-600 dark:text-blue-400 mb-3">
              <ShieldCheck className="w-6 h-6" />
            </div>

            <div className="text-[11px] font-mono uppercase tracking-widest text-zinc-500 mb-1">
              Sertifikat Terverifikasi
            </div>

            <h3 id="cert-modal-title" className="text-xl font-bold text-zinc-900 dark:text-white tracking-tight mb-2">
              {certificate.title}
            </h3>

            <div className="flex items-center justify-center gap-2 text-xs text-zinc-600 dark:text-zinc-400 font-medium mb-4">
              <Building2 className="w-3.5 h-3.5 text-zinc-400 dark:text-zinc-500" />
              <span>{certificate.issuer}</span>
              <span className="text-zinc-400 dark:text-zinc-600" aria-hidden="true">·</span>
              <Calendar className="w-3.5 h-3.5 text-zinc-400 dark:text-zinc-500" />
              <span>{certificate.year}</span>
            </div>

            <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-300 max-w-md mx-auto leading-relaxed">
              {certificate.description}
            </p>
          </div>

          {/* Competency Skills Covered */}
          <div>
            <div className="text-xs font-semibold text-zinc-700 dark:text-zinc-300 uppercase tracking-wider font-mono text-[11px] mb-2.5">
              Kompetensi &amp; Topik yang Dikuasai
            </div>
            <div className="flex flex-wrap gap-2">
              {certificate.skills.map((skill, idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-1.5 px-2.5 py-1 text-xs rounded-lg bg-zinc-100 dark:bg-white/[0.04] text-zinc-700 dark:text-zinc-300 border border-zinc-200 dark:border-white/[0.06]"
                >
                  <CheckCircle className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                  <span>{skill}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 bg-zinc-50 dark:bg-[#0E0E0E] border-t border-zinc-200 dark:border-white/[0.08] flex items-center justify-between">
          <span className="text-xs text-zinc-500 dark:text-zinc-400 font-mono">
            ID: {certificate.id}
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-xs font-medium text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition-colors"
            >
              Tutup
            </button>
            {certificate.credentialUrl && (
              <a
                href={certificate.credentialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-500 rounded-lg transition-colors shadow-sm"
              >
                <span>Lihat Sertifikat Asli</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
