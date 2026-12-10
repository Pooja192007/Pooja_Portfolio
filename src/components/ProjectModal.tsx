import { useEffect } from 'react';
import { ExternalLink, Github, X } from 'lucide-react';
import type { ProjectItem } from '../data/portfolio';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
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
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-white/[0.12] bg-[#0D1117] p-6 shadow-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-white/[0.08] pb-5">
          <div>
            <p className="text-xs font-medium text-[#93C5FD]">{project.category}</p>
            <h3
              id="project-modal-title"
              className="mt-1.5 text-2xl font-bold tracking-tight text-white"
            >
              {project.title}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-white/[0.1] bg-[#131922] text-[#D1D5DB] transition-colors duration-150 hover:bg-[#1B2330] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B82F6]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-6 space-y-6">
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-[#9CA3AF]">
              Overview
            </h4>
            <p className="mt-2 text-sm leading-relaxed text-[#E5E7EB] sm:text-base">
              {project.overview}
            </p>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-[#9CA3AF]">
              Key Features
            </h4>
            <ul className="mt-2.5 space-y-2">
              {project.highlights.map((highlight) => (
                <li
                  key={highlight}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-[#D1D5DB]"
                >
                  <span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#60A5FA]" />
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="border-t border-white/[0.08] pt-5">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-[#9CA3AF]">
              Technology Stack
            </h4>
            <p className="mt-2 text-sm font-medium text-[#F3F4F6]">
              {project.techStack.join(' · ')}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 border-t border-white/[0.08] pt-5">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#3B82F6] px-5 py-2.5 text-sm font-medium text-white whitespace-nowrap transition-colors duration-150 hover:bg-[#2563EB] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#60A5FA]"
              >
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
                <span>View Project</span>
              </a>
            )}

            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={
                project.liveUrl
                  ? 'inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-white/[0.14] bg-[#131922] px-5 py-2.5 text-sm font-medium text-white whitespace-nowrap transition-colors duration-150 hover:border-white/[0.25] hover:bg-[#1B2330]'
                  : 'inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#3B82F6] px-5 py-2.5 text-sm font-medium text-white whitespace-nowrap transition-colors duration-150 hover:bg-[#2563EB] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#60A5FA]'
              }
            >
              <Github className="h-4 w-4" aria-hidden="true" />
              <span>{project.liveUrl ? 'GitHub' : 'View on GitHub'}</span>
            </a>

            {!project.liveUrl && (
              <span className="text-xs text-[#9CA3AF]">
                Live demo link can be added in project configuration once deployed.
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
