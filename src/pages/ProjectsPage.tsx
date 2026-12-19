import { BookOpenCheck, Code2, ExternalLink } from 'lucide-react';
import { Layout } from '../components/Layout';
import { PROJECTS } from '../data/portfolio';

export function ProjectsPage() {
  const devProjects = PROJECTS.filter((p) => !p.isResearch);
  const researchProjects = PROJECTS.filter((p) => p.isResearch);

  return (
    <Layout
      title="Projects"
      description="Software projects and academic research by Maheswaran S — FoodBridge, Personal Task Organizer, EcoWatt, and RNN-Based Multiclass Cyberbullying Classification."
    >
      <div className="max-w-2xl">
        <p className="font-mono text-xs font-medium tracking-[0.22em] text-slate-500 uppercase dark:text-slate-400">
          Selected Work
        </p>
        <h1 className="mt-2 font-display text-4xl font-extrabold tracking-tight text-slate-950 dark:text-white sm:text-5xl">
          Projects
        </h1>
        <p className="mt-3 text-base text-slate-600 dark:text-slate-400">
          Practical applications and academic research drawn directly from my resume.
        </p>
      </div>

      {/* Software Projects */}
      <section className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
        {devProjects.map((project, index) => (
          <article
            key={project.id}
            className={`premium-card flex flex-col justify-between rounded-2xl p-7 ${
              index === 0 ? 'lg:col-span-2' : ''
            }`}
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-950 text-white dark:bg-white dark:text-slate-950">
                    <Code2 className="h-4 w-4" />
                  </span>
                  <span className="font-mono text-xs font-medium tracking-[0.1em] text-slate-500 uppercase dark:text-slate-400">
                    {project.subtitle}
                  </span>
                </div>
                {project.status && (
                  <span
                    className={`rounded-full px-3 py-1 font-mono text-[10px] font-semibold tracking-[0.1em] uppercase ${
                      project.status === 'In Development'
                        ? 'border border-amber-200 bg-amber-50 text-amber-800 dark:border-amber-400/30 dark:bg-amber-400/10 dark:text-amber-300'
                        : 'bg-slate-100 text-slate-700 dark:bg-white/10 dark:text-slate-200'
                    }`}
                  >
                    {project.status}
                  </span>
                )}
              </div>

              <h2 className="mt-4 font-display text-2xl font-bold text-slate-950 dark:text-white">
                {project.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-[15px]">
                {project.description}
              </p>

              <div className="mt-5">
                <h3 className="font-mono text-[11px] font-semibold tracking-[0.12em] text-slate-500 uppercase dark:text-slate-400">
                  Key Features
                </h3>
                <ul className="mt-2.5 space-y-2 text-sm text-slate-600 dark:text-slate-300">
                  {project.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-400 dark:bg-slate-500" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {project.contribution && (
                <p className="mt-5 rounded-xl border border-slate-200/80 bg-slate-50/80 px-4 py-3 text-xs leading-relaxed text-slate-600 dark:border-white/10 dark:bg-[#1e222b] dark:text-slate-300">
                  <strong className="font-semibold text-slate-900 dark:text-white">
                    Contribution:
                  </strong>{' '}
                  {project.contribution}
                </p>
              )}
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 pt-5 dark:border-white/10">
              <div className="flex flex-wrap gap-1.5">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-slate-200 bg-white px-2.5 py-1 font-mono text-[11px] font-medium text-slate-700 dark:border-white/15 dark:bg-[#1e222b] dark:text-slate-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-900 hover:underline dark:text-white"
                >
                  GitHub <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}
            </div>
          </article>
        ))}
      </section>

      {/* Academic Research Paper */}
      <section className="mt-14">
        <div className="mb-5">
          <p className="font-mono text-xs font-medium tracking-[0.22em] text-slate-500 uppercase dark:text-slate-400">
            Research
          </p>
          <h2 className="mt-1 font-display text-2xl font-bold text-slate-950 dark:text-white">
            Academic Research
          </h2>
        </div>

        {researchProjects.map((paper) => (
          <article
            key={paper.id}
            className="relative overflow-hidden rounded-2xl border border-slate-800 bg-[#0d1016] p-7 text-white shadow-[0_18px_40px_-16px_rgba(13,15,20,0.45)] dark:border-white/15 dark:bg-[#171b24] sm:p-9"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-20 -right-20 h-56 w-56 rounded-full bg-slate-500/10 blur-3xl"
            />
            <div className="relative">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/10 text-white">
                    <BookOpenCheck className="h-4 w-4" />
                  </span>
                  <span className="font-mono text-xs font-medium tracking-[0.14em] text-slate-300 uppercase">
                    {paper.researchArea}
                  </span>
                </div>
                <span className="rounded-full border border-white/15 bg-white/10 px-3 py-1 font-mono text-[10px] font-semibold tracking-[0.1em] text-white uppercase">
                  Research Paper
                </span>
              </div>

              <h3 className="mt-5 font-display text-2xl font-bold leading-snug text-white sm:text-3xl">
                {paper.title}
              </h3>

              <p className="mt-3 max-w-3xl text-sm leading-relaxed text-slate-300 sm:text-base">
                {paper.description}
              </p>

              <ul className="mt-5 space-y-2 text-sm text-slate-300">
                {paper.features.map((feat) => (
                  <li key={feat} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-400" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>

              {paper.contribution && (
                <p className="mt-5 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-xs leading-relaxed text-slate-300">
                  <strong className="font-semibold text-white">Contribution:</strong>{' '}
                  {paper.contribution}
                </p>
              )}

              <div className="mt-6 flex flex-wrap gap-1.5">
                {paper.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-white/15 bg-white/[0.06] px-2.5 py-1 font-mono text-[11px] font-medium text-slate-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </article>
        ))}
      </section>
    </Layout>
  );
}
