import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  FileText,
  Code2,
  Award,
  BookOpen,
  Trophy,
  Cpu,
  Mail,
  User,
} from 'lucide-react';
import { Layout } from '../components/Layout';
import { PROFILE } from '../data/portfolio';
import { LinkedInLogo, GitHubLogo } from '../components/BrandIcons';
import { assetUrl } from '../utils/assetUrl';

const EXPLORE_CARDS = [
  { to: '/about', title: 'About Me', desc: 'Story, photo & resume', icon: User },
  { to: '/academics', title: 'Academics', desc: 'B.Tech IT · 8.55 CGPA', icon: BookOpen },
  { to: '/skills', title: 'Skills', desc: 'C++, Web, Backend & SQL', icon: Cpu },
  { to: '/achievements', title: 'Achievements', desc: '1700+ solved · 40+ contests', icon: Trophy },
  { to: '/certifications', title: 'Certifications', desc: 'CodeChef bundle & more', icon: Award },
  { to: '/projects', title: 'Projects', desc: 'Apps & NLP research', icon: Code2 },
  { to: '/contact', title: 'Contact', desc: 'Direct email inquiry', icon: Mail },
];

export function HomePage() {
  return (
    <Layout description="Portfolio of Maheswaran S — B.Tech Information Technology Sophomore, competitive programmer, and developer.">
      <section className="flex min-h-[calc(100vh-11rem)] flex-col justify-center py-6 sm:py-10">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/90 px-3.5 py-1.5 text-xs font-medium text-slate-700 shadow-xs dark:border-white/15 dark:bg-[#171a21] dark:text-slate-200"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            <span>{PROFILE.title}</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.42, delay: 0.05 }}
            className="font-display text-4xl font-extrabold tracking-tight text-slate-950 dark:text-white sm:text-6xl lg:text-[4.25rem]"
          >
            {PROFILE.name}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.42, delay: 0.1 }}
            className="mt-4 font-mono text-sm font-medium tracking-tight text-slate-600 dark:text-slate-300 sm:text-base"
          >
            {PROFILE.tagline}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.42, delay: 0.15 }}
            className="mt-6 max-w-2xl text-base leading-relaxed text-slate-600 dark:text-slate-400 sm:text-lg"
          >
            A technology student and competitive programming enthusiast who enjoys solving
            algorithmic problems and building practical, clean applications with modern tools.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.42, delay: 0.2 }}
            className="mt-9 flex flex-wrap items-center gap-3.5"
          >
            <Link
              to="/projects"
              className="group inline-flex items-center gap-2 rounded-xl bg-slate-950 px-5 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:bg-slate-800 hover:shadow-md dark:bg-white dark:text-slate-950 dark:hover:bg-slate-200"
            >
              Explore Projects
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>

            <a
              href={assetUrl(PROFILE.resumePath)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-900 shadow-xs transition-all hover:border-slate-900 hover:bg-slate-50 dark:border-white/20 dark:bg-[#171a21] dark:text-slate-100 dark:hover:border-white/40 dark:hover:bg-[#1e222b]"
            >
              <FileText className="h-4 w-4" />
              View Resume
            </a>

            <div className="flex items-center gap-2 pl-1">
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
                className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 transition-colors hover:border-slate-900 hover:text-slate-950 dark:border-white/15 dark:bg-[#171a21] dark:text-slate-300 dark:hover:border-white/40 dark:hover:text-white"
              >
                <LinkedInLogo className="h-4 w-4" />
              </a>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Profile"
                className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 transition-colors hover:border-slate-900 hover:text-slate-950 dark:border-white/15 dark:bg-[#171a21] dark:text-slate-300 dark:hover:border-white/40 dark:hover:text-white"
              >
                <GitHubLogo className="h-4 w-4" />
              </a>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.48, delay: 0.28 }}
          className="mt-16 border-t border-slate-200/80 pt-10 dark:border-white/10"
        >
          <p className="mb-5 font-mono text-[11px] font-medium tracking-[0.2em] text-slate-500 uppercase dark:text-slate-400">
            Explore Portfolio
          </p>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {EXPLORE_CARDS.map(({ to, title, desc, icon: Icon }) => (
              <Link
                key={to}
                to={to}
                className="premium-card group flex items-center justify-between rounded-xl px-4 py-3.5"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-slate-700 transition-colors group-hover:bg-slate-950 group-hover:text-white dark:bg-white/10 dark:text-slate-200 dark:group-hover:bg-white dark:group-hover:text-slate-950">
                    <Icon className="h-4 w-4" />
                  </span>
                  <div>
                    <div className="text-sm font-semibold text-slate-900 dark:text-white">{title}</div>
                    <div className="text-xs text-slate-500 dark:text-slate-400">{desc}</div>
                  </div>
                </div>
                <ArrowRight className="h-3.5 w-3.5 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:text-slate-950 dark:text-slate-500 dark:group-hover:text-white" />
              </Link>
            ))}
          </div>
        </motion.div>
      </section>
    </Layout>
  );
}
