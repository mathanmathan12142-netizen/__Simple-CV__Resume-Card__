export type ProjectCategory = 'all' | 'security' | 'ai-data' | 'applications';

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  repoSlug: string;
  category: Exclude<ProjectCategory, 'all'>;
  categoryLabel: string;
  languages: string[];
  summary: string;
  problem: string;
  architecture: string;
  highlights: string[];
  githubUrl: string;
}

export interface SkillDomain {
  index: string;
  language: string;
  focus: string;
  description: string;
  capabilities: string[];
}

export const PROFILE = {
  name: 'Madhanraj D',
  roleTitle: 'Software Developer · CSBS Graduate',
  educationShort: 'B.Tech (Computer Science & Business Systems)',
  educationFull: 'Bachelor of Technology in Computer Science and Business Systems',
  experienceDuration: '1 Year',
  experienceHeadline: 'Software & Applied Systems Development',
  summary:
    'Computer Science and Business Systems graduate with 1 year of hands-on development experience across Java, Python, and C++. Focused on building reliable backend utilities, machine learning security pipelines, and clean web applications that connect technical architecture with practical business outcomes.',
  portraitUrl: '/assets/aistudio/Screenshot_2026-12-02_113350_74f9a2ac.png',
  contact: {
    email: 'mathanmathan12142@gmail.com',
    mobile: '8270180083',
    github: 'https://github.com/mathanmathan12142-netizen',
    linkedin: 'https://www.linkedin.com/in/madhanraj-d-937a0943a/',
  },
};

export const KEY_HIGHLIGHTS = [
  {
    value: '1 Year',
    label: 'Development Experience',
    detail: 'Applied systems & web engineering',
  },
  {
    value: 'B.Tech',
    label: 'CS & Business Systems',
    detail: 'Engineering & enterprise logic',
  },
  {
    value: '05',
    label: 'Core Projects',
    detail: 'Security, AI, finance & energy',
  },
  {
    value: 'Java · Python · C++',
    label: 'Primary Languages',
    detail: 'Plus HTML, CSS & JavaScript',
  },
];

export const SKILLS: SkillDomain[] = [
  {
    index: '01',
    language: 'Java',
    focus: 'Object-Oriented Design & Application Logic',
    description:
      'Structured software engineering using object-oriented principles, modular class architecture, collections, and exception-safe business logic.',
    capabilities: [
      'Object-Oriented Architecture',
      'Data Structures & Collections',
      'Modular Application Workflows',
    ],
  },
  {
    index: '02',
    language: 'Python',
    focus: 'Machine Learning, Security & Automation',
    description:
      'Data preprocessing, anomaly detection models, NLP intent routing, and rapid prototyping for fraud detection and network security systems.',
    capabilities: [
      'Classification & Anomaly Detection',
      'Conversational NLP Pipelines',
      'Data Analysis & Scripting',
    ],
  },
  {
    index: '03',
    language: 'C++',
    focus: 'Algorithms & Performance-Critical Systems',
    description:
      'Strong foundation in memory-aware programming, algorithmic efficiency, competitive problem solving, and low-overhead packet/system processing.',
    capabilities: [
      'STL & Algorithmic Optimization',
      'Memory & Pointer Discipline',
      'Systems-Level Problem Solving',
    ],
  },
];

export const EXPERIENCE_ITEMS = [
  {
    period: '1 Year',
    title: 'Software Developer — Applied Engineering & Systems',
    organization: 'Independent & Project-Led Engineering',
    description:
      'Designed, implemented, and tested full-lifecycle software projects spanning network intrusion detection, financial fraud classification, automated support workflows, and responsive web interfaces.',
    outcomes: [
      'Engineered Python classification pipelines for DDoS traffic monitoring and credit card fraud detection.',
      'Built structured expense management and solar resource evaluation tools using Java, HTML, CSS, and JavaScript.',
      'Applied C++ and Java algorithmic foundations to ensure predictable runtime behavior and clean modular separation.',
    ],
  },
];

export const EDUCATION_ITEMS = [
  {
    degree: 'B.Tech — Computer Science and Business Systems',
    stream: 'Computer Science & Business Systems (CSBS)',
    description:
      'Interdisciplinary undergraduate curriculum combining core computer science — algorithms, operating systems, databases, software engineering, and machine learning — with business systems modeling and operational decision-making.',
    coursework: [
      'Data Structures & Algorithms',
      'Object-Oriented Programming (Java & C++)',
      'Machine Learning & Security Analytics',
      'Software Engineering & Web Technologies',
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'solar-energy-resources',
    index: '01',
    title: 'Solar Energy Resources',
    repoSlug: 'Solar__Energy__Resources__01',
    category: 'applications',
    categoryLabel: 'Sustainability & Web',
    languages: ['Python', 'HTML', 'CSS', 'JavaScript'],
    summary:
      'Interactive solar resource assessment application engineered to evaluate photovoltaic potential, irradiance profiles, and clean energy adoption metrics.',
    problem:
      'Evaluating solar deployment viability requires clear visualization of site energy yield, seasonal variance, and clean-energy output estimates.',
    architecture:
      'Built with structured solar resource datasets and a responsive web interface that translates technical irradiance parameters into accessible planning insights.',
    highlights: [
      'Structured calculation workflows for solar yield and resource utilization.',
      'Clean responsive frontend presenting energy insights across desktop and mobile viewports.',
      'Modular codebase organized for transparent maintenance under Solar__Energy__Resources__01.',
    ],
    githubUrl: 'https://github.com/mathanmathan12142-netizen/Solar__Energy__Resources__01',
  },
  {
    id: 'ddos-detection-system',
    index: '02',
    title: 'DDoS Detection System',
    repoSlug: 'DDos__Detection__System__02',
    category: 'security',
    categoryLabel: 'Network Security',
    languages: ['Python', 'C++', 'Network Analysis'],
    summary:
      'Automated traffic inspection and anomaly detection pipeline built to identify distributed denial-of-service attack signatures before service degradation.',
    problem:
      'Volumetric and protocol-based DDoS floods overwhelm standard network gateways unless abnormal packet bursts are classified early.',
    architecture:
      'Combines feature extraction across packet rates, connection symmetry, and flow duration with supervised anomaly classification to isolate malicious bursts.',
    highlights: [
      'Monitors traffic flow indicators to distinguish legitimate spikes from coordinated flood patterns.',
      'Separates feature extraction from classification thresholds for rapid tuning.',
      'Published and maintained under DDos__Detection__System__02.',
    ],
    githubUrl: 'https://github.com/mathanmathan12142-netizen/DDos__Detection__System__02',
  },
  {
    id: 'expense-tracker',
    index: '03',
    title: 'Expense Tracker',
    repoSlug: 'Expense__tracker__03',
    category: 'applications',
    categoryLabel: 'Personal Finance',
    languages: ['Java', 'HTML', 'CSS', 'JavaScript'],
    summary:
      'Clean financial ledger and expense categorization utility designed to record daily transactions, monitor budgets, and summarize spending trends.',
    problem:
      'Manual expense logging frequently breaks down when interfaces add friction or fail to categorize recurring spending clearly.',
    architecture:
      'Implements structured ledger entries, category aggregation, and instant balance calculation with clear validation and responsive controls.',
    highlights: [
      'Real-time expense entry, filtering, and category-level expenditure summaries.',
      'Deterministic financial math preventing rounding or duplicate-entry drift.',
      'Maintained cleanly under Expense__tracker__03.',
    ],
    githubUrl: 'https://github.com/mathanmathan12142-netizen/Expense__tracker__03',
  },
  {
    id: 'ai-customer-support-chatbot',
    index: '04',
    title: 'AI Customer Support Chatbot',
    repoSlug: 'AI__Customer__Support__Chatbot__04-',
    category: 'ai-data',
    categoryLabel: 'Conversational NLP',
    languages: ['Python', 'JavaScript', 'NLP'],
    summary:
      'Automated customer service assistant built to interpret support queries, route intents accurately, and deliver immediate contextual responses.',
    problem:
      'Support teams spend significant bandwidth answering repetitive customer inquiries that can be resolved programmatically with intent matching.',
    architecture:
      'Processes natural-language queries through text normalization and intent classification, returning structured answers or escalating edge cases cleanly.',
    highlights: [
      'Intent recognition pipeline handling multi-topic customer service queries.',
      'Low-latency conversational interface designed for clear readability.',
      'Repository tracked under AI__Customer__Support__Chatbot__04-.',
    ],
    githubUrl: 'https://github.com/mathanmathan12142-netizen/AI__Customer__Support__Chatbot__04-',
  },
  {
    id: 'credit-card-fraud-detection',
    index: '05',
    title: 'Credit Card Fraud Detection',
    repoSlug: '__Credit__Card__Fraud__Detection__05',
    category: 'security',
    categoryLabel: 'Financial Security & ML',
    languages: ['Python', 'Scikit-Learn', 'Data Science'],
    summary:
      'Machine learning fraud-screening workflow trained on imbalanced transaction records to flag high-risk payment anomalies with minimal false positives.',
    problem:
      'Fraudulent credit card transactions represent a tiny fraction of overall volume, causing naive classifiers to miss real fraud.',
    architecture:
      'Applies feature scaling, class-imbalance handling, and precision-recall evaluation across transaction vectors to surface suspicious activity reliably.',
    highlights: [
      'Addresses severe class imbalance using targeted sampling and evaluation metrics.',
      'Evaluates precision, recall, and F1 trade-offs tailored to financial risk tolerance.',
      'Published under __Credit__Card__Fraud__Detection__05.',
    ],
    githubUrl: 'https://github.com/mathanmathan12142-netizen/__Credit__Card__Fraud__Detection__05',
  },
];
