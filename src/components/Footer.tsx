import { Link } from 'react-router-dom';
import { Mail } from 'lucide-react';
import { LinkedInLogo, GitHubLogo } from './BrandIcons';
import { PROFILE } from '../data/portfolio';

export function Footer() {
  return (
    <footer className="relative z-10 mt-20 border-t border-slate-200/80 bg-white/70 backdrop-blur-sm transition-colors dark:border-white/10 dark:bg-[#0f1115]/70">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-8 text-sm text-slate-500 dark:text-slate-400 sm:flex-row sm:px-6 lg:px-8">
        <div className="flex flex-col items-center gap-1 sm:items-start">
          <span className="font-display font-semibold text-slate-900 dark:text-white">
            {PROFILE.name}
          </span>
          <span className="text-xs text-slate-500 dark:text-slate-400">
            {PROFILE.title} · {PROFILE.college}
          </span>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-5 text-xs font-medium">
          <Link to="/projects" className="transition-colors hover:text-slate-950 dark:hover:text-white">
            Projects
          </Link>
          <Link to="/certifications" className="transition-colors hover:text-slate-950 dark:hover:text-white">
            Certifications
          </Link>
          <Link to="/achievements" className="transition-colors hover:text-slate-950 dark:hover:text-white">
            Achievements
          </Link>
          <Link to="/contact" className="transition-colors hover:text-slate-950 dark:hover:text-white">
            Contact
          </Link>
        </div>

        <div className="flex items-center gap-3">
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 transition-colors hover:border-slate-400 hover:text-slate-950 dark:border-white/15 dark:bg-[#171a21] dark:text-slate-300 dark:hover:border-white/30 dark:hover:text-white"
          >
            <LinkedInLogo className="h-3.5 w-3.5" />
          </a>
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 transition-colors hover:border-slate-400 hover:text-slate-950 dark:border-white/15 dark:bg-[#171a21] dark:text-slate-300 dark:hover:border-white/30 dark:hover:text-white"
          >
            <GitHubLogo className="h-3.5 w-3.5" />
          </a>
          <a
            href={`mailto:${PROFILE.primaryEmail}`}
            aria-label="Email"
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 transition-colors hover:border-slate-400 hover:text-slate-950 dark:border-white/15 dark:bg-[#171a21] dark:text-slate-300 dark:hover:border-white/30 dark:hover:text-white"
          >
            <Mail className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
