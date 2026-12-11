import { useEffect } from 'react';
import { Download, FileText, X } from 'lucide-react';
import {
  ADDITIONAL_RECOGNITIONS,
  EDUCATION,
  EXPERIENCE_AND_ACTIVITIES,
  PROFILE,
  PROJECTS,
  SKILL_CATEGORIES,
  TECHNICAL_CERTIFICATIONS,
} from '../data/portfolio';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ResumeModal({ isOpen, onClose }: ResumeModalProps) {
  useEffect(() => {
    if (!isOpen) return;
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
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-white/[0.12] bg-[#0D1117] p-6 shadow-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-white/[0.08] pb-5">
          <div className="flex items-start gap-3">
            <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/[0.1] bg-[#131922] text-[#93C5FD]">
              <FileText className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <h3
                id="resume-modal-title"
                className="text-xl font-bold tracking-tight text-white"
              >
                {PROFILE.name} — Resume Summary
              </h3>
              <p className="mt-1 text-xs text-[#9CA3AF]">
                {PROFILE.degree} · {PROFILE.university} ({PROFILE.currentYear})
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close resume summary"
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-white/[0.1] bg-[#131922] text-[#D1D5DB] transition-colors duration-150 hover:bg-[#1B2330] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B82F6]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-6 space-y-6 text-sm">
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-[#9CA3AF]">
              Education
            </h4>
            <ul className="mt-2 space-y-2 text-[#E5E7EB]">
              {EDUCATION.map((edu) => (
                <li key={edu.id}>
                  <span className="font-medium text-white">{edu.degree}</span> — {edu.institution}{' '}
                  <span className="text-[#9CA3AF]">({edu.period})</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="border-t border-white/[0.08] pt-5">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-[#9CA3AF]">
              Technical Skills
            </h4>
            <div className="mt-2 space-y-1.5 text-[#D1D5DB]">
              {SKILL_CATEGORIES.map((cat) => (
                <p key={cat.id}>
                  <span className="font-medium text-white">{cat.title}:</span>{' '}
                  {cat.items.join(', ')}
                </p>
              ))}
            </div>
          </div>

          <div className="border-t border-white/[0.08] pt-5">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-[#9CA3AF]">
              Featured Projects
            </h4>
            <ul className="mt-2 space-y-1.5 text-[#D1D5DB]">
              {PROJECTS.map((project) => (
                <li key={project.id}>
                  <span className="font-medium text-white">{project.title}</span> —{' '}
                  {project.techStack.join(', ')}
                </li>
              ))}
            </ul>
          </div>

          <div className="border-t border-white/[0.08] pt-5">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-[#9CA3AF]">
              Certifications
            </h4>
            <ul className="mt-2 space-y-1.5 text-[#D1D5DB]">
              {TECHNICAL_CERTIFICATIONS.map((cert) => (
                <li key={cert.id}>
                  <span className="font-medium text-white">{cert.title}</span> — {cert.issuer}
                </li>
              ))}
            </ul>
          </div>

          <div className="border-t border-white/[0.08] pt-5">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-[#9CA3AF]">
              Achievements &amp; Activities
            </h4>
            <ul className="mt-2 space-y-1.5 text-[#D1D5DB]">
              {ADDITIONAL_RECOGNITIONS.map((item) => (
                <li key={item.id}>
                  <span className="font-medium text-white">{item.title}</span> — {item.context}
                </li>
              ))}
              {EXPERIENCE_AND_ACTIVITIES.map((item) => (
                <li key={item.id}>
                  <span className="font-medium text-white">{item.role}</span> — {item.organization}
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.08] pt-5">
            <p className="max-w-sm text-xs text-[#9CA3AF]">{PROFILE.resume.note}</p>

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
  );
}
