import { ArrowDownRight, Download, Eye, Github, Linkedin, Mail } from 'lucide-react';
import { motion } from 'motion/react';
import profilePhoto from '../assets/images/pooja-korapati-profile.jpg';
import { PROFILE } from '../data/portfolio';

interface HeroSectionProps {
  onOpenResumePreview: () => void;
}

export function HeroSection({ onOpenResumePreview }: HeroSectionProps) {
  return (
    <section id="home" className="relative overflow-hidden border-b border-white/[0.08]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[480px] bg-[radial-gradient(ellipse_75%_60%_at_50%_-15%,rgba(59,130,246,0.16),transparent)]"
      />

      <div className="relative mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24 lg:py-28">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between lg:col-span-7"
          >
            <div>
              <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-[#3B82F6]/30 bg-[#3B82F6]/10 px-3.5 py-1 text-xs font-medium text-[#93C5FD]">
                <span>{PROFILE.shortRole}</span>
                <span aria-hidden="true" className="text-white/30">
                  ·
                </span>
                <span>{PROFILE.university}</span>
              </div>

              <div className="mt-5 flex flex-col items-start gap-5 sm:flex-row sm:items-center sm:gap-6">
                <div className="h-24 w-24 shrink-0 overflow-hidden rounded-full border border-[#3B82F6]/45 bg-[#0D1117] p-1 shadow-[0_10px_28px_rgba(0,0,0,0.45),0_0_24px_rgba(59,130,246,0.18)] sm:h-28 sm:w-28">
                  <img
                    src={profilePhoto}
                    alt={PROFILE.name}
                    className="h-full w-full rounded-full object-cover object-top"
                  />
                </div>

                <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-[3.25rem] lg:leading-[1.08]">
                  {PROFILE.name}
                </h1>
              </div>

              <p className="mt-4 max-w-2xl text-xl font-medium leading-snug text-[#E5E7EB] sm:text-2xl">
                {PROFILE.headline}
              </p>

              <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#9CA3AF]">
                {PROFILE.heroDescription}
              </p>
            </div>

            <div className="mt-9 space-y-5">
              <div className="flex flex-wrap items-center gap-3.5">
                <a
                  href="#projects"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#3B82F6] px-5 py-2.5 text-sm font-medium text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#2563EB] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#60A5FA]"
                >
                  <span>View Projects</span>
                  <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
                </a>

                <a
                  href={PROFILE.resume.path}
                  download={PROFILE.resume.fileName}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-white/[0.14] bg-[#0E131B] px-5 py-2.5 text-sm font-medium text-[#F3F4F6] whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-white/[0.25] hover:bg-[#151B26] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B82F6]"
                >
                  <Download className="h-4 w-4 text-[#93C5FD]" aria-hidden="true" />
                  <span>Download Resume</span>
                </a>

                <a
                  href="#contact"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-transparent px-4 py-2.5 text-sm font-medium text-[#D1D5DB] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-white/[0.05] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B82F6]"
                >
                  <Mail className="h-4 w-4 text-[#9CA3AF]" aria-hidden="true" />
                  <span>Contact</span>
                </a>
              </div>

              <div className="flex flex-wrap items-center gap-5 border-t border-white/[0.08] pt-5 text-sm text-[#9CA3AF]">
                <a
                  href={PROFILE.contact.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 transition-colors duration-150 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B82F6]"
                >
                  <Github className="h-4 w-4 text-[#93C5FD]" aria-hidden="true" />
                  <span>GitHub</span>
                </a>

                <a
                  href={PROFILE.contact.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 transition-colors duration-150 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B82F6]"
                >
                  <Linkedin className="h-4 w-4 text-[#93C5FD]" aria-hidden="true" />
                  <span>LinkedIn</span>
                </a>

                <a
                  href={`mailto:${PROFILE.contact.email}`}
                  className="inline-flex items-center gap-2 transition-colors duration-150 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B82F6]"
                >
                  <Mail className="h-4 w-4 text-[#93C5FD]" aria-hidden="true" />
                  <span className="truncate">{PROFILE.contact.email}</span>
                </a>
              </div>
            </div>
          </motion.div>

          <motion.aside
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
            aria-label="Academic Profile Summary"
            className="flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-gradient-to-b from-[#0E131B] to-[#0A0D13] p-6 sm:p-7 lg:col-span-5"
          >
            <div>
              <div className="flex items-center justify-between border-b border-white/[0.07] pb-4">
                <h2 className="font-display text-base font-semibold text-white">
                  Academic Profile
                </h2>
                <span className="font-mono text-xs tabular-nums text-[#93C5FD]">
                  {PROFILE.currentYear}
                </span>
              </div>

              <dl className="divide-y divide-white/[0.07]">
                <div className="py-3.5">
                  <dt className="text-xs font-medium text-[#9CA3AF]">Degree Program</dt>
                  <dd className="mt-1 text-sm font-medium text-[#F3F4F6]">{PROFILE.degree}</dd>
                </div>

                <div className="py-3.5">
                  <dt className="text-xs font-medium text-[#9CA3AF]">University &amp; Performance</dt>
                  <dd className="mt-1 text-sm font-medium text-[#F3F4F6]">
                    {PROFILE.university}, {PROFILE.location}
                  </dd>
                  <dd className="mt-0.5 font-mono text-xs text-[#93C5FD]">
                    {PROFILE.academicHighlight}
                  </dd>
                </div>

                <div className="py-3.5">
                  <dt className="text-xs font-medium text-[#9CA3AF]">Core Focus</dt>
                  <dd className="mt-1 text-sm text-[#D1D5DB]">
                    AI &amp; Machine Learning · Full-Stack Web Development · Problem Solving
                  </dd>
                </div>

                <div className="py-3.5">
                  <dt className="text-xs font-medium text-[#9CA3AF]">Campus Involvement</dt>
                  <dd className="mt-1 text-sm text-[#D1D5DB]">
                    Orion Sports Co-Lead · Event Coordinator at AiFi
                  </dd>
                </div>
              </dl>
            </div>

            <div className="mt-4 flex items-center justify-between gap-4 border-t border-white/[0.07] pt-4">
              <button
                type="button"
                onClick={onOpenResumePreview}
                className="inline-flex min-h-[40px] items-center gap-2 text-sm font-medium text-[#93C5FD] whitespace-nowrap transition-colors duration-150 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B82F6]"
              >
                <Eye className="h-4 w-4" aria-hidden="true" />
                <span>Preview Resume Summary</span>
              </button>

              <a
                href="#certifications"
                className="text-sm font-medium text-[#9CA3AF] whitespace-nowrap transition-colors duration-150 hover:text-white"
              >
                View Certificates
              </a>
            </div>
          </motion.aside>
        </div>
      </div>
    </section>
  );
}
