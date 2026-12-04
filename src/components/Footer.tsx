import { PROFILE } from '../data/cvData';

export function Footer() {
  return (
    <footer className="border-t border-zinc-200 bg-[#F8F9FA]">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-6 py-8 text-xs text-zinc-500 sm:flex-row sm:items-center">
        <div>
          <span className="font-semibold text-zinc-800">{PROFILE.name}</span>
          <span className="mx-2 text-zinc-300" aria-hidden="true">
            ·
          </span>
          <span>{PROFILE.educationShort}</span>
        </div>

        <div className="flex flex-wrap items-center gap-5">
          <a
            href={`mailto:${PROFILE.contact.email}`}
            className="hover:text-zinc-950 transition-colors duration-150"
          >
            {PROFILE.contact.email}
          </a>
          <a
            href={PROFILE.contact.github}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-zinc-950 transition-colors duration-150"
          >
            GitHub
          </a>
          <a
            href={PROFILE.contact.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-zinc-950 transition-colors duration-150"
          >
            LinkedIn
          </a>
        </div>
      </div>
    </footer>
  );
}
