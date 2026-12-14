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
  phone: '01322716969',
  github: 'https://github.com/TahsinulislamSiam',
  linkedin: 'https://www.linkedin.com/in/tahsinul-islam-639004305/',
  resume: '/Tahsinul-Islam-Siam-CV.pdf',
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
    title: 'FixFlow — Smart Maintenance SaaS',
    year: '2026',
    category: 'Full-stack SaaS',
    summary:
      'A maintenance management platform: report a fault with photos and GPS, let an AI triage engine categorise it, auto-assign the best technician, then track the repair with live SLA analytics.',
    bullets: [
      'Four role-based portals — reporter, technician, manager, admin — over one PostgreSQL schema',
      'Transparent skill-and-workload scorer that explains why each technician was chosen',
      'Socket.IO pushes ticket updates, comments and SLA breaches in real time',
      'In-house NLP triage engine predicts category, urgency and safety flags',
    ],
    tags: ['React', 'Node.js', 'Express', 'PostgreSQL', 'Prisma', 'Socket.IO'],
    links: [
      { label: 'Live demo', href: 'https://fixflow1.netlify.app/' },
      { label: 'Repository', href: 'https://github.com/TahsinulislamSiam/FixFlow-Smart-Management-system-SaaS' },
    ],
    image: '/projects/fixflow.jpg',
    imageAlt: 'FixFlow landing page in warm cream and amber with the reporter sign-in card',
    featured: true,
  },
  {
    title: 'Personal Learning Center — Learning Workspace',
    year: '2026',
    category: 'Full-stack / Personal Knowledge',
    summary:
      'A private learning workspace: bring in any document you study from, keep certifications with their proof and expiry dates, and plan the classes and deadlines you must not forget — all on one local machine.',
    bullets: [
      'Gmail-verified accounts: six-digit code by email, hashed codes with expiry and resend cooldown, bcrypt passwords and JWT sessions',
      'Accepts any file at all — PDFs, Office, .pbix, .ipynb, media, archives — and previews PDF, image, audio, video, text, code, CSV tables and Jupyter notebooks in the app',
      'Certifications show Valid / Expires in N days / Expired from their dates, with the scanned proof attached',
      'Schedule groups classes, deadlines and study blocks by day, with reminder lead times and overdue items surfaced on the dashboard',
    ],
    tags: ['React', 'Vite', 'Tailwind CSS', 'Express', 'Prisma', 'SQLite', 'JWT'],
    links: [
      { label: 'Live demo', href: 'https://personal-learning-center.netlify.app/' },
      { label: 'Repository', href: 'https://github.com/TahsinulislamSiam/Personal_Blended_Learning' },
    ],
    image: '/projects/personal-learning-center.jpg',
    imageAlt: 'Personal Learning Center sign-in page with a shelf illustration and the sign-in card',
  },
  {
    title: 'Admission Co-Pilot — University Admission Platform',
    year: '2026',
    category: 'Full-stack / Bilingual EdTech',
    summary:
      'A Bangla–English admission companion for Bangladeshi applicants: verified university guides, RAG question search, mock tests and live fee checks — all served by a proxied API so no token ever reaches the browser.',
    bullets: [
      'Bilingual UI (Bangla / EN) with student and admin roles over a Drizzle + PostgreSQL schema',
      'Question search and mock tests go through server-side proxies to an external RAG/LLM bank',
      'Live private-university fees: one small parser per site, validated against captured page fixtures, 6-hour cache, last-good fallback',
      'QS rankings ingested automatically — the live edition is discovered, so no one types positions in',
    ],
    tags: ['React', 'Express', 'Drizzle ORM', 'PostgreSQL', 'TanStack Query', 'i18next'],
    links: [
      { label: 'Live demo', href: 'https://admission-co-pilot.vercel.app/' },
      { label: 'Repository', href: 'https://github.com/TahsinulislamSiam/Admission-Co-pilot' },
    ],
    image: '/projects/admission-copilot.jpg',
    imageAlt: 'Admission Co-Pilot Bangla landing page with headline and start buttons',
  },
  {
    title: 'JobScope BD — Salary Prediction App',
    year: '2026',
    category: 'Machine Learning / Regression',
    summary:
      'An end-to-end regression project on a 10,200-row job-market dataset: clean the data, compare five models, then let anyone type in a posting and get an estimated average salary from a Gradio app.',
    bullets: [
      'Built the target as (salary_min + salary_max) / 2, dropping rows without both bounds and removing duplicates so nothing is guessed',
      'One-hot encoding, median imputation and TF-IDF over title + skills + description wrapped in one scikit-learn pipeline, saved with Joblib',
      'Compared Linear, Ridge, Decision Tree, Random Forest and Extra Trees regression on MAE, MSE, RMSE and R² — chosen by lowest test RMSE',
      'Gradio form takes company, location, job type, experience, work arrangement and full description, then returns the predicted salary with its caveats',
    ],
    tags: ['Python', 'Scikit-learn', 'Pandas', 'TF-IDF', 'Gradio', 'Joblib'],
    links: [
      { label: 'Repository', href: 'https://github.com/TahsinulislamSiam/Job_Salary_Prediction_using_Gradio' },
    ],
    image: '/projects/salary-prediction.svg',
    imageAlt: 'Illustration of a Gradio salary prediction form beside a predicted salary result and model comparison bars',
  },
  {
    title: 'Law.BD — Lawyer Booking Platform',
    year: '2025',
    category: 'Frontend / Booking System',
    summary:
      'Browse verified lawyers across Bangladesh and book a consultation: a two-step booking flow with NID validation, a 25% advance through a demo gateway, and a printable confirmation.',
    bullets: [
      'React Router 7 data router with loaders across 8 routes, including an admin panel behind env credentials',
      'Two-step booking — details with 10/13/17-digit NID checks, then a demo bKash / Rocket / card advance',
      'Confirmation and PDF receipt generate a reference, advance paid and balance due at the meeting',
      'Bookings persist in the browser, and failed lawyer images fall back to a local asset',
    ],
    tags: ['React', 'Vite', 'Tailwind CSS', 'React Router', 'daisyUI', 'jsPDF'],
    links: [
      { label: 'Live demo', href: 'https://bd-lawyeronline-booking.netlify.app/' },
      { label: 'Repository', href: 'https://github.com/TahsinulislamSiam/BD-Lawyer-Online-Platform' },
    ],
    image: '/projects/lawyer-bd.jpg',
    imageAlt: 'Law.BD home page listing verified lawyers with booking call to action',
  },
  {
    title: 'Gadget_Mania — Gadget Storefront',
    year: '2025',
    category: 'Frontend / E-commerce',
    summary:
      'A dark-neon storefront for phones, laptops and cameras: faceted catalogue browsing, full-text search, and a client-side cart and wishlist that survive a refresh.',
    bullets: [
      'Faceted filters, seven sort modes and search kept in the URL, so any view is shareable',
      'Slide-over cart with savings, delivery and free-shipping progress, saved to localStorage',
      'Keyboard-friendly search typeahead, focus rings and reduced-motion support',
    ],
    tags: ['React', 'Vite', 'Tailwind CSS', 'React Router'],
    links: [
      { label: 'Live demo', href: 'https://gadgetmania1.netlify.app/' },
      { label: 'Repository', href: 'https://github.com/TahsinulislamSiam/Gadget_Mania' },
    ],
    image: '/projects/gadgetmania.jpg',
    imageAlt: 'Gadget_Mania storefront home page with hero and product card',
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

export const approach = [
  {
    title: 'Understand the problem first',
    text: 'Read the data, sketch the flow, then choose the tool. The shortest path to a wrong answer is jumping into code.',
  },
  {
    title: 'Build the honest version',
    text: 'Working software that says what it cannot do beats a demo that hides its edges.',
  },
  {
    title: 'Measure, then explain',
    text: 'Numbers without context are noise — every chart and model ships with a plain-language read.',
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
    title: 'Building modern websites',
    text: 'Designing and shipping modern, responsive sites and web apps — React, Tailwind, real APIs, deployed and documented.',
  },
  {
    period: '2025',
    title: 'Deeper into ML & RL research',
    text: 'Model training practice plus reinforcement learning experiments in autonomous vehicle simulation.',
  },
  {
    period: '2024',
    title: 'Diving into web development',
    text: 'Started building pages for real: HTML, CSS and JavaScript first, then React — and never really stopped.',
  },
  {
    period: '2023',
    title: 'Started at Daffodil International University',
    text: 'Began my Software Engineering degree and my first real full-stack projects.',
  },
];
