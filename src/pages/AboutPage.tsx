import { Download, ExternalLink, MapPin, GraduationCap } from 'lucide-react';
import { LinkedInLogo } from '../components/BrandIcons';
import { Layout } from '../components/Layout';
import { MarbleCover } from '../components/MarbleCover';
import { PROFILE } from '../data/portfolio';
import { assetUrl } from '../utils/assetUrl';

export function AboutPage() {
  const resumeUrl = assetUrl(PROFILE.resumePath);
  const photoUrl = assetUrl(PROFILE.photoPath);

  return (
    <Layout
      title="About Me"
      description="About Maheswaran S — B.Tech Information Technology Sophomore, competitive programmer, DSA problem solver, and resume."
    >
      <section className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
        <div className="order-2 lg:order-1 lg:col-span-8">
          <p className="font-mono text-xs font-medium tracking-[0.22em] text-slate-500 uppercase dark:text-slate-400">
            About Me
          </p>
          <h1 className="mt-2 font-display text-4xl font-extrabold tracking-tight text-slate-950 dark:text-white sm:text-5xl">
            {PROFILE.name}
          </h1>
          <p className="mt-3 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3.5 py-1 text-sm font-semibold text-slate-800 shadow-xs dark:border-white/15 dark:bg-[#171a21] dark:text-slate-100">
            <GraduationCap className="h-4 w-4 text-slate-500 dark:text-slate-400" />
            {PROFILE.title}
          </p>

          <div className="mt-6 space-y-4 text-[15px] leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
            <p>
              I am a consistent learner who treats programming as a craft built through steady
              daily practice. I actively participate in competitive programming contests and
              regularly work through Data Structures and Algorithms problems to sharpen my
              analytical thinking and problem-solving speed.
            </p>
            <p>
              Passionate about programming and emerging technology, I enjoy turning ideas into
              working applications. I am comfortable leveraging AI tools thoughtfully to speed up
              development and deepen my understanding — a practical, vibe-coding mindset that
              keeps me focused on building useful software while continuously exploring new
              technologies and strengthening my core engineering skills.
            </p>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-4 text-sm text-slate-500 dark:text-slate-400">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-4 w-4" />
              {PROFILE.location}
            </span>
            <span className="text-slate-300 dark:text-slate-600">·</span>
            <span>{PROFILE.college}</span>
          </div>
        </div>

        {/* Round Profile Picture */}
        <div className="order-1 flex justify-center lg:order-2 lg:col-span-4 lg:justify-end">
          <div className="relative">
            <div
              aria-hidden="true"
              className="absolute -inset-2 rounded-full bg-gradient-to-br from-slate-200/80 via-white to-slate-300/60 blur-lg dark:from-white/10 dark:via-slate-400/5 dark:to-white/10"
            />
            <div className="relative h-56 w-56 overflow-hidden rounded-full border-4 border-white bg-slate-100 shadow-[0_18px_45px_-16px_rgba(15,23,42,0.28)] dark:border-[#1e222b] dark:bg-[#171a21] dark:shadow-[0_18px_45px_-16px_rgba(0,0,0,0.7)] sm:h-64 sm:w-64">
              <img
                src={photoUrl}
                alt="Maheswaran S"
                className="h-full w-full scale-125 object-cover object-[50%_62%] transition-transform duration-500 hover:scale-[1.3]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Resume & LinkedIn Section */}
      <section className="mt-16 grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="premium-card flex flex-col gap-6 rounded-2xl p-6 sm:flex-row sm:items-center sm:p-8 lg:col-span-8">
          <a
            href={resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group w-full shrink-0 sm:w-48"
            aria-label="Open Resume PDF"
          >
            <MarbleCover
              label="RESUME"
              eyebrow={PROFILE.name}
              subtitle="Curriculum Vitae"
              aspect="doc"
              className="transition-transform duration-300 group-hover:-translate-y-1"
            />
          </a>

          <div className="flex flex-1 flex-col justify-between">
            <div>
              <p className="font-mono text-[11px] font-medium tracking-[0.2em] text-slate-500 uppercase dark:text-slate-400">
                Document
              </p>
              <h2 className="mt-1 font-display text-2xl font-bold text-slate-950 dark:text-white">
                My Resume
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                View or download my actual resume PDF containing my education, technical skills,
                projects, academic research, competitions, and certifications.
              </p>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-slate-950 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-slate-800 dark:bg-white dark:text-slate-950 dark:hover:bg-slate-200"
              >
                <ExternalLink className="h-4 w-4" />
                VIEW RESUME
              </a>
              <a
                href={resumeUrl}
                download="Maheswaran_S_Resume.pdf"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-900 transition-colors hover:border-slate-950 hover:bg-slate-50 dark:border-white/20 dark:bg-[#1e222b] dark:text-white dark:hover:border-white/40 dark:hover:bg-white/10"
              >
                <Download className="h-4 w-4" />
                DOWNLOAD RESUME
              </a>
            </div>
          </div>
        </div>

        <a
          href={PROFILE.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="premium-card group flex flex-col justify-between rounded-2xl p-6 sm:p-8 lg:col-span-4"
        >
          <div>
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#0A66C2] text-white shadow-sm transition-transform duration-300 group-hover:scale-105">
              <LinkedInLogo className="h-6 w-6" />
            </div>
            <h2 className="mt-5 font-display text-2xl font-bold text-slate-950 dark:text-white">
              LinkedIn
            </h2>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
              Connect with me professionally for collaborations, projects, and opportunities.
            </p>
          </div>

          <div className="mt-6 flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50/80 px-4 py-3 text-sm font-medium text-slate-800 transition-colors group-hover:border-[#0A66C2]/40 group-hover:bg-[#0A66C2]/5 dark:border-white/15 dark:bg-[#1e222b] dark:text-slate-100 dark:group-hover:border-[#38bdf8]/40">
            <span className="truncate font-mono text-xs">{PROFILE.linkedinDisplay}</span>
            <ExternalLink className="ml-2 h-4 w-4 shrink-0 text-slate-400 transition-colors group-hover:text-[#0A66C2] dark:group-hover:text-[#38bdf8]" />
          </div>
        </a>
      </section>
    </Layout>
  );
}
