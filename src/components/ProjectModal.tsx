import { useEffect } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import { ProjectItem } from '../data/cvData';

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

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="no-print fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/60 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-zinc-200 bg-white p-7 sm:p-9 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-500">
              <span className="font-mono font-semibold text-[#2563EB] tabular-nums">
                {project.index}
              </span>
              <span aria-hidden="true">·</span>
              <span>{project.categoryLabel}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono text-zinc-700">{project.repoSlug}</span>
            </div>

            <h3
              id="project-modal-title"
              className="mt-2 font-display text-2xl font-bold tracking-tight text-zinc-950"
            >
              {project.title}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-zinc-200 text-zinc-600 transition-colors duration-150 hover:border-zinc-400 hover:text-zinc-950 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <p className="mt-4 text-base leading-relaxed text-zinc-700">
          {project.summary}
        </p>

        <div className="mt-6 grid grid-cols-1 gap-6 border-t border-zinc-200 pt-6 sm:grid-cols-2">
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
              Problem Context
            </h4>
            <p className="mt-2 text-sm leading-relaxed text-zinc-600">
              {project.problem}
            </p>
          </div>
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
              System Architecture
            </h4>
            <p className="mt-2 text-sm leading-relaxed text-zinc-600">
              {project.architecture}
            </p>
          </div>
        </div>

        <div className="mt-6 border-t border-zinc-200 pt-6">
          <h4 className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
            Key Engineering Highlights
          </h4>
          <ul className="mt-3 space-y-2.5">
            {project.highlights.map((highlight) => (
              <li key={highlight} className="text-sm leading-relaxed text-zinc-700">
                — {highlight}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-zinc-200 pt-6">
          <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-zinc-600">
            <span className="font-semibold text-zinc-900">Stack:</span>
            {project.languages.map((lang, idx) => (
              <span key={lang} className="inline-flex items-center gap-2">
                {idx > 0 && <span aria-hidden="true" className="text-zinc-300">·</span>}
                <span>{lang}</span>
              </span>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onClose}
              className="min-h-[40px] rounded-lg border border-zinc-300 px-4 py-2 text-xs font-semibold text-zinc-700 hover:bg-zinc-50 cursor-pointer"
            >
              Close
            </button>
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-[#2563EB] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1D4ED8] transition-colors duration-150"
            >
              <span>Open Repository</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
