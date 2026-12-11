import { Download, Eye, FileText } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

interface ResumeSectionProps {
  onOpenResumePreview: () => void;
}

export function ResumeSection({ onOpenResumePreview }: ResumeSectionProps) {
  return (
    <section id="resume" className="border-b border-white/[0.08] bg-[#090C11] py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="rounded-2xl border border-white/[0.08] bg-gradient-to-r from-[#0E131B] to-[#0B0F17] p-6 sm:p-8 lg:p-10">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-start gap-4">
              <div className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/[0.1] bg-[#131922] text-[#93C5FD] sm:flex">
                <FileText className="h-5 w-5" aria-hidden="true" />
              </div>

              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-[#93C5FD]">
                  Resume
                </p>
                <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-white">
                  Curriculum Vitae
                </h2>
                <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#9CA3AF]">
                  Download a PDF copy of my resume covering academic records, technical skills, projects, certifications, and campus leadership.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={onOpenResumePreview}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-white/[0.14] bg-[#0D1117] px-4 py-2.5 text-sm font-medium text-[#E5E7EB] whitespace-nowrap transition-colors duration-150 hover:border-white/[0.24] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B82F6]"
              >
                <Eye className="h-4 w-4 text-[#93C5FD]" aria-hidden="true" />
                <span>Preview Summary</span>
              </button>

              <a
                href={PROFILE.resume.path}
                download={PROFILE.resume.fileName}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#3B82F6] px-5 py-2.5 text-sm font-medium text-white whitespace-nowrap transition-colors duration-150 hover:bg-[#2563EB] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#60A5FA]"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Download Resume</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

