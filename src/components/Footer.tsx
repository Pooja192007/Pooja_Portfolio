import { PROFILE } from '../data/portfolio';

export function Footer() {
  return (
    <footer className="border-t border-white/[0.08] bg-[#07090D] py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-5 sm:flex-row sm:items-center sm:px-8">
        <div>
          <p className="text-sm font-medium text-white">{PROFILE.name}</p>
          <p className="mt-0.5 text-xs text-[#9CA3AF]">
            {PROFILE.degree} · {PROFILE.university}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-6 text-xs text-[#9CA3AF]">
          <a
            href={`mailto:${PROFILE.contact.email}`}
            className="transition-colors duration-150 hover:text-white"
          >
            Email
          </a>
          <a
            href={PROFILE.contact.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors duration-150 hover:text-white"
          >
            LinkedIn
          </a>
          <a
            href={PROFILE.contact.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors duration-150 hover:text-white"
          >
            GitHub
          </a>
          <a
            href="#home"
            className="transition-colors duration-150 hover:text-white"
          >
            Back to top
          </a>
        </div>
      </div>
    </footer>
  );
}
