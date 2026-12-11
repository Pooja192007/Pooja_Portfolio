import { Award, Eye } from 'lucide-react';
import {
  ACHIEVEMENT_CERTIFICATES,
  ADDITIONAL_RECOGNITIONS,
  type CertificateItem,
} from '../data/portfolio';

interface AchievementsSectionProps {
  onSelectCertificate: (certificate: CertificateItem) => void;
}

export function AchievementsSection({ onSelectCertificate }: AchievementsSectionProps) {
  return (
    <section
      id="achievements"
      className="border-b border-white/[0.08] bg-[#090C11] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div>
          <p className="text-xs font-medium uppercase tracking-wider text-[#93C5FD]">
            Honors &amp; Sports
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Achievements &amp; Recognitions
          </h2>
          <p className="mt-2 text-sm text-[#9CA3AF]">
            University and school-level athletic achievements and student leadership recognitions
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {ACHIEVEMENT_CERTIFICATES.map((cert) => (
            <article
              key={cert.id}
              className="group flex flex-col justify-between overflow-hidden rounded-xl border border-white/[0.08] bg-[#0D1117] transition-all duration-150 hover:-translate-y-0.5 hover:border-white/[0.2]"
            >
              <div>
                <button
                  type="button"
                  onClick={() => onSelectCertificate(cert)}
                  aria-label={`Enlarge achievement certificate: ${cert.title}`}
                  className="block w-full overflow-hidden border-b border-white/[0.08] bg-[#F8FAFC] p-3 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B82F6]"
                >
                  <div className="aspect-[16/10] w-full overflow-hidden rounded-md bg-white">
                    <img
                      src={cert.imageUrl}
                      alt={cert.title}
                      loading="lazy"
                      className="h-full w-full object-contain transition-transform duration-200 group-hover:scale-[1.02]"
                    />
                  </div>
                </button>

                <div className="p-6 pb-0">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center rounded-full border border-[#3B82F6]/30 bg-[#3B82F6]/10 px-2.5 py-0.5 text-[11px] font-medium text-[#93C5FD]">
                      {cert.kind}
                    </span>
                    <span className="font-mono text-xs text-[#9CA3AF]">{cert.date}</span>
                  </div>

                  <h3 className="mt-3 text-lg font-semibold leading-snug text-white">
                    {cert.title}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-[#D1D5DB]">{cert.issuer}</p>
                  <p className="mt-2 text-sm leading-relaxed text-[#9CA3AF]">{cert.details}</p>
                </div>
              </div>

              <div className="p-6 pt-4">
                <button
                  type="button"
                  onClick={() => onSelectCertificate(cert)}
                  className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-white/[0.12] bg-[#131922] px-4 py-2 text-xs font-medium text-white transition-colors duration-150 hover:border-white/[0.24] hover:bg-[#1B2330] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B82F6]"
                >
                  <Eye className="h-4 w-4 text-[#93C5FD]" aria-hidden="true" />
                  <span>View Certificate</span>
                </button>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {ADDITIONAL_RECOGNITIONS.map((item) => (
            <div
              key={item.id}
              className="rounded-xl border border-white/[0.08] bg-[#0D1117] p-5"
            >
              <div className="flex items-center gap-2 text-xs font-medium text-[#93C5FD]">
                <Award className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{item.category}</span>
              </div>
              <h3 className="mt-2.5 text-sm font-semibold text-white">{item.title}</h3>
              <p className="mt-1 text-xs text-[#9CA3AF]">{item.context}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
