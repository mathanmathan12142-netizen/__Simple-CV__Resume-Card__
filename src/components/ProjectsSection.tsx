import { useMemo, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { PROJECTS, ProjectCategory, ProjectItem } from '../data/cvData';

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

const FILTER_OPTIONS: { id: ProjectCategory; label: string }[] = [
  { id: 'all', label: 'All Projects' },
  { id: 'security', label: 'Security & Fraud' },
  { id: 'ai-data', label: 'AI & NLP' },
  { id: 'applications', label: 'Applications' },
];

export function ProjectsSection({ onSelectProject }: ProjectsSectionProps) {
  const [activeFilter, setActiveFilter] = useState<ProjectCategory>('all');

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'all') {
      return PROJECTS;
    }
    return PROJECTS.filter((project) => project.category === activeFilter);
  }, [activeFilter]);

  return (
    <section id="projects" className="border-b border-zinc-200 bg-[#F8F9FA]">
      <div className="mx-auto max-w-6xl px-6 py-16 lg:py-20">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="text-xs font-semibold tracking-wide text-[#2563EB]">
              04. Selected Engineering Work
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-zinc-950 sm:text-3xl">
              Featured Projects
            </h2>
            <p className="mt-2 max-w-xl text-sm text-zinc-600">
              Five applied systems spanning clean energy analysis, DDoS defense, expense tracking, conversational support, and credit card fraud detection.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="no-print inline-flex flex-wrap items-center gap-1 rounded-xl border border-zinc-200 bg-white p-1 self-start lg:self-auto"
          >
            {FILTER_OPTIONS.map((option) => {
              const isSelected = activeFilter === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveFilter(option.id)}
                  className={`min-h-[40px] rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] ${
                    isSelected
                      ? 'bg-zinc-950 text-white'
                      : 'text-zinc-600 hover:bg-zinc-100 hover:text-zinc-950'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project, idx) => {
            const isFeatured = activeFilter === 'all' && idx === 0;
            return (
              <article
                key={project.id}
                className={`print-break-inside-avoid group flex flex-col justify-between rounded-2xl border border-zinc-200 bg-white p-7 transition-colors duration-150 hover:border-zinc-400 ${
                  isFeatured ? 'md:col-span-2 lg:col-span-2' : ''
                }`}
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-zinc-500">
                    <div className="flex items-center gap-2">
                      <span className="font-mono font-semibold text-zinc-900 tabular-nums">
                        {project.index}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="font-medium text-zinc-700">
                        {project.categoryLabel}
                      </span>
                    </div>

                    <span className="font-mono text-[11px] text-zinc-500">
                      {project.repoSlug}
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-xl font-bold tracking-tight text-zinc-950 group-hover:text-[#2563EB] transition-colors duration-150">
                    {project.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-zinc-600">
                    {project.summary}
                  </p>

                  {isFeatured && (
                    <ul className="mt-5 grid grid-cols-1 gap-2 border-t border-zinc-100 pt-4 sm:grid-cols-2">
                      {project.highlights.slice(0, 2).map((item) => (
                        <li key={item} className="text-xs leading-relaxed text-zinc-600">
                          — {item}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-zinc-100 pt-5">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-zinc-600">
                    {project.languages.map((lang, langIdx) => (
                      <span key={lang} className="inline-flex items-center gap-2">
                        {langIdx > 0 && (
                          <span aria-hidden="true" className="text-zinc-300">
                            ·
                          </span>
                        )}
                        <span>{lang}</span>
                      </span>
                    ))}
                  </div>

                  <div className="no-print flex items-center gap-4 shrink-0">
                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      className="min-h-[40px] text-xs font-semibold text-[#2563EB] hover:text-[#1D4ED8] transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
                    >
                      Details
                    </button>

                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`View ${project.repoSlug} on GitHub`}
                      className="inline-flex min-h-[40px] items-center gap-1 text-xs font-semibold text-zinc-900 hover:text-[#2563EB] transition-colors duration-150 whitespace-nowrap"
                    >
                      <span>GitHub</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
