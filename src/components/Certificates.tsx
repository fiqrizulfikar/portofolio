import React, { useState } from 'react';
import { certificates, Certificate } from '../data/certificates';
import { CertificateModal } from './CertificateModal';
import { Award, ExternalLink, Calendar, Building, ShieldCheck } from 'lucide-react';

export const Certificates: React.FC = () => {
  const [selectedCert, setSelectedCert] = useState<Certificate | null>(null);

  return (
    <section id="certificates" className="py-10 sm:py-12 border-t border-zinc-200 dark:border-white/[0.06] relative">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6 sm:mb-8">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-zinc-900 dark:text-white">
              Sertifikasi Teknis &amp; Lisensi Kompetensi
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 max-w-md leading-relaxed">
            Sertifikasi kursus resmi industri, pelatihan manajemen kepemimpinan, dan kompetensi teruji.
          </p>
        </div>

        {/* Certificate Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {certificates.map((cert) => (
            <div
              key={cert.id}
              className="group p-6 rounded-2xl bg-white dark:bg-[#0c0d18]/90 border border-zinc-200/90 dark:border-white/[0.08] hover:border-blue-500/50 dark:hover:border-cyan-400/40 transition-all duration-200 flex flex-col justify-between shadow-sm"
            >
              <div>
                {/* Header Lockup */}
                <div className="flex items-center justify-between gap-2 mb-3.5">
                  <div className="w-8 h-8 rounded-lg bg-blue-50 dark:bg-blue-600/10 border border-blue-200 dark:border-blue-500/20 flex items-center justify-center text-blue-600 dark:text-cyan-400">
                    <Award className="w-4 h-4" />
                  </div>
                  <span className="text-[11px] font-mono text-zinc-500 dark:text-zinc-400">
                    {cert.category}
                  </span>
                </div>

                {/* Certificate Title */}
                <h3 className="font-display text-base font-bold text-zinc-900 dark:text-white tracking-tight group-hover:text-blue-600 dark:group-hover:text-cyan-400 transition-colors mb-2">
                  {cert.title}
                </h3>

                {/* Issuer & Year */}
                <div className="flex items-center gap-3 text-xs text-zinc-500 dark:text-zinc-400 mb-3 font-mono">
                  <span className="flex items-center gap-1.5 text-zinc-700 dark:text-zinc-300">
                    <Building className="w-3.5 h-3.5 text-zinc-400 dark:text-zinc-500" />
                    <span>{cert.issuer}</span>
                  </span>
                  <span className="text-zinc-400 dark:text-zinc-600" aria-hidden="true">·</span>
                  <span className="flex items-center gap-1 text-zinc-500 dark:text-zinc-400">
                    <Calendar className="w-3.5 h-3.5 text-zinc-400 dark:text-zinc-500" />
                    <span>{cert.year}</span>
                  </span>
                </div>

                {/* Description */}
                <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed mb-4">
                  {cert.description}
                </p>

                {/* Skills Tags */}
                <div className="flex flex-wrap gap-1.5 mb-5">
                  {cert.skills.map((skill, idx) => (
                    <span
                      key={idx}
                      className="px-2 py-0.5 text-[10px] font-mono rounded bg-zinc-100 dark:bg-white/[0.03] text-zinc-700 dark:text-zinc-400 border border-zinc-200/80 dark:border-white/[0.06]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Button */}
              <div className="pt-3.5 border-t border-zinc-200 dark:border-white/[0.06] flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => setSelectedCert(cert)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 transition-colors"
                >
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>Lihat Kredensial</span>
                </button>

                {cert.credentialUrl && (
                  <a
                    href={cert.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-1.5 text-zinc-400 hover:text-zinc-900 dark:hover:text-white rounded-lg hover:bg-zinc-100 dark:hover:bg-white/[0.06] transition-colors"
                    aria-label={`Verifikasi ${cert.title}`}
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Modal View */}
      {selectedCert && (
        <CertificateModal
          certificate={selectedCert}
          onClose={() => setSelectedCert(null)}
        />
      )}
    </section>
  );
};
