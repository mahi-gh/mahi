import { Star } from 'lucide-react';
import { Layout } from '../components/Layout';
import { SKILL_GROUPS } from '../data/portfolio';

export function SkillsPage() {
  return (
    <Layout
      title="Skills"
      description="Technical skills of Maheswaran S across Programming Languages (C++ primary), Web Development, and Backend / Database technologies."
    >
      <div className="max-w-2xl">
        <p className="font-mono text-xs font-medium tracking-[0.22em] text-slate-500 uppercase dark:text-slate-400">
          Technical Stack
        </p>
        <h1 className="mt-2 font-display text-4xl font-extrabold tracking-tight text-slate-950 dark:text-white sm:text-5xl">
          Skills
        </h1>
        <p className="mt-3 text-base text-slate-600 dark:text-slate-400">
          Languages, frontend frameworks, and backend tools I use in competitive programming and
          practical projects.
        </p>
      </div>

      <div className="mt-12 space-y-12">
        {SKILL_GROUPS.map((group) => (
          <section key={group.category}>
            <div className="mb-5 border-b border-slate-200/80 pb-3 dark:border-white/10">
              <h2 className="font-display text-2xl font-bold text-slate-950 dark:text-white">
                {group.category}
              </h2>
              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{group.subtitle}</p>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {group.skills.map((skill) => (
                <div
                  key={skill.name}
                  className={`premium-card group flex items-center gap-4 rounded-2xl p-5 ${
                    skill.primary
                      ? 'ring-2 ring-slate-950/15 dark:ring-amber-400/35'
                      : ''
                  }`}
                >
                  <div
                    className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl font-mono text-sm font-bold text-white shadow-sm transition-transform duration-300 group-hover:scale-105"
                    style={{ backgroundColor: skill.color }}
                  >
                    {skill.abbr}
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5">
                      <h3 className="font-display text-lg font-bold text-slate-950 dark:text-white">
                        {skill.name}
                      </h3>
                      {skill.primary && (
                        <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-500" />
                      )}
                    </div>
                    {skill.note && (
                      <p
                        className={`text-xs ${
                          skill.primary
                            ? 'font-semibold text-slate-700 dark:text-amber-300'
                            : 'text-slate-500 dark:text-slate-400'
                        }`}
                      >
                        {skill.note}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>
    </Layout>
  );
}
