import { Layout } from '../components/Layout';
import { ACADEMICS } from '../data/portfolio';

export function AcademicsPage() {
  return (
    <Layout
      title="Academics"
      description="Academic background of Maheswaran S — B.Tech Information Technology (CGPA 8.55), SSLC (92.8%), and Higher Secondary (94.3%, CS 100/100)."
    >
      <div className="max-w-2xl">
        <p className="font-mono text-xs font-medium tracking-[0.22em] text-slate-500 uppercase dark:text-slate-400">
          Education
        </p>
        <h1 className="mt-2 font-display text-4xl font-extrabold tracking-tight text-slate-950 dark:text-white sm:text-5xl">
          Academics
        </h1>
      </div>

      <section className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
        {ACADEMICS.map((item) => (
          <article
            key={item.id}
            className="premium-card flex min-h-[260px] flex-col items-center justify-between rounded-2xl p-8 text-center"
          >
            <div className="min-h-[28px]">
              {item.badge && (
                <span className="inline-flex items-center rounded-full bg-slate-950 px-3 py-1 font-mono text-[10px] font-semibold tracking-[0.14em] text-white uppercase dark:bg-white dark:text-slate-950">
                  {item.badge}
                </span>
              )}
            </div>

            <div className="my-6">
              <h2 className="font-display text-xl font-bold leading-snug text-slate-900 dark:text-slate-100">
                {item.heading}
              </h2>
              <p className="mt-5 font-display text-4xl font-extrabold tracking-tight text-slate-950 dark:text-white sm:text-[2.5rem]">
                {item.metric}
              </p>
            </div>

            <div className="min-h-[32px]">
              {item.highlight && (
                <span className="inline-flex items-center rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-1.5 text-xs font-semibold text-slate-800 dark:border-white/15 dark:bg-[#1e222b] dark:text-slate-100">
                  {item.highlight}
                </span>
              )}
            </div>
          </article>
        ))}
      </section>
    </Layout>
  );
}
