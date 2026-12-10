import { useState } from 'react';
import { ArrowUpRight, ExternalLink, Github } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/portfolio';

type FilterType = 'All' | ProjectItem['category'];

const FILTERS: FilterType[] = ['All', 'Web Applications', 'Management Systems'];

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

export function ProjectsSection({ onSelectProject }: ProjectsSectionProps) {
  const [activeFilter, setActiveFilter] = useState<FilterType>('All');

  const visibleProjects =
    activeFilter === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeFilter);

  return (
    <section id="projects" className="border-b border-white/[0.08] bg-[#090C11] py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Projects
            </h2>
            <p className="mt-2 text-sm text-[#9CA3AF]">
              Selected web and database-backed software applications. Click any project to inspect details.
            </p>
          </div>

          <div
            role="group"
            aria-label="Filter projects by category"
            className="inline-flex w-fit items-center gap-1 rounded-lg border border-white/[0.08] bg-[#0D1117] p-1"
          >
            {FILTERS.map((filter) => {
              const selected = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  onClick={() => setActiveFilter(filter)}
                  className={`min-h-[36px] rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B82F6] ${
                    selected
                      ? 'bg-[#3B82F6] text-white'
                      : 'text-[#9CA3AF] hover:text-white'
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visibleProjects.map((project, index) => (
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

                <p className="mt-2.5 text-sm leading-relaxed text-[#9CA3AF]">
                  {project.shortDescription}
                </p>
              </div>

              <div className="mt-6">
                <p className="border-t border-white/[0.07] pt-4 text-xs text-[#D1D5DB]">
                  {project.techStack.map((tech, i) => (
                    <span key={tech}>
                      {i > 0 && (
                        <span aria-hidden="true" className="mx-1.5 text-white/30">
                          ·
                        </span>
                      )}
                      {tech}
                    </span>
                  ))}
                </p>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-white group-hover:text-[#93C5FD]">
                    <span>View details</span>
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                  </span>

                  <div className="flex flex-wrap items-center gap-3">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        aria-label={`View project ${project.title}`}
                        className="inline-flex min-h-[36px] items-center gap-1.5 text-xs font-medium text-[#93C5FD] whitespace-nowrap transition-colors duration-150 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B82F6]"
                      >
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>View Project</span>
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
