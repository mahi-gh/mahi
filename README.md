# Maheswaran S — Personal Portfolio

A multi-page personal developer portfolio built with **React**, **TypeScript**, **Vite**, **React Router**, **Tailwind CSS**, and **Framer Motion**.

## Live Site

https://mahi-gh.github.io/mahi/

## Pages & Routes

- `/` — **Home**: Introduction, developer tagline, and quick navigation.
- `/about` — **About Me**: Story, circular profile photo, custom resume cover (`VIEW` / `DOWNLOAD`), and LinkedIn link.
- `/academics` — **Academics**: B.Tech Information Technology (`CGPA: 8.55`), SSLC (`92.8%`), and Higher Secondary (`94.3%`, CS `100/100`).
- `/skills` — **Skills**: Programming Languages (`C++` primary), Web Development / Frontend, and Backend / Database / Tools.
- `/achievements` — **Achievements**: `1700+ PROBLEMS SOLVED`, `40+ CONTESTS PARTICIPATED`, coding platform cards, CodeChef ratings panel (`1151` / `1311`), ICPC & Hackspark highlights.
- `/certifications` — **Certifications**: Single combined, date-interleaved CodeChef PDF (19 certificates) alongside individual Saylor, MongoDB, NPTEL, Cisco, HackerRank, IIT Bombay, NASSCOM, and Hyring certificates.
- `/projects` — **Projects**: FoodBridge, Personal Task Organizer, EcoWatt, and Academic Research (RNN-Based Multiclass Cyberbullying Classification).
- `/contact` — **Contact**: Direct emails and zero-cost `mailto:` contact form.

## Features

- Light & Dark mode toggle with `localStorage` persistence.
- Adaptive subtle winter snow animation (dark particles in light mode, light particles in dark mode) with gentle cursor-wind deflection and `prefers-reduced-motion` support.
- Responsive design across desktop, tablet, and mobile.
- Automated GitHub Pages deployment via GitHub Actions with SPA routing fallback (`404.html`).

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
```
