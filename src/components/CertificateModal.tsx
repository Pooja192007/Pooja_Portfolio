import { useEffect } from 'react';
import { ExternalLink, FileText, X } from 'lucide-react';
import type { CertificateItem } from '../data/portfolio';

interface CertificateModalProps {
  certificate: CertificateItem | null;
  onClose: () => void;
}

export function CertificateModal({ certificate, onClose }: CertificateModalProps) {
  useEffect(() => {
    if (!certificate) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [certificate, onClose]);

  if (!certificate) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="certificate-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-white/[0.12] bg-[#0D1117] p-5 shadow-2xl sm:p-7"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-white/[0.08] pb-4">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full border border-[#3B82F6]/30 bg-[#3B82F6]/10 px-2.5 py-0.5 text-xs font-medium text-[#93C5FD]">
                {certificate.kind}
              </span>
              <span className="font-mono text-xs text-[#9CA3AF]">{certificate.date}</span>
              {certificate.originalFileName && (
                <span className="font-mono text-xs text-[#9CA3AF]">
                  · {certificate.originalFileName}
                </span>
              )}
            </div>
            <h3
              id="certificate-modal-title"
              className="mt-2 text-lg font-bold tracking-tight text-white sm:text-xl"
            >
              {certificate.title}
            </h3>
            <p className="mt-1 text-sm text-[#D1D5DB]">{certificate.issuer}</p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close certificate preview"
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-white/[0.1] bg-[#131922] text-[#D1D5DB] transition-colors duration-150 hover:bg-[#1B2330] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B82F6]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-5 overflow-hidden rounded-xl border border-white/[0.1] bg-[#F8FAFC] p-2 sm:p-3">
          <img
            src={certificate.imageUrl}
            alt={certificate.title}
            className="mx-auto max-h-[65vh] w-auto max-w-full object-contain"
          />
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.08] pt-4">
          <p className="max-w-xl text-xs leading-relaxed text-[#9CA3AF]">
            {certificate.details}
          </p>

          <div className="flex flex-wrap items-center gap-3">
            {certificate.originalFileUrl && (
              <a
                href={encodeURI(certificate.originalFileUrl)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-white/[0.14] bg-[#131922] px-4 py-2 text-xs font-medium text-white whitespace-nowrap transition-colors duration-150 hover:border-white/[0.25] hover:bg-[#1B2330]"
              >
                <FileText className="h-4 w-4 text-[#93C5FD]" aria-hidden="true" />
                <span>Open Original PDF</span>
              </a>
            )}

            {certificate.verificationUrl && (
              <a
                href={certificate.verificationUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-[#3B82F6] px-4 py-2 text-xs font-medium text-white whitespace-nowrap transition-colors duration-150 hover:bg-[#2563EB]"
              >
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
                <span>Verify Credential</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

