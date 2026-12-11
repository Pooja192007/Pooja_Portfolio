import { Eye } from 'lucide-react';
import { TECHNICAL_CERTIFICATIONS, type CertificateItem } from '../data/portfolio';

interface CertificationsSectionProps {
  onSelectCertificate: (certificate: CertificateItem) => void;
}

export function CertificationsSection({ onSelectCertificate }: CertificationsSectionProps) {
  return (
    <section id="certifications" className="border-b border-white/[0.08] py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div>
          <p className="text-xs font-medium uppercase tracking-wider text-[#93C5FD]">
            Verified Credentials
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Technical Certifications &amp; Participation
          </h2>
          <p className="mt-2 text-sm text-[#9CA3AF]">
            Course completions and hackathon participation documented with original certificates. Select View Certificate to enlarge.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {TECHNICAL_CERTIFICATIONS.map((cert) => (
            <article
              key={cert.id}
              className="group flex flex-col justify-between overflow-hidden rounded-xl border border-white/[0.08] bg-[#0D1117] transition-all duration-150 hover:-translate-y-0.5 hover:border-white/[0.2]"
            >
              <div>
                <button
                  type="button"
                  onClick={() => onSelectCertificate(cert)}
                  aria-label={`Enlarge certificate: ${cert.title}`}
                  className="block w-full overflow-hidden border-b border-white/[0.08] bg-[#F8FAFC] p-2.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B82F6]"
                >
                  <div className="aspect-[4/3] w-full overflow-hidden rounded-md bg-white">
                    <img
                      src={cert.imageUrl}
                      alt={cert.title}
                      loading="lazy"
                      className="h-full w-full object-contain transition-transform duration-200 group-hover:scale-[1.02]"
                    />
                  </div>
                </button>

                <div className="p-5 pb-0">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${
                        cert.kind === 'Participation'
                          ? 'border-white/[0.14] bg-white/[0.04] text-[#D1D5DB]'
                          : 'border-[#3B82F6]/30 bg-[#3B82F6]/10 text-[#93C5FD]'
                      }`}
                    >
                      {cert.kind}
                    </span>
                    <span className="font-mono text-xs text-[#9CA3AF]">{cert.date}</span>
                  </div>

                  <h3 className="mt-3 text-base font-semibold leading-snug text-white">
                    {cert.title}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-[#D1D5DB]">{cert.issuer}</p>
                  {cert.originalFileName && (
                    <p className="mt-1 font-mono text-[11px] text-[#9CA3AF]">
                      Source: {cert.originalFileName}
                    </p>
                  )}
                </div>
              </div>

              <div className="p-5 pt-4">
                <button
                  type="button"
                  onClick={() => onSelectCertificate(cert)}
                  className="inline-flex min-h-[40px] w-full items-center justify-center gap-2 rounded-lg border border-white/[0.12] bg-[#131922] px-4 py-2 text-xs font-medium text-white transition-colors duration-150 hover:border-white/[0.24] hover:bg-[#1B2330] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B82F6]"
                >
                  <Eye className="h-4 w-4 text-[#93C5FD]" aria-hidden="true" />
                  <span>View Certificate</span>
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

