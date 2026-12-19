import { ExternalLink, Trophy, Award } from 'lucide-react';
import { Layout } from '../components/Layout';
import { PLATFORM_STATS } from '../data/portfolio';

export function AchievementsPage() {
  return (
    <Layout
      title="Achievements"
      description="Competitive programming achievements of Maheswaran S: 1700+ problems solved, 40+ contests participated, CodeChef Contest Rating 1151, DSA Rating 1311."
    >
      <div className="max-w-2xl">
        <p className="font-mono text-xs font-medium tracking-[0.22em] text-slate-500 uppercase dark:text-slate-400">
          Competitive Programming
        </p>
        <h1 className="mt-2 font-display text-4xl font-extrabold tracking-tight text-slate-950 dark:text-white sm:text-5xl">
          Achievements
        </h1>
      </div>

      {/* Prominent Top Stats — explicit high-contrast colors in BOTH light and dark mode */}
      <section className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div className="flex flex-col justify-center rounded-2xl border border-slate-900 bg-slate-950 p-8 text-white shadow-[0_14px_34px_-14px_rgba(15,23,42,0.45)] dark:border-white/20 dark:bg-[#1e2430] dark:shadow-[0_14px_34px_-14px_rgba(0,0,0,0.65)]">
          <span className="font-mono text-xs font-semibold tracking-[0.2em] text-slate-300 uppercase">
            TOTAL PRACTICE
          </span>
          <p className="mt-2.5 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            1700+ PROBLEMS SOLVED
          </p>
        </div>

        <div className="premium-card flex flex-col justify-center rounded-2xl p-8">
          <span className="font-mono text-xs font-semibold tracking-[0.2em] text-slate-500 uppercase dark:text-slate-400">
            LIVE COMPETITIONS
          </span>
          <p className="mt-2.5 font-display text-3xl font-extrabold tracking-tight text-slate-950 dark:text-white sm:text-4xl">
            40+ CONTESTS PARTICIPATED
          </p>
        </div>
      </section>

      {/* Main Balanced Layout: Platforms on Left, CodeChef Rating Panel on Right */}
      <section className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Coding Platforms (Left) */}
        <div className="lg:col-span-8">
          <h2 className="mb-4 font-display text-xl font-bold text-slate-950 dark:text-white">
            Coding Platforms
          </h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {PLATFORM_STATS.map((p) => (
              <a
                key={p.id}
                href={p.url}
                target="_blank"
                rel="noopener noreferrer"
                className="premium-card group flex items-center justify-between rounded-2xl p-5"
              >
                <div className="flex items-center gap-4">
                  <div
                    className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl font-mono text-sm font-bold text-white shadow-sm transition-transform duration-300 group-hover:scale-105"
                    style={{ backgroundColor: p.accent }}
                  >
                    {p.badgeText}
                  </div>
                  <div>
                    <h3 className="font-display text-base font-bold text-slate-950 dark:text-white">
                      {p.name}
                    </h3>
                    <p className="font-mono text-xs text-slate-500 dark:text-slate-400">
                      {p.handle}
                    </p>
                  </div>
                </div>

                <div className="flex flex-col items-end">
                  <span className="font-display text-2xl font-extrabold tracking-tight text-slate-950 dark:text-white">
                    {p.count}
                  </span>
                  <span className="mt-0.5 inline-flex items-center gap-1 text-[11px] font-medium text-slate-500 transition-colors group-hover:text-slate-950 dark:text-slate-400 dark:group-hover:text-white">
                    Profile <ExternalLink className="h-3 w-3" />
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>

        {/* Visually Distinct CodeChef Rating Panel (Right) */}
        <aside className="lg:col-span-4">
          <h2 className="mb-4 font-display text-xl font-bold text-slate-950 dark:text-white">
            CodeChef Ratings
          </h2>
          <div className="relative overflow-hidden rounded-2xl border border-slate-800 bg-[#0d1016] p-7 text-white shadow-[0_18px_40px_-16px_rgba(13,15,20,0.45)] dark:border-white/15 dark:bg-[#171b24]">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-12 -right-12 h-36 w-36 rounded-full bg-amber-400/12 blur-2xl"
            />
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/10 font-mono text-sm font-bold text-amber-300">
                CC
              </div>
              <div>
                <p className="text-xs font-medium tracking-[0.14em] text-slate-400 uppercase">
                  Verified Ratings
                </p>
                <p className="font-display text-sm font-semibold text-white">
                  @maheshcc
                </p>
              </div>
            </div>

            <div className="mt-7 space-y-5">
              <div className="rounded-xl border border-white/10 bg-white/[0.05] p-4">
                <p className="font-mono text-[11px] font-medium tracking-[0.12em] text-slate-300 uppercase">
                  CODECHEF CONTEST RATING
                </p>
                <p className="mt-1.5 font-display text-4xl font-extrabold tracking-tight text-white">
                  1151
                </p>
              </div>

              <div className="rounded-xl border border-white/10 bg-white/[0.05] p-4">
                <p className="font-mono text-[11px] font-medium tracking-[0.12em] text-slate-300 uppercase">
                  CODECHEF DSA RATING
                </p>
                <p className="mt-1.5 font-display text-4xl font-extrabold tracking-tight text-amber-300">
                  1311
                </p>
              </div>
            </div>

            <a
              href="https://www.codechef.com/users/maheshcc"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-semibold text-slate-950 transition-colors hover:bg-slate-200"
            >
              View CodeChef Profile
              <ExternalLink className="h-4 w-4" />
            </a>
          </div>
        </aside>
      </section>

      {/* Competition Highlights from Resume */}
      <section className="mt-14">
        <h2 className="mb-4 font-display text-xl font-bold text-slate-950 dark:text-white">
          Competitions &amp; Hackathons
        </h2>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="premium-card flex items-start gap-4 rounded-2xl p-6">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-900 dark:bg-white/10 dark:text-white">
              <Trophy className="h-5 w-5" />
            </span>
            <div>
              <h3 className="font-display text-base font-bold text-slate-950 dark:text-white">
                ICPC Asia West Online Round 2026 – Amritapuri Region
              </h3>
              <p className="mt-0.5 font-mono text-xs text-slate-500 dark:text-slate-400">
                3 Oct 2026
              </p>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
                Participated in the regional online competitive programming contest.
              </p>
            </div>
          </div>

          <div className="premium-card flex items-start gap-4 rounded-2xl p-6">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-900 dark:bg-white/10 dark:text-white">
              <Award className="h-5 w-5" />
            </span>
            <div>
              <h3 className="font-display text-base font-bold text-slate-950 dark:text-white">
                Hackspark 2026
              </h3>
              <p className="mt-0.5 font-mono text-xs text-slate-500 dark:text-slate-400">
                Finalist · 527 Teams
              </p>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
                Qualified for the Final Round among 527 teams, presenting the geospatial
                FoodBridge platform.
              </p>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
