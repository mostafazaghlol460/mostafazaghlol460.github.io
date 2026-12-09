// Single source of truth for all portfolio content.
// Edit this file to update text, projects, links or images — no template changes needed.

export type IconName =
  | 'mail' | 'phone' | 'pin' | 'download' | 'arrow-right' | 'external' | 'play' | 'sun' | 'moon'
  | 'menu' | 'x' | 'copy' | 'check' | 'briefcase' | 'graduation' | 'award' | 'code' | 'layers'
  | 'database' | 'tool' | 'lock' | 'arrow-up' | 'message' | 'github' | 'linkedin' | 'cpu'
  | 'users' | 'zap' | 'shield' | 'globe' | 'send' | 'sparkles';

export type MockupKind =
  | 'dashboard' | 'calendar' | 'exam' | 'shop' | 'roles' | 'docs' | 'flow' | 'people';
export type ProjectCategory = 'enterprise' | 'fullstack' | 'frontend';

export interface Project {
  id: string;
  title: string;
  tagline: string;
  description: string;
  highlights: string[];
  tech: string[];
  year: string;
  category: ProjectCategory;
  image?: string;
  mockup?: MockupKind;
  /** YouTube video id of a recorded demo */
  video?: string;
  links: { label: string; url: string; icon: IconName }[];
  confidential?: boolean;
  featured?: boolean;
  /** Spans two columns in the grid (when showing all projects) */
  wide?: boolean;
  /** Headline result shown as a badge on the card, e.g. "3 days → 30 min" */
  metric?: string;
}

export interface Experience {
  role: string;
  company: string;
  companyUrl?: string;
  type: string;
  location?: string;
  period: string;
  current?: boolean;
  /** Earlier title at the same company, e.g. "Software Engineer · Aug 2023 — 2025" */
  promotedFrom?: string;
  summary: string;
  points: string[];
  tech: string[];
}

const CAREER_START = new Date(2022, 7, 1); // Aug 2022
export const YEARS_OF_EXPERIENCE = Math.floor(
  (Date.now() - CAREER_START.getTime()) / (365.25 * 24 * 3600 * 1000),
);

export const PROFILE = {
  name: 'Mostafa Zaghlol',
  firstName: 'Mostafa',
  title: 'Senior Software Engineer',
  roles: [
    'Senior Software Engineer',
    '.NET Full-Stack Developer',
    'Microservices & Clean Architecture',
    'Angular Specialist',
  ],
  location: 'Cairo, Egypt',
  email: 'Mostafazaghlol768@gmail.com',
  phone: '+201006286415',
  phoneDisplay: '+20 100 628 6415',
  linkedin: 'https://www.linkedin.com/in/mostafa-zaghlol/',
  github: 'https://github.com/mostafazaghlol460',
  cv: 'assets/Mostafa_Zaghlol_CV.pdf',
  photo: 'assets/profile.jpg',
  intro:
    'I build secure business systems with .NET, Angular and SQL Server — document management for banks, HR platforms handling 1M+ employee records, and automation that turns days of work into minutes.',
  about: [
    `I'm a Senior Software Engineer at Dxify with ${YEARS_OF_EXPERIENCE}+ years of .NET full-stack experience. I design and build secure business systems using Clean Architecture, microservices, RabbitMQ and Docker.`,
    'I built DocLock, a document management system used by banks and companies, and an HR system that handles over a million employee records. My RPA work cut a bank’s account opening from 3 days to 30 minutes.',
    'I own the architecture decisions on the systems I work on and mentor developers on the team.',
  ],
};

export const STATS = [
  { value: YEARS_OF_EXPERIENCE, suffix: '+', label: 'Years of experience' },
  { value: 1, suffix: 'M+', label: 'Employee records handled' },
  { value: 2, suffix: '', label: 'Banks automated with RPA' },
  { value: 5, suffix: '', label: 'Companies & clients' },
];

/** Headline results shown in the About section. */
export const IMPACT: { icon: IconName; before: string; after: string; label: string }[] = [
  { icon: 'zap', before: '3 days', after: '30 min', label: 'Bank account opening, automated with RPA' },
  { icon: 'cpu', before: '5 days', after: '5 hours', label: 'Manual Excel finance process, automated' },
  { icon: 'users', before: '', after: '1,000,000+', label: 'Employee records in the HR system I built' },
];

export const SERVICES: { icon: IconName; title: string; text: string }[] = [
  {
    icon: 'layers',
    title: 'Architecture',
    text: 'Clean Architecture, microservices over RabbitMQ, DDD and CQRS — systems that stay easy to change.',
  },
  {
    icon: 'shield',
    title: 'Security & Compliance',
    text: 'Granular RBAC, JWT in HttpOnly cookies, e-signatures, legal holds and tamper-evident audit trails.',
  },
  {
    icon: 'cpu',
    title: 'Process Automation',
    text: 'RPA for banks: credit checks, data validation and finance workflows cut from days to minutes.',
  },
  {
    icon: 'users',
    title: 'Leadership',
    text: 'Owning technical decisions, setting coding standards and mentoring developers on the team.',
  },
];

export const MARQUEE = [
  'C#', '.NET 10', 'ASP.NET Core', 'Angular 19', 'TypeScript', 'Microservices', 'RabbitMQ',
  'Docker', 'SQL Server', 'Entity Framework Core', 'SignalR', 'Clean Architecture', 'CQRS', 'DDD',
  'JWT', 'Blazor', 'RPA', 'Azure DevOps', 'Git',
];

export const SKILL_GROUPS: { icon: IconName; title: string; skills: string[] }[] = [
  {
    icon: 'code',
    title: 'Backend',
    skills: [
      'C#', '.NET Core / .NET 10', 'ASP.NET Core Web API', 'ASP.NET Core MVC', 'Entity Framework Core',
      'LINQ', 'SignalR', 'Blazor',
    ],
  },
  {
    icon: 'sparkles',
    title: 'Frontend',
    skills: ['Angular', 'TypeScript', 'JavaScript', 'RxJS', 'NgRx', 'HTML5', 'CSS3', 'Bootstrap'],
  },
  {
    icon: 'layers',
    title: 'Architecture',
    skills: [
      'Microservices', 'Clean Architecture', 'Onion Architecture', 'DDD', 'CQRS', 'SOLID',
      'Repository & Unit of Work', 'Dependency Injection', 'RESTful APIs',
    ],
  },
  {
    icon: 'zap',
    title: 'DevOps & Messaging',
    skills: ['Docker', 'RabbitMQ', 'SignalR', 'Azure DevOps', 'Git', 'GitHub'],
  },
  {
    icon: 'database',
    title: 'Databases',
    skills: ['SQL Server', 'MySQL', 'EF Core Code-First', 'Migrations'],
  },
  {
    icon: 'shield',
    title: 'Security & Other',
    skills: ['JWT Authentication', 'Role-Based Access', 'RPA', 'Unit Testing', 'DevExpress Reporting', 'Agile'],
  },
];

export const EXPERIENCE: Experience[] = [
  {
    role: 'Senior Software Engineer',
    company: 'Dxify',
    type: 'Full-time',
    location: 'Embassy District, Cairo',
    period: '2025 — Present',
    current: true,
    promotedFrom: 'Software Engineer · Aug 2023 — 2025',
    summary:
      'Building secure document management, HR and automation systems for banks and companies.',
    points: [
      'Built DocLock, a document management system for banks and companies, with .NET 10, Angular 19 and Clean Architecture — microservices communicating over RabbitMQ, deployed with Docker.',
      'Implemented its security and compliance core: role-based access at system, workspace and document level, JWT in HttpOnly cookies, sequential & parallel e-signatures, retention rules, legal holds and an append-only audit vault sealed with SHA-256 hashes.',
      'Added real-time notifications with SignalR, version history, password-protected share links, reporting, and full English/Arabic (RTL) support.',
      'Built an HR management system for attendance, payroll, leave and onboarding — now handling 1,000,000+ employee records.',
      'Delivered RPA for two banks: account opening (iScore credit checks and data validation) cut from 3 days to 30 minutes, and a 5-day manual Excel finance process now done in 5 hours.',
    ],
    tech: [
      '.NET 10', 'C#', 'Angular 19', 'Microservices', 'RabbitMQ', 'Docker', 'SignalR',
      'Clean Architecture', 'SQL Server', 'EF Core', 'Blazor', 'RPA',
    ],
  },
  {
    role: 'Senior Software Engineer',
    company: 'Jandalah Business',
    type: 'Part-time',
    period: 'Apr 2025 — Apr 2026',
    summary: 'Led full-stack development of the company’s internal enterprise platforms.',
    points: [
      'Led full-stack development of jehat.portal, the company’s central platform for employee data and internal operations.',
      'Built meeting.jehat, a module for scheduling and managing internal meetings, integrated with the portal.',
      'Owned the architecture and technical decisions for both systems and set the coding standards the team followed.',
    ],
    tech: ['.NET Core 10', 'Angular', 'SQL Server', 'EF Core', 'RESTful API', 'Clean Architecture'],
  },
  {
    role: 'Mid-Level .NET Developer',
    company: 'Smart Hub',
    type: 'Part-time',
    period: 'Mar 2024 — Jan 2025',
    summary: 'Contributed across multiple internal products, from finance features to real-time analytics.',
    points: [
      'Built a real-time analytics dashboard with ASP.NET Core and Angular.',
      'Delivered financial management features for BTL Finance using .NET Core and SQL Server.',
      'Developed BTL Platform (MVC Core) for request management, inventory tracking and reporting.',
    ],
    tech: ['.NET Core', 'ASP.NET Core', 'MVC Core', 'Angular', 'SQL Server'],
  },
  {
    role: 'Backend Developer',
    company: 'Pioneer',
    type: 'Full-time',
    location: 'Cairo, Egypt',
    period: 'Dec 2022 — Aug 2023',
    summary: 'Digital payment features for individual and business customers.',
    points: [
      'Developed and maintained digital payment features for individual and business customers.',
      'Worked with product managers and business analysts to turn requirements into technical designs.',
    ],
    tech: ['C#', 'ASP.NET', '.NET', 'SQL Server'],
  },
  {
    role: 'Full-Stack .NET Developer',
    company: 'Upwork',
    type: 'Freelance',
    location: 'Remote',
    period: 'Aug 2022 — Dec 2022',
    summary: 'Built e-commerce websites end to end for freelance clients.',
    points: [
      'Angular front ends with product browsing and shopping cart; ASP.NET and SQL Server back ends.',
    ],
    tech: ['Angular', 'ASP.NET', 'SQL Server', 'JavaScript', 'HTML', 'CSS'],
  },
];

const GH = 'https://github.com/mostafazaghlol460';

export const PROJECTS: Project[] = [
  {
    id: 'doclock',
    title: 'DocLock',
    tagline: 'Secure document management for banks & companies',
    description:
      'A document management system for banks and companies that need to keep documents secure and compliant. Built with .NET 10, Angular 19 and Clean Architecture as microservices that communicate over RabbitMQ and are deployed with Docker.',
    highlights: [
      'Role-based access at system, workspace and document level',
      'JWT authentication in HttpOnly cookies',
      'E-signatures with sequential and parallel signing',
      'Retention rules, legal holds and an append-only audit vault sealed with SHA-256',
      'Real-time notifications with SignalR, version history, protected share links',
      'Full English / Arabic (RTL) support and reporting',
    ],
    tech: ['.NET 10', 'Angular 19', 'Microservices', 'RabbitMQ', 'Docker', 'SignalR', 'SQL Server', 'Clean Architecture'],
    year: '2025 — Present',
    category: 'enterprise',
    mockup: 'docs',
    links: [],
    confidential: true,
    featured: true,
    wide: true,
    metric: 'Used by banks',
  },
  {
    id: 'bank-rpa',
    title: 'Banking RPA',
    tagline: 'Automated account opening & finance workflows',
    description:
      'Robotic Process Automation delivered for two banks. Account opening — including iScore credit checks and data validation — was automated end to end, and a finance process that took a team 5 days of manual Excel work now runs in 5 hours.',
    highlights: [
      'Account opening cut from 3 days to 30 minutes',
      'Automated iScore credit checks and data validation',
      'Finance process reduced from 5 days to 5 hours',
      'Delivered for two banks',
    ],
    tech: ['RPA', '.NET', 'C#', 'SQL Server'],
    year: '2023 — Present',
    category: 'enterprise',
    mockup: 'flow',
    links: [],
    confidential: true,
    featured: true,
    metric: '3 days → 30 min',
  },
  {
    id: 'jehat-portal',
    title: 'Jehat Portal',
    tagline: 'Central platform for employee data & operations',
    description:
      'The company’s central platform for employee data and internal operations. I led its full-stack development, owned the architecture and technical decisions, and set the coding standards the team followed.',
    highlights: [
      'Clean Architecture with clear domain, application and infrastructure layers',
      'Employee records, internal operations and workflows in one place',
      'Coding standards and conventions adopted by the team',
    ],
    tech: ['.NET Core 10', 'Angular', 'SQL Server', 'EF Core', 'Clean Architecture'],
    year: '2025 — 2026',
    category: 'enterprise',
    mockup: 'dashboard',
    links: [],
    confidential: true,
    featured: true,
    wide: true,
  },
  {
    id: 'meeting-jehat',
    title: 'Meeting Jehat',
    tagline: 'Meeting scheduling & management module',
    description:
      'A module for scheduling and managing internal meetings, integrated with Jehat Portal and its employee directory.',
    highlights: [
      'Scheduling and calendar views for internal meetings',
      'Integrated with the Jehat Portal employee directory',
      'Shares the architecture and conventions of the core platform',
    ],
    tech: ['.NET Core 10', 'Angular', 'SQL Server', 'REST API'],
    year: '2025 — 2026',
    category: 'enterprise',
    mockup: 'calendar',
    links: [],
    confidential: true,
  },
  {
    id: 'hr-enterprise',
    title: 'HR Management System',
    tagline: 'Attendance, payroll, leave & onboarding at scale',
    description:
      'An HR management system covering attendance, payroll, leave and onboarding, built to scale — it now handles more than a million employee records.',
    highlights: [
      '1,000,000+ employee records',
      'Attendance, payroll, leave and onboarding modules',
      'Built on .NET and SQL Server with an Angular front end',
    ],
    tech: ['.NET', 'Angular', 'SQL Server', 'EF Core'],
    year: '2024 — Present',
    category: 'enterprise',
    mockup: 'people',
    links: [],
    confidential: true,
    metric: '1M+ records',
  },
  {
    id: 'shipping',
    title: 'Shipping Management System',
    tagline: 'End-to-end operations for a shipping company',
    description:
      'A platform for shipping company operations: user and merchant management, weight-based pricing settings, regional configuration, order lifecycle tracking and reports. Arabic RTL interface built with Angular, NgRx and Angular Material on a .NET Core Web API.',
    highlights: [
      'Order lifecycle dashboard (new, pending, delivered, postponed, cancelled…)',
      'Merchant, delegate and employee management with permissions',
      'Weight-based pricing settings and regional configuration',
      'State management with NgRx, notifications with Toastr',
    ],
    tech: ['.NET Core API', 'EF Core Code-First', 'LINQ', 'C#', 'Angular', 'NgRx', 'Angular Material'],
    year: '2023',
    category: 'fullstack',
    image: 'assets/projects/shipping.jpg',
    video: 'PZsFDkbuaIM',
    links: [
      { label: 'Front-end', url: `${GH}/front-shipping`, icon: 'github' },
      { label: 'Back-end', url: `${GH}/back-shipping`, icon: 'github' },
    ],
    featured: true,
    wide: true,
  },
  {
    id: 'mcq-exam',
    title: 'MCQ Exam Platform',
    tagline: 'Online exams for trainers & students',
    description:
      'An online exam platform for trainers: role-based accounts, question banks, exam creation, and automatic scoring and reports.',
    highlights: [
      'Role-based accounts for trainers and students',
      'Question banks and exam builder',
      'Automatic scoring and result reports',
    ],
    tech: ['Angular', 'Angular Material', '.NET Core', 'SQL Server'],
    year: '2022',
    category: 'fullstack',
    mockup: 'exam',
    links: [{ label: 'Source', url: `${GH}/Exam-Angular`, icon: 'github' }],
  },
  {
    id: 'hr-system',
    title: 'HR System (MVC)',
    tagline: 'Payroll, attendance & employee management',
    description:
      'An HR web application covering employees, attendance, vacations, salary reports, payroll additions/deductions, users and permissions — built with ASP.NET MVC and Entity Framework.',
    highlights: [
      'Attendance tracking and salary reports',
      'Settings for payroll additions and deductions',
      'User accounts with granular permissions',
    ],
    tech: ['ASP.NET MVC', 'Entity Framework', 'LINQ', 'SQL Server', 'jQuery', 'Bootstrap'],
    year: '2022',
    category: 'fullstack',
    image: 'assets/projects/hr.jpg',
    video: '-YuA7febZfI',
    links: [{ label: 'Source', url: `${GH}/HR-System`, icon: 'github' }],
  },
  {
    id: 'bookstore',
    title: 'Memorial Book Store',
    tagline: 'E-commerce bookstore on ASP.NET Core MVC',
    description:
      'An e-commerce bookstore with a product catalog, authentication and order management, built front-to-back with ASP.NET Core 7 MVC and EF Core Code-First.',
    highlights: [
      'Product catalog with categories and detail pages',
      'Registration, login and order management',
      'Code-First EF Core data model with LINQ queries',
    ],
    tech: ['ASP.NET Core 7 MVC', 'EF Core Code-First', 'LINQ', 'C#', 'SQL Server'],
    year: '2023',
    category: 'fullstack',
    image: 'assets/projects/bookstore.jpg',
    video: '2QB8zzzzmrg',
    links: [{ label: 'Source', url: `${GH}/BookStore`, icon: 'github' }],
  },
  {
    id: 'food',
    title: 'Food E-Commerce',
    tagline: 'N-tier .NET API with a modular Angular client',
    description:
      'A food ordering platform with products, categories, orders, users and admin management. The back end follows an N-tier design (API, BLL, DAL with repositories); the Angular client uses lazy-loaded feature modules.',
    highlights: [
      'N-tier architecture with the repository pattern',
      'Lazy-loaded Angular modules for products, categories and orders',
      'Admin area for catalog and order management',
    ],
    tech: ['C#', 'ASP.NET Core API', 'EF Core', 'Angular', 'Bootstrap'],
    year: '2023',
    category: 'fullstack',
    mockup: 'shop',
    links: [
      { label: 'API', url: `${GH}/E-Commerce-Food`, icon: 'github' },
      { label: 'Client', url: `${GH}/FoodAngular`, icon: 'github' },
    ],
  },
  {
    id: 'shirtstorm',
    title: 'ShirtStorm Store',
    tagline: 'Responsive storefront in vanilla JavaScript',
    description:
      'A multi-page fashion storefront — home slider, product listings, single product pages, cart and contact — built from scratch with HTML, CSS and vanilla JavaScript.',
    highlights: [
      'Hero carousel and featured product sections',
      'Single product pages and a working cart',
      'Fully responsive layout without frameworks',
    ],
    tech: ['HTML5', 'CSS3', 'JavaScript'],
    year: '2023',
    category: 'frontend',
    image: 'assets/projects/shirtstorm.jpg',
    links: [{ label: 'Source', url: `${GH}/project_js`, icon: 'github' }],
  },
  {
    id: 'graduation',
    title: 'Graduation Project Platform',
    tagline: 'Multi-role university project tracking',
    description:
      'A platform for managing and tracking university graduation projects, with dedicated experiences for doctors, students, companies and admins.',
    highlights: [
      'Four roles: doctor, student, company and admin',
      'Project proposals, assignment and progress tracking',
      'Admin control panel',
    ],
    tech: ['ASP.NET MVC', 'C#', 'SQL Server', 'JavaScript'],
    year: '2022',
    category: 'fullstack',
    mockup: 'roles',
    links: [{ label: 'Source', url: `${GH}/Graduation-Prpject-Platform`, icon: 'github' }],
  },
];

export const EDUCATION = [
  {
    title: 'ITI Diploma — .NET Full-Stack Development',
    org: 'Information Technology Institute (ITI)',
    place: 'Monufia, Egypt',
    period: 'Mar 2023 — Jul 2023',
    note: 'Intensive professional program',
  },
  {
    title: 'ITI Internship — .NET Full-Stack Development',
    org: 'Information Technology Institute (ITI)',
    place: 'Monufia, Egypt',
    period: 'Jul 2021 — Sep 2021',
    note: 'Internship program',
  },
  {
    title: "Bachelor's — Computer & Information Sciences",
    org: 'Menoufia University',
    place: 'Menoufia, Egypt',
    period: '2018 — 2022',
    note: 'Grade: Very Good',
  },
];

export const COURSES = [
  { title: 'Microsoft Azure Cloud Fundamentals', org: 'Cloud' },
  { title: 'AWS Cloud Fundamentals', org: 'Cloud' },
  { title: 'DevOps Fundamentals', org: 'DevOps' },
];

export const LANGUAGES = [
  { name: 'Arabic', level: 'Native', value: 100 },
  { name: 'English', level: 'Good', value: 72 },
];

export const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];
