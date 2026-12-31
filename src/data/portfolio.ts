export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export interface SkillCategory {
  title: string;
  skills: string[];
}

export interface StatMetric {
  value: string;
  label: string;
}

export interface FeaturedProject {
  number: string;
  title: string;
  category: string;
  description: string;
  technologies: string[];
  features: string[];
  stats?: StatMetric[];
  architectureHighlights?: { label: string; detail: string }[];
}

export interface SecondaryProject {
  title: string;
  subtitle: string;
  description: string;
  tags: string[];
  iconName: "chart" | "bot" | "gamepad";
}

export const PERSONAL_INFO = {
  brandLogo: "Youssef.",
  monogram: "YE",
  fullName: "Youssef Essam Elden Ali",
  shortName: "Youssef Essam",
  heroHeading: "Hi, I'm Youssef Essam.",
  professionalTitle: "Data Science Student & Aspiring Data Professional",
  subtitleLine: "Data Science Student | Data Analyst | IT Support",
  heroDescription:
    "I enjoy transforming raw data into meaningful insights, building practical solutions, and exploring the intersection of data, technology, and intelligent systems.",
  university: "Helwan National University (HNU)",
  faculty: "Faculty of Computer Science and Artificial Intelligence",
  major: "Data Science",
  profileImage: "/images/profile.jpg",
  tagline: "Transforming raw data into structured, meaningful solutions.",
  email: "youssefessam1770@gmail.com",
  linkedinUrl: "https://www.linkedin.com/in/youssef-essam-elden-601163312",
  githubUrl: "https://github.com/youssefessam1770-dotcom",
};

export const NAV_ITEMS: NavItem[] = [
  { id: "home", label: "Home", href: "#home" },
  { id: "about", label: "About", href: "#about" },
  { id: "skills", label: "Skills", href: "#skills" },
  { id: "projects", label: "Projects", href: "#projects" },
  { id: "experience", label: "Experience", href: "#experience" },
  { id: "contact", label: "Contact", href: "#contact" },
];

export const ABOUT_PARAGRAPHS = [
  "I am a Data Science student at the Faculty of Computer Science and Artificial Intelligence, Helwan National University (HNU). My academic focus and hands-on projects center on turning raw, unstructured data into reliable datasets, normalized databases, and clear analytical insights.",
  "Alongside my studies in data analytics, data engineering, and artificial intelligence, I have practical experience in IT Support—troubleshooting systems, maintaining hardware and software, and supporting day-to-day network operations.",
];

export const ABOUT_INTERESTS = [
  "Working with real-world datasets",
  "Building data processing pipelines",
  "Designing relational databases",
  "Developing analytical dashboards",
  "Exploring AI and machine learning",
  "Solving technical problems",
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: "Programming",
    skills: ["Python", "SQL", "C++", "Java", "R"],
  },
  {
    title: "Data Analytics",
    skills: [
      "Power BI",
      "Tableau",
      "Pandas",
      "Data Visualization",
      "Data Analysis",
    ],
  },
  {
    title: "Data Engineering",
    skills: [
      "Data Wrangling",
      "Data Cleaning",
      "Data Integration",
      "Data Validation",
      "ETL Concepts",
    ],
  },
  {
    title: "Artificial Intelligence",
    skills: [
      "Machine Learning",
      "Deep Learning",
      "Natural Language Processing",
    ],
  },
  {
    title: "Database",
    skills: [
      "PostgreSQL",
      "Relational Database Design",
      "SQL Queries",
      "Database Normalization",
    ],
  },
  {
    title: "IT & Networking",
    skills: [
      "Windows Troubleshooting",
      "Hardware and Software Support",
      "LAN / WAN",
      "Basic Networking",
    ],
  },
];

export const FEATURED_PROJECTS: FeaturedProject[] = [
  {
    number: "01",
    title: "Arabic Place Names of Egypt",
    category: "Data Wrangling | Data Engineering | Data Analytics",
    description:
      "A comprehensive data wrangling project focused on collecting, integrating, cleaning, transforming, validating, and publishing Arabic place names across Egypt.",
    technologies: [
      "Python",
      "Pandas",
      "GeoNames",
      "Nominatim API",
      "Wikipedia",
      "Streamlit",
      "GeoJSON",
    ],
    features: [
      "Six-stage data wrangling pipeline",
      "Multi-source geographical data integration",
      "Arabic place names processing",
      "Data cleaning and standardization",
      "Data quality profiling",
      "Data validation",
      "Interactive Streamlit dashboard",
      "Geographical analysis across all Egyptian governorates",
    ],
    stats: [
      { value: "9,322", label: "Published Places" },
      { value: "50,419", label: "Alternate Names" },
      { value: "2,765", label: "Rejected Records" },
      { value: "27", label: "Egyptian Governorates" },
    ],
  },
  {
    number: "02",
    title: "Museum Provenance Management System",
    category: "Database Engineering | Information Systems | Full-Stack Development",
    description:
      "A museum provenance management system designed to manage museum artifacts, ownership histories, provenance records, and claims.",
    technologies: ["PostgreSQL", "Python", "Flask", "SQL", "DBeaver"],
    features: [
      "Relational database architecture",
      "Database normalization",
      "Artifact management",
      "Ownership history tracking",
      "Provenance records",
      "Claims management",
      "Database constraints and validation",
      "Interactive Flask GUI",
    ],
    architectureHighlights: [
      {
        label: "Core Entities",
        detail: "Artifacts, Owners, Provenance Records, Claims",
      },
      {
        label: "Integrity Layer",
        detail: "Normalized schema with foreign keys & check constraints",
      },
      {
        label: "Application Tier",
        detail: "Python & Flask interface connected to PostgreSQL",
      },
    ],
  },
];

export const SECONDARY_PROJECTS: SecondaryProject[] = [
  {
    title: "COVID-19 Global Data Visualization",
    subtitle: "Data Visualization",
    description:
      "A data visualization project analyzing global COVID-19 statistics and trends.",
    tags: ["Data Visualization", "Data Analysis"],
    iconName: "chart",
  },
  {
    title: "Doctor Chatbot",
    subtitle: "Deep Learning & NLP",
    description:
      "An AI chatbot project using Deep Learning and Natural Language Processing to process symptoms and generate relevant responses.",
    tags: ["Deep Learning", "NLP", "Python"],
    iconName: "bot",
  },
  {
    title: "Connect 4 AI",
    subtitle: "Minimax & Alpha-Beta",
    description:
      "An intelligent Connect Four game implementing Minimax, Alpha-Beta Pruning, and heuristic evaluation.",
    tags: ["Minimax", "Alpha-Beta Pruning", "AI"],
    iconName: "gamepad",
  },
];

export const EXPERIENCE_ITEMS = [
  {
    company: "Hero / Vitrac",
    role: "IT Support Intern",
    department: "IT Support",
    responsibilities: [
      "Windows installation and troubleshooting",
      "Windows updates and configuration",
      "Hardware and software troubleshooting",
      "Printer and scanner support",
      "Email support",
      "Backup and restore operations",
      "Basic networking concepts",
      "LAN / WAN fundamentals",
      "Firewall and connectivity basics",
      "Server room exposure",
    ],
  },
];

export const CONTACT_LINKS = [
  {
    label: "Email",
    value: "youssefessam1770@gmail.com",
    href: "mailto:youssefessam1770@gmail.com",
    type: "email" as const,
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/youssef-essam-elden-601163312",
    href: "https://www.linkedin.com/in/youssef-essam-elden-601163312",
    type: "linkedin" as const,
  },
  {
    label: "GitHub",
    value: "github.com/youssefessam1770-dotcom",
    href: "https://github.com/youssefessam1770-dotcom",
    type: "github" as const,
  },
];
