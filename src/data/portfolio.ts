export interface SocialLink {
  name: string;
  label: string;
  url: string;
}

export interface PlatformStat {
  id: string;
  name: string;
  count: string;
  handle: string;
  url: string;
  accent: string;
  badgeText: string;
}

export interface SkillGroup {
  category: string;
  subtitle: string;
  skills: {
    name: string;
    note?: string;
    primary?: boolean;
    abbr: string;
    color: string;
  }[];
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  status?: string;
  description: string;
  features: string[];
  technologies: string[];
  contribution?: string;
  githubUrl?: string;
  isResearch?: boolean;
  researchArea?: string;
}

export const PROFILE = {
  name: 'Maheswaran S',
  title: 'B.Tech Information Technology Sophomore',
  tagline: 'Turning algorithmic thinking into clean, practical software.',
  location: 'Mayiladuthurai, Tamil Nadu',
  college: 'Karpagam College of Engineering',
  duration: '2025 – 2029',
  primaryEmail: 'maheshcodez@gmail.com',
  collegeEmail: '717825f229@kce.ac.in',
  linkedin: 'https://www.linkedin.com/in/maheshin',
  linkedinDisplay: 'linkedin.com/in/maheshin',
  github: 'https://github.com/mahi-gh',
  githubDisplay: 'github.com/mahi-gh',
  codolio: 'https://codolio.com/profile/mahicodes',
  codolioDisplay: 'codolio.com/profile/mahicodes',
  resumePath: '/resume.pdf',
  photoPath: '/photo.jpeg',
};

export const ACADEMICS = [
  {
    id: 'btech',
    badge: 'CURRENTLY PURSUING',
    heading: 'B.Tech Information Technology',
    metric: 'CGPA: 8.55',
    highlight: null,
  },
  {
    id: 'sslc',
    badge: null,
    heading: '10th - SSLC',
    metric: '92.8%',
    highlight: null,
  },
  {
    id: 'hsc',
    badge: null,
    heading: '12th - Higher Secondary',
    metric: '94.3%',
    highlight: 'Computer Science: 100/100',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: 'Programming Languages',
    subtitle: 'Core languages used for competitive programming and software development.',
    skills: [
      { name: 'C++', note: 'Primary programming language', primary: true, abbr: 'C++', color: '#00599C' },
      { name: 'C', abbr: 'C', color: '#283593' },
      { name: 'Java', abbr: 'JV', color: '#E76F00' },
      { name: 'Python', note: 'Basics', abbr: 'PY', color: '#3776AB' },
    ],
  },
  {
    category: 'Web Development / Frontend',
    subtitle: 'Technologies used to build responsive and interactive user interfaces.',
    skills: [
      { name: 'HTML', abbr: 'HT', color: '#E34F26' },
      { name: 'JavaScript', abbr: 'JS', color: '#D4A017' },
      { name: 'React.js', abbr: 'RE', color: '#0EA5E9' },
    ],
  },
  {
    category: 'Backend / Database / Tools',
    subtitle: 'Server-side frameworks, ORM layers, and relational databases used in projects.',
    skills: [
      { name: 'Flask', abbr: 'FL', color: '#111827' },
      { name: 'SQLAlchemy', abbr: 'SA', color: '#B91C1C' },
      { name: 'SQL', abbr: 'SQ', color: '#2563EB' },
    ],
  },
];

export const PLATFORM_STATS: PlatformStat[] = [
  {
    id: 'codechef',
    name: 'CodeChef',
    count: '1200+',
    handle: '@maheshcc',
    url: 'https://www.codechef.com/users/maheshcc',
    accent: '#5B4638',
    badgeText: 'CC',
  },
  {
    id: 'codeforces',
    name: 'Codeforces',
    count: '150+',
    handle: '@maheshcf',
    url: 'https://codeforces.com/profile/maheshcf',
    accent: '#1F8ACB',
    badgeText: 'CF',
  },
  {
    id: 'gfg',
    name: 'GeeksforGeeks',
    count: '120+',
    handle: '@maheshlc',
    url: 'https://www.geeksforgeeks.org/user/maheshlc/',
    accent: '#2F8D46',
    badgeText: 'GfG',
  },
  {
    id: 'atcoder',
    name: 'AtCoder',
    count: '100+',
    handle: '@maheshac',
    url: 'https://atcoder.jp/users/maheshac',
    accent: '#222222',
    badgeText: 'AC',
  },
  {
    id: 'leetcode',
    name: 'LeetCode',
    count: '70+',
    handle: '@maheshlcd',
    url: 'https://leetcode.com/u/maheshlcd/',
    accent: '#FFA116',
    badgeText: 'LC',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'foodbridge',
    title: 'FoodBridge',
    subtitle: 'Surplus Food Redistribution Platform',
    status: 'Full-Stack Project',
    description:
      'A full-stack platform connecting surplus food donors with NGOs and receivers through a structured redistribution workflow.',
    features: [
      'Role-based access control for Donors, NGOs/Receivers, and Admins.',
      'Geospatial pickup mapping powered by Leaflet.js and OpenStreetMap.',
      'QR-based food handoff verification for reliable transfers.',
    ],
    technologies: ['React.js', 'Vite', 'Flask', 'SQLAlchemy', 'MySQL', 'Leaflet.js', 'OpenStreetMap', 'JWT'],
    contribution: 'Developed the full-stack redistribution workflow, role-based access control, geospatial mapping, and QR verification (also presented at Hackspark 2026 Final Round among 527 teams).',
  },
  {
    id: 'personal-task-organizer',
    title: 'Personal Task Organizer',
    subtitle: 'Local-First Task Management Dashboard',
    status: 'In Development',
    description:
      'A local-first task manager featuring multiple user-created sheets, task completion history, search, and reminders persisted in SQLite.',
    features: [
      'Multiple user-created sheets with completion history, search, and reminders.',
      'Multi-view dashboard (Home, Search, History, Settings, Progression) with progress tracking.',
      'Password and sheet-lock protection with JSON import/export support.',
    ],
    technologies: ['React.js', 'TypeScript', 'Vite', 'SQLite'],
    contribution: 'Designing and building the local-first architecture, dashboard views, persistence layer, and data import/export workflow.',
  },
  {
    id: 'ecowatt',
    title: 'EcoWatt',
    subtitle: 'Clean Energy Awareness Platform',
    status: 'Web Project',
    description:
      'A responsive website promoting UN Sustainable Development Goal 7 (Affordable and Clean Energy), highlighting renewable energy solutions and sustainability action plans.',
    features: [
      'Responsive informational pages covering renewable energy and SDG 7 action plans.',
      'Interactive energy calculator engaging visitors with clean-energy concepts.',
    ],
    technologies: ['HTML5', 'CSS3', 'JavaScript'],
    contribution: 'Developed the responsive interface and implemented the interactive energy calculator.',
  },
  {
    id: 'cyberbullying-research',
    title: 'RNN-Based Multiclass Cyberbullying Classification with Classical Model Benchmarking',
    subtitle: 'Academic Research',
    status: 'Research Paper',
    isResearch: true,
    researchArea: 'Natural Language Processing (NLP) & Machine Learning',
    description:
      'Proposed an NLP framework that classifies social media comments into four categories: Non-Bullying, Trolling, Sexual Harassment, and Threats.',
    features: [
      'Benchmarked an RNN against six classical ML algorithms: Random Forest, Decision Tree, KNN, SVM, Logistic Regression, and Naive Bayes.',
      'Used TF-IDF feature representation alongside class-wise evaluation metrics.',
      'Performed feature importance analysis across the multiclass classification pipeline.',
    ],
    technologies: ['RNN', 'TF-IDF', 'Random Forest', 'Decision Tree', 'KNN', 'SVM', 'Logistic Regression', 'Naive Bayes'],
    contribution: 'Proposed the multiclass NLP classification framework and designed the comparative benchmarking methodology.',
  },
];
