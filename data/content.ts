export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export interface FlagshipProject {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  badge: string;
  accentColor: string;
  problem: string;
  solution: string;
  keyFeatures: string[];
  stack: string[];
  architectureNotes?: string;
  githubUrl?: string;
  liveUrl?: string;
  image: string;
  imageAlt: string;
  frameType: "terminal" | "browser";
}

export interface ArchiveProject {
  id: string;
  name: string;
  description: string;
  stack: string[];
  year: string;
  githubUrl: string;
  liveUrl?: string;
  previewImage: string;
  previewAlt: string;
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface JourneyMilestone {
  index: string;
  period: string;
  tag: string;
  title: string;
  context: string;
  highlight?: string;
  isCurrent?: boolean;
}

export interface FallbackRepo {
  name: string;
  description: string;
  language: string;
  stargazers_count: number;
  html_url: string;
  updated_at: string;
}

export const SITE_CONFIG = {
  name: "Shaik Nazeer",
  shortName: "SN",
  role: "Full Stack Developer",
  stackHeadline: "Next.js, React, MongoDB",
  email: "shaiknazeer10th@gmail.com",
  githubUsername: "shaiknazeer-codes",
  githubUrl: "https://github.com/shaiknazeer-codes",
  linkedinUrl: "https://www.linkedin.com/in/shaik-nazeer-codes", // TODO: verify exact LinkedIn handle
  resumeUrl: "/resume.pdf", // TODO: place resume.pdf in /public/resume.pdf
  location: "India",
  timezone: "Asia/Kolkata",
  title: "Shaik Nazeer — Full Stack Developer",
  description:
    "Full Stack MERN & Next.js developer building fast, intentional web applications and AI-integrated products.",
  url: "https://shaiknazeer.vercel.app", // TODO: update to final Vercel domain
};

export const NAV_ITEMS: NavItem[] = [
  { id: "about", label: "About", href: "#about" },
  { id: "journey", label: "Journey", href: "#journey" },
  { id: "work", label: "Work", href: "#work" },
  { id: "projects", label: "Archive", href: "#projects" },
  { id: "skills", label: "Skills", href: "#skills" },
  { id: "contact", label: "Contact", href: "#contact" },
];

export const HERO_CONTENT = {
  eyebrow: "Available for Internships & Software Developer Roles",
  name: "Shaik Nazeer",
  title: "Full Stack Developer",
  subtitle: "Next.js · React · MongoDB",
  valueStatement:
    "I engineer clean, production-minded web applications—from AI support workflows to real-world e-commerce.",
  primaryCta: {
    label: "View Projects",
    href: "#work",
  },
  secondaryCta: {
    label: "Resume",
    href: "/resume.pdf",
  },
  scrollCue: "Scroll to explore",
};

export const ABOUT_CONTENT = {
  sectionLabel: "01 / Perspective",
  lines: [
    "I build full-stack web applications with a focus on clarity, speed, and real-world utility.",
    "My core stack centers on Next.js, React, Node.js, and MongoDB—pairing solid backend architecture with restrained, purposeful interfaces.",
    "Whether shipping an AI-assisted support workflow or an online storefront for a family business, I care about how systems hold up in production.",
    "Currently seeking software developer and engineering internship roles where I can ship meaningful work from day one.",
  ],
};

export const JOURNEY_CONTENT = {
  sectionLabel: "Journey / 2026",
  heading: "From a first-place poster to shipping in production.",
  milestones: [
    {
      index: "01",
      period: "18 Feb 2026",
      tag: "1st Place · IBM ICE Day",
      title: "IBM Poster Competition Winner",
      context:
        "Awarded First Place at IBM ICE Day hosted at Medicaps University, Indore—kicking off a focused year of engineering and building.",
      highlight: "UID: IBM-MU_ICE DAY_02/2026_0012",
    },
    {
      index: "02",
      period: "Jun 2026",
      tag: "First Project · Python",
      title: "Library Management System",
      context:
        "Wrote my first end-to-end codebase in Python—handling book inventory, lending workflows, and member records before transitioning into full-stack web.",
      highlight: "shaiknazeer-codes/Library-Management",
    },
    {
      index: "03",
      period: "Aug 2026",
      tag: "Real Brand · E-Commerce",
      title: "The Sev House for Bharti Catering",
      context:
        "Built and shipped a full-stack Next.js e-commerce storefront for Bharti Catering in Ratlam—complete with product catalog, cart, authentication, and order history.",
      highlight: "the-sev-house.vercel.app",
    },
    {
      index: "04",
      period: "28 Oct 2026",
      tag: "Hackathon · SlowBros Labs",
      title: "AI SupportPilot at Code E Fiesta",
      context:
        "Engineered AI SupportPilot during Code E Fiesta 2026, an open-world hackathon by Medicaps University × SlowBros Labs—bringing LLM-assisted triage to customer support.",
      highlight: "ID: CEF26-7HWKV-1",
    },
    {
      index: "05",
      period: "Nov 2026 — Present",
      tag: "Current Role · Internship",
      title: "Software Engineering Intern at Okiza",
      context:
        "Currently interning at Okiza—building across the Python backend, React/JavaScript frontend, and landing experiences in a fast-moving product team.",
      highlight: "Active Internship",
      isCurrent: true,
    },
  ] as JourneyMilestone[],
};

export const FLAGSHIP_PROJECTS: FlagshipProject[] = [
  {
    id: "supportpilot-ai",
    index: "01",
    title: "AI SupportPilot",
    subtitle: "AI-Assisted Customer Support Workflow",
    badge: "Flagship / AI & Full Stack",
    accentColor: "#C4713B",
    // TODO: verify exact README details once repo is public or locally inspected
    problem:
      "Growing teams spend hours triaging repetitive customer inquiries before reaching complex issues that actually need human judgment.",
    solution:
      "An AI-powered support assistant designed to handle incoming queries with contextual responses, structured conversation history, and clean escalation paths.",
    keyFeatures: [
      "Real-time conversational support interface with LLM-backed responses",
      "Conversation history and session context tracking",
      "Structured dashboard for reviewing and managing support interactions",
      "Authentication and protected workspace routes",
    ],
    stack: ["React", "Node.js", "Express", "MongoDB", "Tailwind CSS", "LLM API"], // TODO: verify exact AI provider & frontend framework from repo
    githubUrl: "",
    liveUrl: "https://supportpilot-ai-769h.vercel.app/",
    image: "/images/supportpilot-mockup.svg",
    imageAlt: "AI SupportPilot interface mockup showing conversational triage and dashboard layout",
    frameType: "terminal",
  },
  {
    id: "the-sev-house",
    index: "02",
    title: "The Sev House",
    subtitle: "E-Commerce Storefront for Bharti Catering, Ratlam",
    badge: "Flagship / Built for a Real Brand",
    accentColor: "#D49B4B",
    problem:
      "Bharti Catering needed a dedicated digital storefront to bring their authentic Ratlam sev directly to customers beyond local word-of-mouth.",
    solution:
      "A full-stack e-commerce web application featuring a curated product catalog, persistent shopping cart, customer authentication, order history, and brand storytelling pages.",
    keyFeatures: [
      "Product catalog showcasing signature Ratlam sev varieties",
      "Persistent shopping cart with quantity and price management",
      "Customer login, registration, and personal order history",
      "Dedicated About and Contact pages tailored to Bharti Catering",
    ],
    stack: ["Next.js", "React", "Tailwind CSS", "Vercel"],
    // [FILL IN: database, auth method, payments, admin panel, repo link]
    architectureNotes:
      "Storefront architecture details (database, auth provider, payment gateway, and admin workflow) configurable in /data/content.ts.",
    githubUrl: "", // TODO: add repo URL if public
    liveUrl: "https://the-sev-house.vercel.app/",
    image: "/images/sevhouse-mockup.svg",
    imageAlt: "The Sev House e-commerce storefront mockup featuring Bharti Catering Ratlam sev catalog",
    frameType: "browser",
  },
];

export const ARCHIVE_PROJECTS: ArchiveProject[] = [
  {
    id: "snaplink",
    name: "SnapLink URL Shortener",
    description: "Fast link shortening service with custom slugs and MongoDB persistence.",
    stack: ["Next.js", "MongoDB", "Tailwind CSS"],
    year: "2026",
    githubUrl: "https://github.com/shaiknazeer-codes/url_shortner",
    previewImage: "/images/preview-snaplink.svg",
    previewAlt: "SnapLink URL shortener preview",
  },
  {
    id: "password-manager",
    name: "Password Manager",
    description: "Full-stack credential vault built with Express APIs and MongoDB storage.",
    stack: ["JavaScript", "Express", "MongoDB"],
    year: "2026",
    githubUrl: "https://github.com/shaiknazeer-codes/Password_Manager",
    previewImage: "/images/preview-passop.svg",
    previewAlt: "Password Manager application preview",
  },
  {
    id: "campus-crave",
    name: "Campus Crave",
    description: "Campus food discovery and ordering experience built with JavaScript.",
    stack: ["JavaScript", "Frontend", "UI"],
    year: "2026",
    githubUrl: "https://github.com/shaiknazeer-codes/campus_crave",
    previewImage: "/images/preview-todo.svg",
    previewAlt: "Campus Crave application preview",
  },
  {
    id: "spotify-clone",
    name: "Spotify Clone",
    description: "Responsive music player UI with playlist browsing and audio playback controls.",
    stack: ["HTML", "CSS", "JavaScript"],
    year: "2026",
    githubUrl: "https://github.com/shaiknazeer-codes/spotify-clone",
    previewImage: "/images/preview-spotify.svg",
    previewAlt: "Spotify Clone player interface preview",
  },
  {
    id: "library-management",
    name: "Library Management",
    description: "Python inventory system handling book lending, returns, and member records.",
    stack: ["Python"],
    year: "2026",
    githubUrl: "https://github.com/shaiknazeer-codes/Library-Management",
    previewImage: "/images/preview-library.svg",
    previewAlt: "Library Management system preview",
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: "Frontend",
    items: ["Next.js", "React", "JavaScript", "HTML", "CSS", "Tailwind CSS"],
  },
  {
    category: "Backend",
    items: ["Node.js", "Express", "Python", "REST APIs"],
  },
  {
    category: "Database",
    items: ["MongoDB", "Mongoose", "SQL"],
  },
  {
    category: "Tools & Workflow",
    items: ["Git", "GitHub", "Vercel", "VS Code"],
  },
];

export const GITHUB_FALLBACK_REPOS: FallbackRepo[] = [
  {
    name: "supportpilot_AI",
    description: "AI-powered customer support assistant with contextual chat and escalation workflows.",
    language: "JavaScript",
    stargazers_count: 0,
    html_url: "https://github.com/shaiknazeer-codes/supportpilot_AI",
    updated_at: "2025-10-01T00:00:00Z",
  },
  {
    name: "SnapLink",
    description: "Minimal URL shortener built with Next.js, MongoDB, and Tailwind CSS.",
    language: "TypeScript",
    stargazers_count: 0,
    html_url: "https://github.com/shaiknazeer-codes",
    updated_at: "2025-08-15T00:00:00Z",
  },
  {
    name: "Password-Manager",
    description: "Secure credential manager backed by Express and MongoDB.",
    language: "JavaScript",
    stargazers_count: 0,
    html_url: "https://github.com/shaiknazeer-codes",
    updated_at: "2025-06-10T00:00:00Z",
  },
  {
    name: "Library-Management",
    description: "Python-based library inventory and lending management system.",
    language: "Python",
    stargazers_count: 0,
    html_url: "https://github.com/shaiknazeer-codes",
    updated_at: "2024-11-20T00:00:00Z",
  },
];

export const CONTACT_CONTENT = {
  eyebrow: "05 / Next Step",
  headline: "Let's build something solid.",
  subcopy:
    "Open to software engineering internships and junior full-stack roles. Reach out directly or inspect my code on GitHub.",
  email: "shaiknazeer10th@gmail.com",
  copyLabel: "Copy email",
  copiedLabel: "Copied to clipboard",
};
