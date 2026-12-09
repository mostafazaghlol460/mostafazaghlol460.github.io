// Single source of truth for all portfolio content.
// Edit this file to update text, projects, links or images — no template changes needed.

export type IconName =
  | 'mail' | 'phone' | 'pin' | 'download' | 'arrow-right' | 'external' | 'play' | 'sun' | 'moon'
  | 'menu' | 'x' | 'copy' | 'check' | 'briefcase' | 'graduation' | 'award' | 'code' | 'layers'
  | 'database' | 'tool' | 'lock' | 'arrow-up' | 'message' | 'github' | 'linkedin' | 'cpu'
  | 'users' | 'zap' | 'shield' | 'globe' | 'send' | 'sparkles';

export type MockupKind = 'dashboard' | 'calendar' | 'exam' | 'shop' | 'roles' | 'blog';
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
}

export interface Experience {
  role: string;
  company: string;
  companyUrl?: string;
  type: string;
  location?: string;
  period: string;
  current?: boolean;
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
    'Angular Specialist',
    'Clean Architecture Advocate',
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
    'I build enterprise-grade, scalable and maintainable web applications with .NET Core, Angular and SQL Server — owning architecture, mentoring developers, and shipping clean, well-tested software.',
  about: [
    `I'm a Senior Software Engineer with ${YEARS_OF_EXPERIENCE}+ years of experience in .NET full-stack development. I've delivered production systems across finance, digital payments, robotic process automation and internal enterprise platforms.`,
    'I care about the things that keep software healthy long after launch: clear architecture, sensible boundaries, readable code, and close collaboration with product and business teams to move projects forward.',
  ],
};

export const STATS = [
  { value: YEARS_OF_EXPERIENCE, suffix: '+', label: 'Years of experience' },
  { value: 5, suffix: '', label: 'Companies & clients' },
  { value: 12, suffix: '+', label: 'Projects delivered' },
  { value: 25, suffix: '+', label: 'Technologies' },
];

export const SERVICES: { icon: IconName; title: string; text: string }[] = [
  {
    icon: 'layers',
    title: 'Architecture & Clean Code',
    text: 'Clean / Onion architecture, DDD, CQRS and SOLID — systems that stay easy to change.',
  },
  {
    icon: 'code',
    title: 'Full-Stack Delivery',
    text: 'From REST APIs and SQL Server schemas to polished Angular & Blazor front-ends.',
  },
  {
    icon: 'cpu',
    title: 'Process Automation',
    text: 'RPA solutions that remove repetitive work and streamline critical business processes.',
  },
  {
    icon: 'users',
    title: 'Leadership & Mentoring',
    text: 'Owning technical decisions, reviewing code and raising the bar across the team.',
  },
];

export const MARQUEE = [
  'C#', '.NET 10', 'ASP.NET Core', 'Angular', 'TypeScript', 'SQL Server', 'Entity Framework Core',
  'Blazor', 'SignalR', 'Web API', 'LINQ', 'Clean Architecture', 'CQRS', 'DDD', 'RxJS', 'NgRx',
  'Azure DevOps', 'Git', 'DevExpress', 'RPA',
];

export const SKILL_GROUPS: { icon: IconName; title: string; skills: string[] }[] = [
  {
    icon: 'layers',
    title: 'Development & Architecture',
    skills: [
      'SOLID Principles', 'Dependency Injection', 'Repository Pattern', 'Domain-Driven Design',
      'CQRS', 'Onion Architecture', 'Clean Architecture', 'Unit of Work', 'N-Tier', 'RESTful API',
    ],
  },
  {
    icon: 'code',
    title: 'Languages & Frameworks',
    skills: [
      'C#', 'TypeScript', 'JavaScript', 'C++', '.NET Core', 'ASP.NET Core MVC', 'Web API Core',
      'SignalR', 'Blazor', 'Angular', 'NgRx', 'RxJS', 'HTML5', 'CSS3', 'Bootstrap', 'jQuery',
      'LINQ', 'Entity Framework Core',
    ],
  },
  {
    icon: 'database',
    title: 'Databases & Data',
    skills: ['SQL Server', 'MySQL', 'ADO.NET', 'EF Core Code-First', 'Migrations'],
  },
  {
    icon: 'tool',
    title: 'Methodologies & Tools',
    skills: ['Agile / Scrum', 'Git', 'GitHub', 'Azure DevOps', 'Unit Testing', 'DevExpress Reporting', 'RPA'],
  },
];

export const EXPERIENCE: Experience[] = [
  {
    role: 'Software Engineer',
    company: 'Dxify',
    type: 'Full-time',
    location: 'Embassy District, Cairo',
    period: 'Aug 2023 — Present',
    current: true,
    summary:
      'Design, develop and maintain web applications with .NET Core, Blazor and Angular, and build Robotic Process Automation solutions for critical business processes.',
    points: [
      'Own end-to-end delivery — from requirements analysis through development, testing and deployment.',
      'Implement RPA solutions that automate and streamline critical business workflows.',
      'Translate business requirements into robust, scalable technical designs.',
      'Enforce best practices in code quality, security and performance.',
    ],
    tech: ['.NET Core', 'C#', 'REST APIs', 'SQL Server', 'EF Core', 'Blazor', 'Angular', 'Git'],
  },
  {
    role: 'Senior Software Engineer',
    company: 'Jandalah Business',
    type: 'Part-time',
    period: 'Apr 2025 — Apr 2026',
    summary:
      'Led full-stack development of internal enterprise platforms with .NET Core 10 and Angular, owning architecture and technical decisions.',
    points: [
      'Architected jehat.portal — a centralized employee management platform for employee data and internal operations.',
      'Built meeting.jehat — a companion module for scheduling and managing meetings.',
      'Drove code quality, system design and best practices across the team’s projects.',
    ],
    tech: ['.NET Core 10', 'Angular', 'SQL Server', 'REST API', 'EF Core', 'Clean Architecture'],
  },
  {
    role: 'Mid-Level .NET Developer',
    company: 'Smart Hub',
    type: 'Part-time',
    period: 'Mar 2024 — Jan 2025',
    summary: 'Contributed across multiple internal products, from finance features to real-time analytics.',
    points: [
      'Built a real-time analytics dashboard with ASP.NET Core and Angular.',
      'Delivered financial management features for BTL Finance with .NET Core and SQL Server.',
      'Developed BTL Platform (MVC Core) for request management, inventory tracking and reporting.',
    ],
    tech: ['.NET Core', 'Angular', 'ASP.NET Core', 'SQL Server', 'MVC Core'],
  },
  {
    role: 'Backend Developer',
    company: 'Pioneer',
    type: 'Full-time',
    location: 'Cairo, Egypt',
    period: 'Dec 2022 — Aug 2023',
    summary:
      'Delivered digital payment solutions for individuals and businesses at a leading payment solutions provider.',
    points: [
      'Translated requirements into technical designs with product managers and business analysts.',
      'Developed and maintained .NET applications with C# and ASP.NET.',
      'Wrote clean, well-documented code following team best practices.',
    ],
    tech: ['C#', 'ASP.NET', '.NET', 'SQL Server'],
  },
  {
    role: 'Full-Stack .NET Developer',
    company: 'Upwork',
    type: 'Freelance',
    location: 'Remote',
    period: 'Aug 2022 — Dec 2022',
    summary: 'Built responsive e-commerce websites end to end for freelance clients.',
    points: [
      'Responsive storefronts with product browsing and shopping-cart flows (HTML, CSS, JS, Angular).',
      'Backends with ASP.NET and SQL Server.',
    ],
    tech: ['HTML', 'CSS', 'JavaScript', 'Angular', 'ASP.NET', 'SQL Server'],
  },
];

const GH = 'https://github.com/mostafazaghlol460';

export const PROJECTS: Project[] = [
  {
    id: 'jehat-portal',
    title: 'Jehat Portal',
    tagline: 'Centralized employee management platform',
    description:
      'An enterprise platform that centralizes employee data, records and workflow management across the organization. I owned the architecture and technical decisions, building it on .NET Core 10 with Clean Architecture and an Angular front-end.',
    highlights: [
      'Clean Architecture with clear domain, application and infrastructure layers',
      'Employee records, internal operations and workflow management in one place',
      'Role-based access for internal teams',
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
      'A companion module to Jehat Portal for scheduling, organizing and managing internal meetings, integrated with the core employee management platform.',
    highlights: [
      'Scheduling and calendar views for internal meetings',
      'Integrated with the employee directory of Jehat Portal',
      'Shared architecture and conventions with the core platform',
    ],
    tech: ['.NET Core 10', 'Angular', 'SQL Server', 'REST API'],
    year: '2025 — 2026',
    category: 'enterprise',
    mockup: 'calendar',
    links: [],
    confidential: true,
    featured: true,
  },
  {
    id: 'shipping',
    title: 'Shipping Management System',
    tagline: 'End-to-end operations for a shipping company',
    description:
      'A complete platform for shipping company operations: employees, merchants and delegates, weight-based pricing settings, governorates/cities/branches configuration, order lifecycle tracking and reports. Arabic RTL interface built with Angular, NgRx and Angular Material on top of a .NET Core Web API.',
    highlights: [
      'Order lifecycle dashboard (new, pending, delivered, postponed, cancelled…)',
      'Merchant, delegate and employee management with permissions',
      'Weight-based settings and regional configuration',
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
    id: 'hr-system',
    title: 'HR System',
    tagline: 'Payroll, attendance & employee management',
    description:
      'An HR web application covering employees, attendance, vacations, salary reports, payroll additions/deductions, users and permissions — delivered with ASP.NET MVC and Entity Framework.',
    highlights: [
      'Attendance tracking and salary reports',
      'General settings for payroll additions and deductions',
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
      'An e-commerce style bookstore with a product catalog, authentication and order management, built front-to-back with ASP.NET Core 7 MVC and EF Core Code-First.',
    highlights: [
      'Product catalog with categories and details pages',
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
    id: 'mcq-exam',
    title: 'MCQ Exam Platform',
    tagline: 'Online exams for educators & students',
    description:
      'An online exam platform for educators and trainers: role-based accounts for doctors and students, exam and question-bank creation, and automated scoring and result reports.',
    highlights: [
      'Separate doctor and student experiences',
      'Question banks and exam builder',
      'Automatic scoring and result reporting',
    ],
    tech: ['Angular', 'Angular Material', '.NET Core', 'SQL Server'],
    year: '2022',
    category: 'fullstack',
    mockup: 'exam',
    links: [{ label: 'Source', url: `${GH}/Exam-Angular`, icon: 'github' }],
  },
  {
    id: 'food',
    title: 'Food E-Commerce',
    tagline: 'N-tier .NET API with a modular Angular client',
    description:
      'A food ordering platform with products, categories, orders, users and admin management. The back-end follows an N-tier design (API, BLL, DAL with repositories); the Angular client uses lazy-loaded feature modules.',
    highlights: [
      'N-tier architecture with repository pattern',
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
  {
    id: 'blog',
    title: 'Blog / News Website',
    tagline: 'Content publishing with categories & profiles',
    description:
      'A content platform for publishing and categorizing news articles, with a user profile management system.',
    highlights: ['Article publishing and categories', 'User profiles and management'],
    tech: ['.NET Framework', 'C#', 'SQL Server'],
    year: '2021',
    category: 'fullstack',
    mockup: 'blog',
    links: [{ label: 'Source', url: `${GH}/Blog-WebSite`, icon: 'github' }],
  },
];

export const EDUCATION = [
  {
    title: 'ITI Diploma — .NET Full-Stack Development',
    org: 'Information Technology Institute (ITI / MCIT)',
    place: 'Monufia, Egypt',
    period: 'Mar 2023 — Jul 2023',
    note: 'Intensive 4-month professional program',
  },
  {
    title: 'ITI Internship — .NET Full-Stack Development',
    org: 'Information Technology Institute (ITI / MCIT)',
    place: 'Monufia, Egypt',
    period: 'Jul 2021 — Sep 2021',
    note: '2-month internship program',
  },
  {
    title: "Bachelor's — Computer & Information Sciences",
    org: 'Menoufia University',
    place: 'Menoufia, Egypt',
    period: '2018 — 2020',
    note: 'Grade: Very Good',
  },
];

export const CERTIFICATIONS = [
  { title: 'SQL Fundamentals', org: 'Udemy', date: 'Mar 2023' },
  { title: 'JavaScript', org: 'Udemy', date: 'Mar 2023' },
  { title: 'HTML & CSS', org: 'Udemy', date: 'Mar 2023' },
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
