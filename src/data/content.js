// ---------------------------------------------------------------------------
// All portfolio content lives here. Edit this file to update the site.
// Anything wrapped in <angle brackets> is a placeholder you should replace.
// ---------------------------------------------------------------------------

export const profile = {
  name: 'Tahsinul Islam',
  shortName: 'Siam',
  role: 'Full-stack Developer & Data/ML Researcher',
  program: 'Final year, Software Engineering',
  location: 'Dhaka, Bangladesh',
  tagline:
    'I build for the web, dig through data for the story inside it, and spend my research hours teaching vehicles how to make decisions.',
  intro:
    "I'm a final-year Software Engineering student at Daffodil International University who likes the messy middle between engineering and analysis — shipping clean interfaces and solid APIs on one side, then training models and building reports that turn raw numbers into decisions on the other.",
  email: 'mohammadsiam8760@gmail.com',
  phone: '',
  github: 'https://github.com/TahsinulislamSiam',
  linkedin: 'https://www.linkedin.com/in/tahsinul-islam-639004305/',
  resume: '#',
  availability: 'Open to internships & software engineering roles',
};

export const stats = [
  { value: '3.80', label: 'CGPA (approx.)' },
  { value: '2027', label: 'Graduating' },
  { value: '6+', label: 'Focus areas' },
  { value: 'Dhaka', label: 'Based in' },
];

// Words that scroll in the marquee strips.
export const marqueeTop = [
  'Web Development',
  'Data Visualisation',
  'Data Analysis',
  'Business Analysis',
  'Reinforcement Learning',
  'Autonomous Vehicles',
  'Machine Learning',
  'Deep Learning',
  'NLP',
  'Research',
];

export const marqueeBottom = [
  'JavaScript',
  'TypeScript',
  'Python',
  'React.js',
  'Next.js',
  'Node.js',
  'NestJS',
  'FastAPI',
  'MongoDB',
  'PostgreSQL',
  'SQL',
  'Git & GitHub',
];

// Hero-side capability list
export const highlights = [
  {
    title: 'Full-stack Development',
    text: 'Front end in React and Next.js, back end in Node/NestJS or FastAPI, with typed contracts end to end.',
    icon: 'code',
  },
  {
    title: 'Data Visualisation',
    text: 'Dashboards and charts that make a dataset readable in seconds, not minutes.',
    icon: 'chart',
  },
  {
    title: 'Machine Learning',
    text: 'Feature engineering, model training, evaluation, and honest reporting of results.',
    icon: 'brain',
  },
  {
    title: 'Reinforcement Learning Research',
    text: 'Studying decision-making policies for autonomous vehicles — simulation first.',
    icon: 'car',
  },
];

export const skillGroups = [
  {
    title: 'Languages',
    level: 'Comfortable',
    items: ['JavaScript', 'TypeScript', 'Python', 'SQL', 'HTML5 & CSS3'],
  },
  {
    title: 'Backend & Databases',
    level: 'Comfortable',
    items: ['Node.js', 'NestJS', 'FastAPI', 'REST APIs', 'PostgreSQL', 'MongoDB', 'SQL'],
  },
  {
    title: 'Frontend',
    level: 'Comfortable',
    items: ['React.js', 'Next.js', 'Responsive design', 'Git & GitHub'],
  },
  {
    title: 'Foundations',
    level: 'Solid',
    items: ['Data structures & algorithms', 'OOP', 'Design patterns', 'Software architecture'],
  },
  {
    title: 'Data & Machine Learning',
    level: 'Working',
    items: ['Pandas', 'NumPy', 'Scikit-learn', 'Plotly & Matplotlib', 'Model evaluation'],
  },
  {
    title: 'Research',
    level: 'Ongoing',
    items: ['Reinforcement learning', 'Autonomous vehicle simulation', 'Deep learning', 'NLP', 'Literature review'],
  },
];

// Replace these with your real projects. `featured: true` gets the wide card.
export const projects = [
  {
    title: 'RL Agent for Autonomous Lane Keeping',
    year: '2025 — ongoing',
    category: 'Research / Reinforcement Learning',
    summary:
      'A simulated driving environment where an agent learns lane-keeping behaviour through reward shaping, with logged episode metrics to compare policy variants.',
    bullets: [
      'Built a custom reward function balancing lane centring and steering smoothness',
      'Tracked reward, episode length and collision rate across training runs',
      'Documented failure modes instead of only reporting the best run',
    ],
    tags: ['Python', 'Reinforcement Learning', 'Simulation'],
    links: [{ label: 'Repository', href: '#' }, { label: 'Write-up', href: '#' }],
    featured: true,
  },
  {
    title: 'Sales Performance Dashboard',
    year: '2025',
    category: 'Data Analytics',
    summary:
      'An interactive dashboard that turns a year of transactional data into category, region and margin views for a non-technical audience.',
    bullets: [
      'Cleaned and joined multi-file raw data into a single tidy table',
      'Designed drill-down views with clear KPI cards and trend lines',
      'Wrote a short insight summary with each monthly view',
    ],
    tags: ['Python', 'Pandas', 'Plotly', 'Data Viz'],
    links: [{ label: 'Live demo', href: '#' }, { label: 'Code', href: '#' }],
  },
  {
    title: 'Customer Churn Prediction Model',
    year: '2025',
    category: 'Machine Learning',
    summary:
      'A classification pipeline that predicts churn risk, with cleaned features, cross-validated model comparison and an honest precision/recall trade-off discussion.',
    bullets: [
      'Compared logistic regression, random forest and gradient boosting',
      'Handled class imbalance rather than ignoring it',
      'Reported confusion matrix and calibration alongside accuracy',
    ],
    tags: ['Scikit-learn', 'Python', 'Classification'],
    links: [{ label: 'Code', href: '#' }],
  },
  {
    title: 'Business Requirements Case Study',
    year: '2024',
    category: 'Business Analysis',
    summary:
      'A process analysis for a small retail workflow: as-is mapping, friction points, and a prioritised set of improvement recommendations.',
    bullets: [
      'Interviewed stakeholders and mapped the end-to-end process',
      'Ranked recommendations by effort against impact',
      'Presented findings to a panel as a structured report',
    ],
    tags: ['Requirement Analysis', 'Process Mapping', 'Documentation'],
    links: [{ label: 'Read the case study', href: '#' }],
  },
  {
    title: 'Portfolio Website',
    year: '2026',
    category: 'Web Development',
    summary:
      'This site: a hand-built React single page with a dark theme, animated marquee strips and scroll-reveal sections — no component library.',
    bullets: [
      'Custom CSS design system with tokens and reduced-motion support',
      'Content split from components so text edits never touch layout code',
    ],
    tags: ['React', 'Vite', 'CSS'],
    links: [{ label: 'Repository', href: '#' }],
  },
];

export const education = [
  {
    period: '2023 — 2027 (expected)',
    title: 'B.Sc. in Software Engineering',
    place: 'Daffodil International University — Dhaka, Bangladesh',
    detail:
      'Currently in my final year, graduating April 2027. Approximate CGPA 3.80 / 4.00. Coursework spanning data structures and algorithms, OOP, design patterns, software architecture, databases and machine learning.',
  },
];

// ---------------------------------------------------------------------------
// Certifications. Add as many as you like — the grid fills automatically.
// `title` and `issuer` are required; the rest are optional.
//   href:         link to the credential / certificate page ("#" hides the link)
//   credentialId: the ID printed on the certificate, shown in the card footer
//   skills:       short tags for what the certificate covered
// Keep them newest-first; the order here is the order on the page.
// ---------------------------------------------------------------------------
export const certifications = [
  // ---- EXAMPLE ENTRIES — delete/replace with your real certificates ----
  {
    title: 'Machine Learning Specialization',
    issuer: 'Coursera · DeepLearning.AI',
    date: '2025',
    credentialId: 'ABCD1234EFGH',
    href: 'https://www.coursera.org/account/accomplishments/verify/XXXX',
    skills: ['Supervised learning', 'Neural networks', 'Model evaluation'],
  },
  {
    title: 'Data Analysis with Python',
    issuer: 'freeCodeCamp',
    date: '2025',
    credentialId: '',
    href: 'https://www.freecodecamp.org/certification/XXXX/data-analysis-with-python',
    skills: ['Pandas', 'NumPy', 'Data cleaning'],
  },
  {
    title: 'Full-Stack Web Development Bootcamp',
    issuer: 'Udemy',
    date: '2024',
    credentialId: 'UC-XXXXXXXX',
    href: 'https://www.udemy.com/certificate/UC-XXXXXXXX/',
    skills: ['React', 'Node.js', 'REST APIs'],
  },
  {
    title: 'SQL for Data Science',
    issuer: 'Coursera · UC Davis',
    date: '2024',
    credentialId: '',
    href: '',
    skills: ['SQL', 'Joins', 'Aggregation'],
  },
];

export const learning = [
  { label: 'Deep Learning', note: 'Neural network fundamentals, training and evaluation' },
  { label: 'Natural Language Processing', note: 'Text preprocessing, embeddings, transformer basics' },
  { label: 'Reinforcement Learning', note: 'Policy learning for autonomous driving research' },
];

export const timeline = [
  {
    period: '2026',
    title: 'Building a public portfolio of work',
    text: 'Turning projects into documented case studies with real code behind them.',
  },
  {
    period: '2025',
    title: 'Deeper into ML & RL research',
    text: 'Model training practice plus reinforcement learning experiments in autonomous vehicle simulation.',
  },
  {
    period: '2023',
    title: 'Started at Daffodil International University',
    text: 'Began my Software Engineering degree and my first real full-stack projects.',
  },
];
