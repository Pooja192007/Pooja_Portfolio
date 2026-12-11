import { ArrowUpRight, ExternalLink, Github } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/portfolio';

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

export function ProjectsSection({ onSelectProject }: ProjectsSectionProps) {
  return (
    <section id="projects" className="border-b border-white/[0.08] bg-[#090C11] py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div>
          <p className="text-xs font-medium uppercase tracking-wider text-[#93C5FD]">
            Selected Work
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Featured Projects
          </h2>
          <p className="mt-2 text-sm text-[#9CA3AF]">
            Full-stack web applications, AI/ML tools, and academic software projects. Click any card to inspect features and attribution.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {PROJECTS.map((project, index) => (
            <article
              key={project.id}
              role="button"
              tabIndex={0}
              aria-label={`Open details for ${project.title}`}
              onClick={() => onSelectProject(project)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelectProject(project);
                }
              }}
              className="group flex cursor-pointer flex-col justify-between rounded-xl border border-white/[0.08] bg-[#0D1117] p-6 transition-all duration-150 hover:-translate-y-0.5 hover:border-white/[0.2] hover:bg-[#111620] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B82F6]"
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span className="text-xs font-medium text-[#93C5FD]">
                    {project.category}
                  </span>
                  <span className="font-mono text-xs tabular-nums text-[#6B7280]">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </div>

                <h3 className="mt-3 text-lg font-semibold leading-snug text-white transition-colors duration-150 group-hover:text-[#93C5FD]">
                  {project.title}
                </h3>

                {project.roleNote && (
                  <p className="mt-1.5 text-xs font-medium text-[#93C5FD]/90">
                    {project.roleNote}
                  </p>
                )}

                <p className="mt-2.5 text-sm leading-relaxed text-[#9CA3AF]">
                  {project.shortDescription}
                </p>

                <ul className="mt-4 space-y-1.5 border-t border-white/[0.06] pt-3.5">
                  {project.highlights.slice(0, 3).map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-xs leading-relaxed text-[#D1D5DB]"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#60A5FA]"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6">
                <div className="flex flex-wrap gap-1.5 border-t border-white/[0.07] pt-4">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded border border-white/[0.08] bg-[#131922] px-2 py-0.5 text-[11px] font-medium text-[#D1D5DB]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-white group-hover:text-[#93C5FD]">
                    <span>View details</span>
                    <ArrowUpRight
                      className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </span>

                  <div className="flex flex-wrap items-center gap-3">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        aria-label={`Open live demo for ${project.title}`}
                        className="inline-flex min-h-[36px] items-center gap-1.5 text-xs font-medium text-[#93C5FD] whitespace-nowrap transition-colors duration-150 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B82F6]"
                      >
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Live Demo</span>
                      </a>
                    )}

                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      aria-label={`View ${project.title} on GitHub`}
                      className="inline-flex min-h-[36px] items-center gap-1.5 text-xs font-medium text-[#9CA3AF] whitespace-nowrap transition-colors duration-150 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B82F6]"
                    >
                      <Github className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>GitHub</span>
                    </a>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
