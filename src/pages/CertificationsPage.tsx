import { useMemo, useState, useEffect } from 'react';
import { Download, ExternalLink, Eye, X, Layers } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { Layout } from '../components/Layout';
import { MarbleCover } from '../components/MarbleCover';
import rawCertificates from '../data/certificates.json';
import { assetUrl } from '../utils/assetUrl';

interface CertEntry {
  id: string;
  title: string;
  provider: string;
  thumbLabel: string;
  category: string;
  certId?: string | null;
  note?: string;
  count?: number;
  file: string;
  type: 'pdf' | 'image';
  isBundle?: boolean;
}

const CATEGORIES = ['All', 'CodeChef', 'Saylor', 'MongoDB', 'NPTEL', 'Others'] as const;
type Category = (typeof CATEGORIES)[number];

export function CertificationsPage() {
  const [activeCategory, setActiveCategory] = useState<Category>('All');
  const [selectedCert, setSelectedCert] = useState<CertEntry | null>(null);

  const allCertificates = rawCertificates as CertEntry[];

  const filteredCertificates = useMemo(() => {
    if (activeCategory === 'All') return allCertificates;
    return allCertificates.filter((c) => c.category === activeCategory);
  }, [activeCategory, allCertificates]);

  const countsByCategory = useMemo(() => {
    const map: Record<string, number> = { All: allCertificates.length };
    for (const c of allCertificates) {
      map[c.category] = (map[c.category] || 0) + 1;
    }
    return map;
  }, [allCertificates]);

  useEffect(() => {
    if (!selectedCert) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedCert(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selectedCert]);

  return (
    <Layout
      title="Certifications"
      description="Verified certificates earned by Maheswaran S across CodeChef (19 merged into one PDF), MongoDB, Saylor University, NPTEL, Cisco, HackerRank, IIT Bombay, NASSCOM, and Hyring."
    >
      <div className="max-w-2xl">
        <p className="font-mono text-xs font-medium tracking-[0.22em] text-slate-500 uppercase dark:text-slate-400">
          Verified Credentials
        </p>
        <h1 className="mt-2 font-display text-4xl font-extrabold tracking-tight text-slate-950 dark:text-white sm:text-5xl">
          Certifications
        </h1>
        <p className="mt-3 text-base text-slate-600 dark:text-slate-400">
          All 19 CodeChef certificates are bundled into one date-interleaved PDF, alongside
          individual certificates from Saylor, MongoDB, NPTEL, and other platforms.
        </p>
      </div>

      {/* Category Filter Tabs */}
      <div
        role="tablist"
        aria-label="Filter certificates by platform"
        className="mt-8 flex flex-wrap gap-2"
      >
        {CATEGORIES.map((cat) => {
          const isActive = activeCategory === cat;
          return (
            <button
              key={cat}
              role="tab"
              type="button"
              aria-selected={isActive}
              onClick={() => setActiveCategory(cat)}
              className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold transition-all ${
                isActive
                  ? 'border-slate-950 bg-slate-950 text-white shadow-sm dark:border-white dark:bg-white dark:text-slate-950'
                  : 'border-slate-200 bg-white text-slate-700 hover:border-slate-400 hover:text-slate-950 dark:border-white/15 dark:bg-[#171a21] dark:text-slate-300 dark:hover:border-white/30 dark:hover:text-white'
              }`}
            >
              <span>{cat}</span>
              <span
                className={`rounded-full px-1.5 py-0.5 font-mono text-[10px] ${
                  isActive
                    ? 'bg-white/20 text-white dark:bg-slate-950/15 dark:text-slate-950'
                    : 'bg-slate-100 text-slate-600 dark:bg-white/10 dark:text-slate-300'
                }`}
              >
                {countsByCategory[cat] || 0}
              </span>
            </button>
          );
        })}
      </div>

      {/* Certificate Grid — NO DATES displayed on any card */}
      <section className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {filteredCertificates.map((cert) => {
          const pdfUrl = assetUrl(cert.file);
          return (
            <article
              key={cert.id}
              className={`premium-card group flex flex-col overflow-hidden rounded-2xl p-4 ${
                cert.isBundle
                  ? 'ring-2 ring-slate-950/15 dark:ring-white/20'
                  : ''
              }`}
            >
              <button
                type="button"
                onClick={() => setSelectedCert(cert)}
                className="w-full cursor-pointer text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-950 dark:focus-visible:ring-white"
                aria-label={`View ${cert.title}`}
              >
                <MarbleCover
                  label={cert.thumbLabel}
                  subtitle={cert.isBundle ? `${cert.count} Certificates Combined` : cert.provider}
                  aspect="card"
                />
              </button>

              <div className="mt-4 flex flex-1 flex-col justify-between px-1 pb-1">
                <div>
                  <div className="flex items-center justify-between gap-2 text-[11px] font-medium text-slate-500 dark:text-slate-400">
                    <span className="truncate uppercase tracking-[0.08em]">{cert.provider}</span>
                    {cert.isBundle && cert.count && (
                      <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-slate-950 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-white dark:bg-white dark:text-slate-950">
                        <Layers className="h-3 w-3" />
                        {cert.count}
                      </span>
                    )}
                  </div>

                  <h2 className="mt-2 font-display text-base font-bold leading-snug text-slate-950 dark:text-white">
                    {cert.title}
                  </h2>

                  {cert.note && (
                    <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">{cert.note}</p>
                  )}
                </div>

                {cert.isBundle ? (
                  <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
                    <button
                      type="button"
                      onClick={() => setSelectedCert(cert)}
                      className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-slate-950 px-3 py-2.5 text-[11px] font-semibold tracking-[0.04em] text-white uppercase transition-colors hover:bg-slate-800 dark:bg-white dark:text-slate-950 dark:hover:bg-slate-200"
                    >
                      <Eye className="h-3.5 w-3.5" />
                      VIEW CERTIFICATES
                    </button>
                    <a
                      href={pdfUrl}
                      download="Maheswaran_S_CodeChef_Certificates.pdf"
                      className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-[11px] font-semibold tracking-[0.04em] text-slate-900 uppercase transition-colors hover:border-slate-950 hover:bg-slate-50 dark:border-white/20 dark:bg-[#1e222b] dark:text-white dark:hover:border-white/40 dark:hover:bg-white/10"
                    >
                      <Download className="h-3.5 w-3.5" />
                      DOWNLOAD PDF
                    </a>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => setSelectedCert(cert)}
                    className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-xs font-semibold tracking-[0.06em] text-slate-900 uppercase transition-colors hover:border-slate-950 hover:bg-slate-950 hover:text-white dark:border-white/15 dark:bg-[#1e222b] dark:text-slate-100 dark:hover:border-white dark:hover:bg-white dark:hover:text-slate-950"
                  >
                    <Eye className="h-3.5 w-3.5" />
                    VIEW CERTIFICATE
                  </button>
                )}
              </div>
            </article>
          );
        })}
      </section>

      {/* Embedded Certificate PDF Viewer Modal */}
      <AnimatePresence>
        {selectedCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={() => setSelectedCert(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-3 backdrop-blur-xs sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-labelledby="cert-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.97, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 12 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="flex h-[88vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-white/15 dark:bg-[#171a21]"
            >
              <div className="flex items-center justify-between gap-4 border-b border-slate-200 px-5 py-4 dark:border-white/10">
                <div className="min-w-0">
                  <p className="font-mono text-[11px] font-medium text-slate-500 uppercase dark:text-slate-400">
                    {selectedCert.provider}
                    {selectedCert.isBundle && selectedCert.count
                      ? ` · ${selectedCert.count} Certificates`
                      : ''}
                    {selectedCert.certId ? ` · ID: ${selectedCert.certId}` : ''}
                  </p>
                  <h3
                    id="cert-modal-title"
                    className="truncate font-display text-lg font-bold text-slate-950 dark:text-white"
                  >
                    {selectedCert.title}
                  </h3>
                </div>

                <div className="flex shrink-0 items-center gap-2">
                  <a
                    href={assetUrl(selectedCert.file)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hidden items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:border-slate-900 hover:text-slate-950 dark:border-white/20 dark:bg-[#1e222b] dark:text-slate-200 dark:hover:border-white/40 sm:inline-flex"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    Open
                  </a>
                  <a
                    href={assetUrl(selectedCert.file)}
                    download
                    className="hidden items-center gap-1.5 rounded-lg bg-slate-950 px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-slate-800 dark:bg-white dark:text-slate-950 dark:hover:bg-slate-200 sm:inline-flex"
                  >
                    <Download className="h-3.5 w-3.5" />
                    Download
                  </a>
                  <button
                    type="button"
                    onClick={() => setSelectedCert(null)}
                    aria-label="Close certificate viewer"
                    className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-950 dark:border-white/20 dark:text-slate-300 dark:hover:bg-white/10 dark:hover:text-white"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="relative flex-1 bg-slate-100 dark:bg-[#0f1115]">
                <iframe
                  src={`${assetUrl(selectedCert.file)}#view=FitH`}
                  title={selectedCert.title}
                  className="h-full w-full border-0"
                />
              </div>

              <div className="flex items-center justify-between gap-2 border-t border-slate-200 bg-white px-4 py-3 dark:border-white/10 dark:bg-[#171a21] sm:hidden">
                <a
                  href={assetUrl(selectedCert.file)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-800 dark:border-white/20 dark:text-slate-100"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  Open PDF
                </a>
                <a
                  href={assetUrl(selectedCert.file)}
                  download
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-slate-950 px-3 py-2 text-xs font-semibold text-white dark:bg-white dark:text-slate-950"
                >
                  <Download className="h-3.5 w-3.5" />
                  Download
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </Layout>
  );
}
