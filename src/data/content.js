// ---------------------------------------------------------------------------
// All portfolio content lives here. Edit this file to update the site.
// Anything wrapped in <angle brackets> is a placeholder you should replace.
// ---------------------------------------------------------------------------

export const profile = {
  name: 'Tahsinul Islam Siam',
  shortName: 'Siam',
  role: 'Web Developer & Data / ML Enthusiast',
  location: 'Dhaka, Bangladesh',
  tagline:
    'I build for the web, dig through data for the story inside it, and spend my research hours teaching vehicles how to make decisions.',
  intro:
    "I'm a final-year Computer Science student at Daffodil International University who likes the messy middle between engineering and analysis — shipping clean interfaces on the front end, then training models and building reports that turn raw numbers into decisions.",
  email: 'hello@example.com',
  phone: '+880 1XXX-XXXXXX',
  github: 'https://github.com/your-username',
  linkedin: 'https://linkedin.com/in/your-username',
  resume: '#',
  availability: 'Open to internships & junior roles',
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
  'React',
  'JavaScript',
  'Python',
  'Pandas',
  'Scikit-learn',
  'D3.js / Plotly',
  'TensorFlow',
  'Git & GitHub',
  'SQL',
  'Research Writing',
];

// Hero-side capability list
export const highlights = [
  {
    title: 'Web Development',
    text: 'Responsive, accessible interfaces and full front-end builds with React and modern CSS.',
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
    title: 'Web Development',
    level: 'Comfortable',
    items: ['HTML5 & CSS3', 'JavaScript (ES6+)', 'React', 'Responsive design', 'Git & GitHub', 'REST APIs'],
  },
  {
    title: 'Data & Analysis',
    level: 'Comfortable',
    items: ['Python', 'Pandas', 'NumPy', 'SQL', 'Excel / Sheets', 'Plotly & Matplotlib', 'Power BI basics'],
  },
  {
    title: 'Machine Learning',
    level: 'Working',
    items: ['Scikit-learn', 'Model evaluation', 'Feature engineering', 'TensorFlow (learning)', 'PyTorch (learning)'],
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
    title: 'B.Sc. in Computer Science & Engineering',
    place: 'Daffodil International University — Dhaka, Bangladesh',
    detail:
      'Currently in my 4th year, graduating April 2027. Approximate CGPA 3.80 / 4.00. Coursework spanning data structures, machine learning, database systems and software engineering.',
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
    text: 'Turning coursework and side projects into documented, explainable case studies.',
  },
  {
    period: '2025',
    title: 'Deeper into ML & RL research',
    text: 'Model training practice plus reinforcement learning experiments in autonomous vehicle simulation.',
  },
  {
    period: '2023',
    title: 'Started at Daffodil International University',
    text: 'Began my CS degree and my first real web projects.',
  },
];
