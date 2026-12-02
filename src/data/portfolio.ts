/**
 * Single source of truth for all portfolio content.
 * Everything here is taken from Moganaprasath V's CV (Moganaprasath_Updated_CV.docx).
 * Edit this file to update the site — no markup changes needed.
 *
 * Placeholders are marked with `TODO` and render as clearly labelled "to be added" notes.
 */

const base = import.meta.env.BASE_URL;

export type IconName =
  | 'chart-candlestick'
  | 'chart-line'
  | 'chart-pie'
  | 'calculator'
  | 'landmark'
  | 'globe'
  | 'users'
  | 'layers'
  | 'wrench'
  | 'scale'
  | 'trending-up'
  | 'presentation';

export interface Profile {
  name: string;
  shortName: string;
  initials: string;
  role: string;
  headline: string;
  intro: string;
  location: string;
  email: string;
  linkedin: string;
  /** Not present in the CV — leave empty unless a verified URL is provided. */
  github: string;
  resumePdf: string;
  /** Background-removed cut-outs (transparent WebP) so they sit naturally on both themes. */
  portrait: {
    src: string;
    srcSmall: string;
    width: number;
    height: number;
    alt: string;
  };
  aboutPortrait: { src: string; width: number; height: number; alt: string };
  status: string[];
}

export interface Stat {
  value: string;
  label: string;
}

export interface SkillGroup {
  index: string;
  title: string;
  icon: IconName;
  blurb: string;
  items: string[];
}

export type ProjectCategory = 'Corporate Finance' | 'Investments' | 'International' | 'Management';

export interface Project {
  title: string;
  subject?: string;
  year: string;
  institution: string;
  context?: string;
  category: ProjectCategory;
  description: string;
  methods: string[];
  /** Companies / entities named in the CV for this project — shown on the cover. */
  entities?: string[];
  featured?: boolean;
  badge?: string;
  icon: IconName;
  /** Only add links that actually exist. */
  links?: { label: string; href: string }[];
}

export interface Role {
  organisation: string;
  role: string;
  location?: string;
  period?: string;
  kind: 'Internship' | 'Leadership';
  points: string[];
}

export interface Education {
  institution: string;
  location: string;
  degree: string;
  period: string;
  detail?: string;
  current?: boolean;
}

export interface Certification {
  title: string;
  issuer: string;
  year: string;
}

export interface Achievement {
  title: string;
  period: string;
  icon: 'award' | 'trophy';
}

export interface Publication {
  title: string;
  journal: string;
  journalShort: string;
  year: string;
  summary: string;
  /** TODO: add DOI once confirmed (CV: "DOI and conference details to be added when confirmed"). */
  doi: string;
  /** TODO: add conference name once confirmed. */
  conference: string;
}

export const profile: Profile = {
  name: 'Moganaprasath V',
  shortName: 'Moganaprasath',
  initials: 'MV',
  role: 'MBA (Finance) Candidate',
  headline: 'Financial analysis, valuation & investment research.',
  intro:
    'BBA (Finance) graduate from Christ University with a CGPA of 8.89, now pursuing an MBA in Finance at Lovely Professional University. I build financial models, analyse portfolios and capital structures, and published research on Bajaj Auto’s financing strategy.',
  location: 'India',
  email: 'moganaprasath1@gmail.com',
  linkedin: 'https://www.linkedin.com/in/moganaprasath-vasudevan-883b38320/',
  github: '',
  resumePdf: `${base}resume/Moganaprasath_V_Resume.pdf`,
  portrait: {
    src: `${base}images/hero-portrait.webp`,
    srcSmall: `${base}images/hero-portrait-360.webp`,
    width: 556,
    height: 860,
    alt: 'Moganaprasath V standing with arms crossed, wearing a navy blazer and white shirt',
  },
  aboutPortrait: {
    src: `${base}images/about-portrait.webp`,
    width: 304,
    height: 589,
    alt: 'Moganaprasath V in a beige suit, looking to the side',
  },
  status: ['MBA Finance · 2026–2028', 'Published researcher · IJABF'],
};

/** Counts derived directly from the CV — no estimates. */
export const stats: Stat[] = [
  { value: '8.89', label: 'BBA CGPA, Christ University' },
  { value: '12', label: 'Finance & management projects' },
  { value: '8', label: 'Professional certifications' },
  { value: '1', label: 'Published research paper' },
];

export const about = {
  paragraphs: [
    'I am a finance student who enjoys taking a company apart on paper — its financing choices, capital structure, value creation and risk — and putting the story back together in numbers.',
    'At Christ University I completed a BBA in Finance (CGPA 8.89), working through projects in M&A modelling, portfolio construction, derivatives pricing and value-based performance. I am now pursuing an MBA in Finance at Lovely Professional University, where my research on Bajaj Auto’s financing strategy was published in the International Journal of Accounting, Business and Finance.',
    'Outside the classroom I founded the 1% Investment Club to make stock-market learning a peer activity, led finance for my university’s alumni committee and headed its sports organising committee.',
  ],
  interests: [
    'Financial analysis & modelling',
    'Investment research',
    'Portfolio & risk–return analysis',
    'Mergers & acquisitions',
    'Corporate finance & capital structure',
  ],
};

export const skillGroups: SkillGroup[] = [
  {
    index: '01',
    title: 'Finance',
    icon: 'chart-candlestick',
    blurb: 'Core analytical capabilities applied across academic and research projects.',
    items: [
      'Financial Analysis',
      'Financial Modelling',
      'Portfolio Analysis',
      'Investment Research',
      'Risk–Return Analysis',
      'Capital Structure Analysis',
      'Market Research',
    ],
  },
  {
    index: '02',
    title: 'Tools & Platforms',
    icon: 'wrench',
    blurb: 'Software used for modelling, statistics and visual reporting.',
    items: ['Microsoft Excel', 'SPSS', 'Tableau', 'Power BI'],
  },
  {
    index: '03',
    title: 'Methods Applied',
    icon: 'calculator',
    blurb: 'Valuation and performance frameworks used in the projects below.',
    items: [
      'Purchase Price Allocation',
      'Scenario & Trend Analysis',
      'Valuation Analysis',
      'SVA · MVA · CVA',
      'Risk-adjusted Performance Measures',
      'F&O Payoff & Model Pricing',
    ],
  },
  {
    index: '04',
    title: 'Power Skills',
    icon: 'users',
    blurb: 'How I work with people, events and stakeholders.',
    items: [
      'Leadership',
      'Team Coordination',
      'Communication',
      'Event Management',
      'Problem Solving',
      'Stakeholder Coordination',
    ],
  },
];

export const projects: Project[] = [
  {
    title: 'Evolution of Financing Strategy',
    subject: 'Bajaj Auto Limited',
    year: '2026',
    institution: 'Lovely Professional University',
    context: 'Financial analysis and research',
    category: 'Corporate Finance',
    description:
      'Examined the company’s financing strategy and financial performance. The research was published in IJABF and presented at a conference.',
    methods: ['Financial Analysis', 'Financing Strategy', 'Research'],
    entities: ['Bajaj Auto'],
    featured: true,
    badge: 'Published · IJABF',
    icon: 'presentation',
  },
  {
    title: 'M&A Financial Modelling',
    subject: 'Axis Bank & Citibank India',
    year: '2026',
    institution: 'Christ University',
    category: 'Corporate Finance',
    description:
      'Analysed Axis Bank’s acquisition of Citibank India’s consumer business using purchase price allocation (PPA), scenario, trend and valuation analysis.',
    methods: ['PPA', 'Scenario Analysis', 'Trend Analysis', 'Valuation'],
    entities: ['Axis Bank', 'Citibank India'],
    featured: true,
    icon: 'landmark',
  },
  {
    title: 'Portfolio Construction & Risk–Return Analysis',
    year: '2026',
    institution: 'Christ University',
    category: 'Investments',
    description:
      'Constructed and analysed a portfolio of TCS, Maruti Suzuki India, Asian Paints and Reliance Industries, focusing on risk and return.',
    methods: ['Portfolio Construction', 'Risk–Return Analysis'],
    entities: ['TCS', 'Maruti Suzuki', 'Asian Paints', 'Reliance'],
    featured: true,
    icon: 'chart-pie',
  },
  {
    title: 'Mutual Fund Portfolio Construction',
    year: '2025',
    institution: 'Christ University',
    category: 'Investments',
    description:
      'Constructed mutual fund portfolios for three investor profiles using risk-adjusted performance measures.',
    methods: ['Risk-adjusted Measures', 'Investor Profiling'],
    icon: 'layers',
  },
  {
    title: 'F&O Payoff and Model Pricing',
    subject: 'L&T and TCS',
    year: '2025',
    institution: 'Christ University',
    category: 'Investments',
    description:
      'Compared futures and options payoffs and model-based pricing for Larsen & Toubro and TCS.',
    methods: ['Derivatives', 'Option Pricing Models'],
    entities: ['Larsen & Toubro', 'TCS'],
    icon: 'chart-line',
  },
  {
    title: 'Value-based Financial Performance',
    subject: 'Tata Motors',
    year: '2025',
    institution: 'Christ University',
    category: 'Corporate Finance',
    description:
      'Evaluated performance using Shareholder Value Added (SVA), Market Value Added (MVA), Cash Value Added (CVA) and operating indicators.',
    methods: ['SVA', 'MVA', 'CVA'],
    entities: ['Tata Motors'],
    icon: 'trending-up',
  },
  {
    title: 'Capital Structure Analysis',
    subject: 'Tata Steel',
    year: '2025',
    institution: 'Christ University',
    category: 'Corporate Finance',
    description: 'Examined capital structure to assess strategic financing decisions.',
    methods: ['Capital Structure', 'Financing Decisions'],
    entities: ['Tata Steel'],
    icon: 'scale',
  },
  {
    title: 'Stock Performance Analysis',
    year: '2025',
    institution: 'Christ University',
    category: 'Investments',
    description:
      'Studied and analysed stock performance through a one-week virtual stock-trading exercise.',
    methods: ['Virtual Trading', 'Equity Analysis'],
    icon: 'chart-candlestick',
  },
  {
    title: 'International Market Entry & Forex Risk',
    year: '2025',
    institution: 'Christ University',
    category: 'International',
    description:
      'Compared Singapore and France as market-entry destinations, considering foreign-exchange risk and strategic implications.',
    methods: ['Forex Risk', 'Market Entry Strategy'],
    entities: ['Singapore', 'France'],
    icon: 'globe',
  },
  {
    title: 'International Financial Markets & BoP of Denmark',
    year: '2024',
    institution: 'Christ University',
    category: 'International',
    description:
      'Reviewed international financial market structure and Denmark’s Balance of Payments.',
    methods: ['Balance of Payments', 'Market Structure'],
    entities: ['Denmark'],
    icon: 'globe',
  },
  {
    title: 'Production & Operations Management System',
    subject: 'United Packaging Solutions',
    year: '2024',
    institution: 'Christ University',
    category: 'Management',
    description:
      'Designed an upgraded production and operations management system for a growing manufacturing plant in Bengaluru.',
    methods: ['Operations Design', 'Process Improvement'],
    icon: 'wrench',
  },
  {
    title: 'HRM Plan Development',
    subject: 'Philips India',
    year: '2024',
    institution: 'Christ University',
    category: 'Management',
    description:
      'Developed modified HRM plans based on interviews with HR personnel and employees.',
    methods: ['Primary Interviews', 'HR Planning'],
    icon: 'users',
  },
];

export const experience: Role[] = [
  {
    organisation: 'Saint-Gobain India',
    role: 'Intern',
    location: 'Perundurai',
    period: 'Apr – Jun 2025',
    kind: 'Internship',
    points: [
      'Gained cross-functional exposure to quality-control practices, employee-related processes and commercial operations in a manufacturing environment.',
      'Worked across SEZ Online procedures, Domestic Tariff Area (DTA) procurement, export documentation and clearance.',
      'Supported invoice preparation and verification, transportation bill processing, payment-related activities and transport coordination.',
    ],
  },
  {
    organisation: 'Thuzhir Foundation',
    role: 'Intern',
    period: 'Apr – Jun 2023',
    kind: 'Internship',
    points: [
      'Supported account management, fund tracking and investor outreach; helped organise welfare events and awareness campaigns.',
      'Contributed to developing operational and functional workflows for the foundation.',
    ],
  },
];

export const leadership: Role[] = [
  {
    organisation: '1% Investment Club',
    role: 'Founder',
    kind: 'Leadership',
    points: [
      'Founded and managed the club; coordinated members and facilitated financial awareness, stock-market discussions and peer learning.',
    ],
  },
  {
    organisation: 'Alumni Committee',
    role: 'Head — Finance Department',
    kind: 'Leadership',
    points: [
      'Managed budgets, fund allocation, expense tracking and financial records; coordinated sponsorship budgets, guest-speaker outreach and hospitality.',
    ],
  },
  {
    organisation: 'Sports Organising Committee',
    role: 'Head',
    kind: 'Leadership',
    points: [
      'Led sports-event planning, budgets, registrations, volunteers, scheduling, logistics and execution; introduced a flagship event recognised among the university’s leading events.',
    ],
  },
];

export const publication: Publication = {
  title: 'Evolution of Financing Strategy — Financial Analysis on Bajaj Auto Limited',
  journal: 'International Journal of Accounting, Business and Finance',
  journalShort: 'IJABF',
  year: '2026',
  summary: 'Published research paper, also presented at a conference.',
  doi: '', // TODO: add DOI when confirmed
  conference: '', // TODO: add conference name when confirmed
};

export const education: Education[] = [
  {
    institution: 'Lovely Professional University',
    location: 'Phagwara, Punjab',
    degree: 'Master of Business Administration (MBA) — Finance',
    period: '2026 – 2028',
    current: true,
  },
  {
    institution: 'Christ University',
    location: 'Bengaluru, Karnataka',
    degree: 'Bachelor of Business Administration (BBA) — Finance',
    period: '2023 – 2026',
    detail: 'CGPA 8.89',
  },
];

export const certifications: Certification[] = [
  { title: 'Future Skills with AI', issuer: 'EY', year: '2026' },
  { title: 'Financing Fundamentals: Income Tax', issuer: 'LinkedIn Learning', year: '2026' },
  { title: 'Corporate Finance: ESG', issuer: 'LinkedIn Learning', year: '2026' },
  { title: 'Corporate Governance', issuer: 'LinkedIn Learning', year: '2026' },
  { title: 'SEBI Investor Certification', issuer: 'SEBI', year: '2025' },
  { title: 'Financial Literacy', issuer: 'NISM', year: '2025' },
  { title: 'Logistics and Supply Chain Management', issuer: 'NPTEL', year: '2024' },
  { title: 'Sports and Entertainment Management', issuer: 'Christ University', year: '2024' },
];

export const achievements: Achievement[] = [
  {
    title: 'Awarded scholarships in recognition of academic excellence and merit.',
    period: '2024 – 2028',
    icon: 'award',
  },
  {
    title: 'Competed at state level and won a district-level volleyball championship.',
    period: '2026',
    icon: 'trophy',
  },
];

/** Names that appear in the CV's projects — used for the hero marquee. */
export const coverage: string[] = [
  'Bajaj Auto',
  'Axis Bank',
  'Citibank India',
  'TCS',
  'Maruti Suzuki',
  'Asian Paints',
  'Reliance Industries',
  'Larsen & Toubro',
  'Tata Motors',
  'Tata Steel',
  'Philips India',
  'Saint-Gobain',
];

export const nav = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
] as const;
