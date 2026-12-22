import { useState, useEffect } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { Menu, X, Moon, Sun } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';
import { PROFILE } from '../data/portfolio';
import { assetUrl } from '../utils/assetUrl';

export const NAV_ITEMS = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About Me' },
  { to: '/academics', label: 'Academics' },
  { to: '/skills', label: 'Skills' },
  { to: '/achievements', label: 'Achievements' },
  { to: '/certifications', label: 'Certifications' },
  { to: '/projects', label: 'Projects' },
  { to: '/contact', label: 'Contact' },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-300 ${
        scrolled
          ? 'border-b border-slate-200/80 bg-white/85 backdrop-blur-md shadow-[0_1px_12px_-6px_rgba(15,23,42,0.12)] dark:border-white/10 dark:bg-[#0f1115]/85 dark:shadow-[0_1px_14px_-6px_rgba(0,0,0,0.6)]'
          : 'border-b border-transparent bg-white/65 backdrop-blur-sm dark:bg-[#0f1115]/65'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          to="/"
          className="group flex items-center gap-2.5 text-slate-900 transition-opacity hover:opacity-80 dark:text-slate-100"
        >
          <span className="relative h-8 w-8 overflow-hidden rounded-full border border-slate-200 bg-slate-100 shadow-sm dark:border-white/20 dark:bg-[#171a21]">
            <img
              src={assetUrl(PROFILE.photoPath)}
              alt="Maheswaran S"
              className="h-full w-full scale-125 object-cover object-[50%_62%]"
            />
          </span>
          <span className="font-display text-sm font-semibold tracking-tight text-slate-900 dark:text-white">
            Maheswaran S
          </span>
        </Link>

        {/* Desktop navigation + Theme Toggle */}
        <div className="flex items-center gap-2">
          <nav aria-label="Primary navigation" className="hidden items-center gap-0.5 lg:flex">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `relative rounded-lg px-3 py-1.5 text-[13px] font-medium transition-colors ${
                    isActive
                      ? 'text-slate-950 dark:text-white'
                      : 'text-slate-600 hover:bg-slate-100/80 hover:text-slate-950 dark:text-slate-400 dark:hover:bg-white/5 dark:hover:text-white'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {item.label}
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-pill"
                        className="absolute inset-x-2 -bottom-[1px] h-[2px] rounded-full bg-slate-950 dark:bg-white"
                        transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Theme Switcher Button (Right Top) */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            title={theme === 'dark' ? 'Light mode' : 'Dark mode'}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 transition-colors hover:border-slate-400 hover:text-slate-950 dark:border-white/15 dark:bg-[#171a21] dark:text-amber-300 dark:hover:border-white/30 dark:hover:text-amber-200"
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          {/* Mobile menu toggle */}
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 transition-colors hover:bg-slate-50 dark:border-white/15 dark:bg-[#171a21] dark:text-slate-200 dark:hover:bg-white/10 lg:hidden"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            aria-label="Mobile navigation"
            className="overflow-hidden border-b border-slate-200 bg-white/95 backdrop-blur-md dark:border-white/10 dark:bg-[#12151b]/95 lg:hidden"
          >
            <div className="mx-auto grid max-w-6xl grid-cols-2 gap-1 px-4 py-3 sm:grid-cols-4">
              {NAV_ITEMS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `rounded-lg px-3 py-2 text-center text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-slate-950 text-white dark:bg-white dark:text-slate-950'
                        : 'text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-white/10'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
