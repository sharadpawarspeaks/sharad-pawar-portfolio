export interface TechItem {
  name: string;
  category: TechCategoryId;
  summary: string;
}

export type TechCategoryId =
  | "programming"
  | "frontend"
  | "backend"
  | "database"
  | "tools"
  | "ai";

export interface TechCategory {
  id: TechCategoryId;
  label: string;
  shortLabel: string;
  accent: string;
  description: string;
  items: TechItem[];
}

export interface AiPillar {
  id: "ml" | "genai" | "cv" | "ds";
  roman: string;
  pillarLabel: string;
  symbol: "α" | "β" | "γ" | "δ";
  greekSub: string;
  title: string;
  subtitle: string;
  description: string;
  topics: string[];
  side: "left" | "right";
  accentHex: string;
  barColor: string;
  nextLabel: string;
  flashcardConcept: string;
  flashcardInsight: string;
}

export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  category: string;
  description: string;
  features: string[];
  techStack: string[];
  githubUrl?: string;
  liveDemoUrl?: string;
  accentColor: "purple" | "cyan" | "amber" | "emerald";
  previewTheme: "finance" | "food" | "inventory" | "soil";
}

export interface AchievementItem {
  id: string;
  title: string;
  organization: string;
  type: string;
  highlight?: boolean;
  description: string;
  tags: string[];
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  domain: "Space & Open Science" | "Programming" | "Community & Open Source";
  description: string;
  accent: "cyan" | "purple" | "amber";
}

export interface JourneyMilestone {
  id: string;
  phase: string;
  label: string;
  title: string;
  category: "Academic" | "Foundation" | "AI" | "Builds" | "Hackathons" | "Emerging";
  summary: string;
  highlights: string[];
}

export const PROFILE = {
  name: "Sharad Pawar",
  firstName: "SHARAD",
  lastName: "PAWAR",
  heroLabel: "ASPIRING AI ENGINEER",
  academicIdentity: "B.Tech | Artificial Intelligence & Machine Learning",
  tagline: "Aspiring AI Engineer",
  heroDescription:
    "Exploring the intelligence behind technology, building AI-powered solutions, and transforming innovative ideas into meaningful real-world applications.",
  heroBottomFacts: [
    { label: "FOCUS", value: "AI & MACHINE LEARNING" },
    { label: "MISSION", value: "BUILDING INTELLIGENT SOLUTIONS" },
    { label: "ACADEMIC", value: "B.TECH JOURNEY" },
  ],
  aboutTitle: "THE PERSON BEHIND THE CODE.",
  aboutLead:
    "B.Tech in Artificial Intelligence & Machine Learning — driven by software engineering, AI-powered applications, UI/UX craft, and emerging technologies.",
  aboutBody:
    "Whether architecting foundational systems in C and C++, building full-stack platforms with Next.js and PostgreSQL, or exploring machine learning, generative AI, and computer vision, I approach every problem with curiosity, precision, and real-world purpose.",
  email: "pawarsharad1205@gmail.com",
  phoneDisplay: "+91 9146127169",
  phoneHref: "tel:+919146127169",
  githubUrl: "https://github.com/sharadpawarspeaks",
  linkedinUrl: "https://www.linkedin.com/in/sharadpawarspeaks",
  resumeUrl: "/Sharad-Pawar-Resume.pdf",
  aboutHighlights: [
    {
      title: "Building Practical Solutions",
      description:
        "Designing software that directly addresses real-world workflows—from food redistribution logistics to personal finance clarity.",
    },
    {
      title: "Exploring Artificial Intelligence",
      description:
        "Studying machine learning foundations, Generative AI, RAG pipelines, computer vision, and data-driven intelligence.",
    },
    {
      title: "Problem-Solving Mindset",
      description:
        "Grounded in low-level programming fundamentals (C/C++) and clean modular architecture for reliable systems.",
    },
    {
      title: "Hackathons & Collaboration",
      description:
        "Thriving under tight sprint timelines—building, pitching, and refining ideas alongside fellow developers and designers.",
    },
    {
      title: "Continuous Learning",
      description:
        "Expanding horizons across AI/ML engineering, NASA Open Science, and remote sensing fundamentals.",
    },
    {
      title: "Open-Source & Communities",
      description:
        "Actively engaging with developer communities, contributing to open-source culture, and growing through shared knowledge.",
    },
  ],
} as const;

export const AI_PILLARS: AiPillar[] = [
  {
    id: "ml",
    roman: "I",
    pillarLabel: "PILLAR I OF IV",
    symbol: "α",
    greekSub: "ΜΗΧΑΝΙΚΗ ΜΑΘΗΣΗ",
    title: "MACHINE LEARNING",
    subtitle: "Turning data into intelligence.",
    description:
      "Exploring algorithms that allow machines to learn from data, recognize patterns, make predictions, and improve through experience.",
    topics: [
      "Supervised Learning",
      "Unsupervised Learning",
      "Deep Learning",
      "Predictive Analytics",
    ],
    side: "left",
    accentHex: "#e2b85a",
    barColor: "#e2b85a",
    nextLabel: "Next: Generative AI ↓",
    flashcardConcept: "Core Learning Paradigm",
    flashcardInsight:
      "Minimizing loss across labeled & unlabeled distributions—bridging regression, classification, clustering, and multi-layer neural representations.",
  },
  {
    id: "genai",
    roman: "II",
    pillarLabel: "PILLAR II OF IV",
    symbol: "β",
    greekSub: "ΓΕΝΝΗΤΙΚΗ ΝΟΗΜΟΣΥΝΗ",
    title: "GENERATIVE AI",
    subtitle: "Where intelligence meets creativity.",
    description:
      "Exploring generative models and AI-powered applications that can understand information, generate content, and solve complex problems.",
    topics: [
      "Large Language Models",
      "Prompt Engineering",
      "RAG",
      "AI Agents",
    ],
    side: "left",
    accentHex: "#a9b8ff",
    barColor: "#a9b8ff",
    nextLabel: "Next: Computer Vision ↓",
    flashcardConcept: "Context-Grounded Reasoning",
    flashcardInsight:
      "Pairing foundation LLMs with structured prompt architecture, Retrieval-Augmented Generation (RAG), and tool-using agent workflows.",
  },
  {
    id: "cv",
    roman: "III",
    pillarLabel: "PILLAR III OF IV",
    symbol: "γ",
    greekSub: "ΟΡΑΣΗ ΥΠΟΛΟΓΙΣΤΩΝ",
    title: "COMPUTER VISION",
    subtitle: "Teaching machines to see and understand.",
    description:
      "Building intelligent systems that interpret visual information, identify patterns, and extract meaningful insights from images.",
    topics: [
      "Image Processing",
      "Object Detection",
      "Image Classification",
      "Visual Recognition",
    ],
    side: "right",
    accentHex: "#f0c868",
    barColor: "#9fb07a",
    nextLabel: "Next: Data Science ↓",
    flashcardConcept: "Spatial Feature Extraction",
    flashcardInsight:
      "Transforming raw pixel matrices into bounding boxes, semantic features, and visual classification pipelines.",
  },
  {
    id: "ds",
    roman: "IV",
    pillarLabel: "PILLAR IV OF IV",
    symbol: "δ",
    greekSub: "ΕΠΙΣΤΗΜΗ ΔΕΔΟΜΕΝΩΝ",
    title: "DATA SCIENCE",
    subtitle: "Finding intelligence hidden in data.",
    description:
      "Transforming raw information into meaningful insights through data analysis, statistical thinking, visualization, and intelligent systems.",
    topics: [
      "Python & Data Analysis",
      "Data Visualization",
      "Statistics",
      "Data-driven Decision Making",
    ],
    side: "right",
    accentHex: "#d9644a",
    barColor: "#d9644a",
    nextLabel: "Enter the Projects ↓",
    flashcardConcept: "Statistical Signal Clarity",
    flashcardInsight:
      "Cleaning noisy observations, testing hypotheses, and crafting clear visual narratives that guide real-world decisions.",
  },
];

export const TECH_CATEGORIES: TechCategory[] = [
  {
    id: "programming",
    label: "Programming",
    shortLabel: "Languages",
    accent: "#e2b85a",
    description: "Core systems and web languages powering low-level and application logic.",
    items: [
      { name: "C", category: "programming", summary: "Procedural systems & binary file handling" },
      { name: "C++", category: "programming", summary: "Modular architecture & structured data workflows" },
      { name: "JavaScript", category: "programming", summary: "Interactive web applications & Node.js runtimes" },
      { name: "TypeScript", category: "programming", summary: "Type-safe full-stack engineering" },
    ],
  },
  {
    id: "frontend",
    label: "Frontend",
    shortLabel: "Frontend",
    accent: "#a9b8ff",
    description: "Modern component architectures, responsive layouts, and accessible interfaces.",
    items: [
      { name: "HTML", category: "frontend", summary: "Semantic structure & accessible markup" },
      { name: "CSS", category: "frontend", summary: "Custom layouts, animations & modern styling" },
      { name: "JavaScript", category: "frontend", summary: "Client-side state, DOM & map integrations" },
      { name: "React", category: "frontend", summary: "Composable UI components & interactive state" },
      { name: "Next.js", category: "frontend", summary: "App Router, SSR & high-performance web apps" },
      { name: "Tailwind CSS", category: "frontend", summary: "Utility-first design systems & rapid UI craft" },
    ],
  },
  {
    id: "backend",
    label: "Backend",
    shortLabel: "Backend",
    accent: "#d9644a",
    description: "Server-side APIs, business logic engines, and authentication workflows.",
    items: [
      { name: "Node.js", category: "backend", summary: "Event-driven server runtime & API services" },
      { name: "Express.js", category: "backend", summary: "REST routing, middleware & backend orchestration" },
    ],
  },
  {
    id: "database",
    label: "Database",
    shortLabel: "Database",
    accent: "#9fb07a",
    description: "Relational data modeling, persistence, and managed cloud backends.",
    items: [
      { name: "PostgreSQL", category: "database", summary: "Relational schemas, queries & data integrity" },
      { name: "Supabase", category: "database", summary: "Hosted Postgres, auth & real-time backend services" },
    ],
  },
  {
    id: "tools",
    label: "Tools",
    shortLabel: "Tools",
    accent: "#fbe9b8",
    description: "Version control, UI/UX prototyping, and cloud deployment workflow.",
    items: [
      { name: "Git", category: "tools", summary: "Branching workflows & version history" },
      { name: "GitHub", category: "tools", summary: "Collaborative repositories & open-source contributions" },
      { name: "VS Code", category: "tools", summary: "Primary engineering & debugging environment" },
      { name: "Figma", category: "tools", summary: "UI/UX wireframing, design systems & prototypes" },
      { name: "Vercel", category: "tools", summary: "Zero-config Next.js & frontend deployments" },
    ],
  },
  {
    id: "ai",
    label: "AI & Emerging Tech",
    shortLabel: "AI & RAG",
    accent: "#e2b85a",
    description: "Intelligent assistants, LLM integration patterns, and retrieval-augmented concepts.",
    items: [
      { name: "Generative AI", category: "ai", summary: "Prompt workflows & intelligent user experiences" },
      { name: "AI Integrations", category: "ai", summary: "Connecting AI capabilities into practical apps" },
      { name: "RAG Concepts", category: "ai", summary: "Retrieval-augmented context grounding & knowledge pipelines" },
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "paisapath-ai",
    number: "01",
    title: "PAISAPATH AI",
    subtitle: "AI-Powered Personal Finance Advisor",
    category: "AI & FinTech Platform",
    description:
      "An AI-powered personal finance management platform designed to bring clarity to everyday budgeting, savings analysis, and goal planning through a centralized calculation engine.",
    features: [
      "Income and expense management",
      "Budget tracking",
      "Financial goal planning",
      "Savings analysis",
      "Interactive financial reports",
      "AI-powered financial advisor",
      "Centralized financial calculation engine",
    ],
    techStack: ["AI Integrations", "Generative AI", "Full-Stack Web", "Financial Engine"],
    githubUrl: "https://github.com/sharadpawarspeaks/PaisaPath-AI",
    accentColor: "purple",
    previewTheme: "finance",
  },
  {
    id: "sharebite",
    number: "02",
    title: "SHAREBITE",
    subtitle: "AI-Powered Food Redistribution Platform",
    category: "Social Impact & Logistics",
    description:
      "A platform connecting food donors with NGOs to reduce food waste—combining expiry-date prioritization, interactive pickup maps, OTP verification, and end-to-end donation tracking.",
    features: [
      "Donor and NGO dashboards",
      "Food donation management",
      "Expiry-date-based prioritization",
      "Interactive pickup location maps",
      "Food image uploads",
      "Email OTP verification",
      "Donation tracking",
    ],
    techStack: [
      "HTML",
      "CSS",
      "JavaScript",
      "Node.js",
      "PostgreSQL",
      "Leaflet",
      "OpenStreetMap",
    ],
    githubUrl: "https://github.com/sharadpawarspeaks/ShareBite",
    accentColor: "cyan",
    previewTheme: "food",
  },
  {
    id: "soilosync",
    number: "03",
    title: "SOILOSYNC",
    subtitle: "Smart Soil Monitoring UI/UX Project",
    category: "AgriTech UI/UX Design • Pixel War 2K26",
    description:
      "A UI/UX design project developed during the Pixel War 2K26 UI/UX Design Battle, translating soil telemetry and agricultural insights into a clean, farmer-friendly dashboard.",
    features: [
      "Soil moisture monitoring",
      "Soil pH monitoring",
      "Nutrient analysis",
      "Fertilizer recommendations",
      "Crop recommendations",
      "Farmer-friendly dashboard",
    ],
    techStack: ["Figma", "UI/UX Design", "Dashboard Architecture", "Pixel War 2K26"],
    githubUrl: "https://github.com/sharadpawarspeaks/SoilOSync",
    accentColor: "emerald",
    previewTheme: "soil",
  },
  {
    id: "hybrid-inventory-manager",
    number: "04",
    title: "HYBRID INVENTORY MANAGER",
    subtitle: "C & C++ Console Persistence System",
    category: "Systems Engineering",
    description:
      "A console-based inventory management application engineered with C and C++ integration, delivering reliable binary file persistence, strict validation, and modular record management.",
    features: [
      "Create, read, update, and soft-delete records",
      "Binary file storage",
      "Data persistence",
      "Input validation",
      "Duplicate ID validation",
      "Modular architecture",
      "C and C++ integration",
    ],
    techStack: ["C", "C++", "Binary File Storage", "Modular CLI"],
    accentColor: "amber",
    previewTheme: "inventory",
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: "hacktoberfest-first-prize",
    title: "1st Prize – Hacktoberfest Hackday × CNCG Pune",
    organization: "Hacktoberfest Hackday × Cloud Native Computing Group Pune",
    type: "First Place Winner",
    highlight: true,
    description:
      "Secured 1st Prize at Hacktoberfest Hackday × CNCG Pune—recognizing rapid execution, practical problem solving, and collaborative engineering in an open-source hackathon setting.",
    tags: ["1st Prize", "Open Source", "CNCG Pune", "Hacktoberfest"],
  },
  {
    id: "vortexa-3",
    title: "VORTEXA 3.0 – 12-Hour Hackathon",
    organization: "VORTEXA 3.0",
    type: "12-Hour Hackathon Participant",
    description:
      "Competed in a high-intensity 12-hour sprint, taking a concept from rapid ideation to working prototype under real-time engineering constraints.",
    tags: ["12-Hour Sprint", "Rapid Prototyping", "Team Collaboration"],
  },
  {
    id: "pixel-war-2k26",
    title: "Pixel War 2K26 – UI/UX Design Battle",
    organization: "Pixel War 2K26",
    type: "UI/UX Design Competition",
    description:
      "Designed SoiloSync—a Smart Soil Monitoring System dashboard focused on accessible data visualization and farmer-friendly agricultural recommendations.",
    tags: ["UI/UX Design", "Figma", "SoiloSync"],
  },
  {
    id: "nasa-open-science-achievements",
    title: "NASA Open Science Learning Achievements",
    organization: "NASA Open Science & Remote Sensing Initiatives",
    type: "Open Science & Space Learning",
    description:
      "Completed NASA Open Science 101, NASA Open Science Essentials, Fundamentals of Remote Sensing, Roman Space Telescope Pixel Adoption, and One Million Galaxies.",
    tags: ["NASA Open Science", "Remote Sensing", "Citizen Science"],
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: "nasa-open-science-101",
    title: "NASA Open Science 101",
    issuer: "NASA Transform to Open Science (TOPS)",
    domain: "Space & Open Science",
    description:
      "Foundational curriculum on open science workflows, reproducibility, open data, and collaborative scientific software practices.",
    accent: "cyan",
  },
  {
    id: "nasa-open-science-essentials",
    title: "NASA Open Science Essentials",
    issuer: "NASA Open Science",
    domain: "Space & Open Science",
    description:
      "Essential principles of transparent research methodologies, open access, and community-driven knowledge sharing.",
    accent: "purple",
  },
  {
    id: "fundamentals-remote-sensing",
    title: "Fundamentals of Remote Sensing",
    issuer: "Earth Observation & Remote Sensing Training",
    domain: "Space & Open Science",
    description:
      "Core concepts of satellite imagery, electromagnetic spectrum sensing, and geospatial data interpretation.",
    accent: "cyan",
  },
  {
    id: "c-cpp-proficiency",
    title: "C & C++ – Certificate of Proficiency",
    issuer: "Systems & Programming Certification",
    domain: "Programming",
    description:
      "Verified proficiency in C and C++ programming fundamentals, memory concepts, modular code, and structured problem solving.",
    accent: "amber",
  },
  {
    id: "nasa-roman-pixel-adoption",
    title: "NASA Nancy Grace Roman Space Telescope First Images Pixel Adoption",
    issuer: "NASA Roman Space Telescope Initiative",
    domain: "Space & Open Science",
    description:
      "Official participation badge adopting a pixel in the first images celebration for NASA's Nancy Grace Roman Space Telescope.",
    accent: "purple",
  },
  {
    id: "one-million-galaxies",
    title: "One Million Galaxies – Pune Knowledge Cluster",
    issuer: "Pune Knowledge Cluster (PKC)",
    domain: "Space & Open Science",
    description:
      "Citizen science and astronomical data participation with the Pune Knowledge Cluster's One Million Galaxies initiative.",
    accent: "cyan",
  },
  {
    id: "hacktoberfest-hack-day",
    title: "Hacktoberfest Hack Day Participation",
    issuer: "Hacktoberfest × Developer Community",
    domain: "Community & Open Source",
    description:
      "Hands-on open-source sprint participation celebrating collaborative coding, Git workflows, and community contributions.",
    accent: "amber",
  },
];

export const JOURNEY_MILESTONES: JourneyMilestone[] = [
  {
    id: "btech-aiml-journey",
    phase: "Phase I",
    label: "Academic Path",
    title: "B.Tech AI & ML Journey",
    category: "Academic",
    summary:
      "Pursuing B.Tech in Artificial Intelligence & Machine Learning—building a strong theoretical and practical foundation in intelligent systems and engineering.",
    highlights: [
      "Core focus on Artificial Intelligence & Machine Learning",
      "Applying mathematical and algorithmic thinking to real problems",
      "Bridging academic foundations with software craftsmanship",
    ],
  },
  {
    id: "learning-programming",
    phase: "Phase II",
    label: "Foundations",
    title: "Learning Programming",
    category: "Foundation",
    summary:
      "Mastered core programming fundamentals from C and C++ systems engineering to modern JavaScript, TypeScript, React, Next.js, Node.js, and PostgreSQL.",
    highlights: [
      "C & C++ Certificate of Proficiency",
      "Full-stack web engineering with TypeScript, React, Next.js & Tailwind CSS",
      "Relational data modeling with PostgreSQL & Supabase",
    ],
  },
  {
    id: "exploring-ai",
    phase: "Phase III",
    label: "Intelligence",
    title: "Exploring Artificial Intelligence",
    category: "AI",
    summary:
      "Diving deep across the four pillars of intelligence: Machine Learning, Generative AI & RAG concepts, Computer Vision, and Data Science.",
    highlights: [
      "Supervised, unsupervised & deep learning foundations",
      "Prompt engineering, RAG concepts & AI integrations",
      "Computer vision & data-driven decision making",
    ],
  },
  {
    id: "building-projects",
    phase: "Phase IV",
    label: "Execution",
    title: "Building Projects",
    category: "Builds",
    summary:
      "Translating concepts into working software—shipping PaisaPath AI, ShareBite, SoiloSync, and Hybrid Inventory Manager.",
    highlights: [
      "PaisaPath AI: AI-powered personal finance advisor",
      "ShareBite: Food redistribution platform with Leaflet & PostgreSQL",
      "SoiloSync & Hybrid Inventory Manager",
    ],
  },
  {
    id: "participating-hackathons",
    phase: "Phase V",
    label: "Sprints & Honors",
    title: "Participating in Hackathons",
    category: "Hackathons",
    summary:
      "Collaborating and competing in high-energy sprints—earning 1st Prize at Hacktoberfest Hackday × CNCG Pune and competing in VORTEXA 3.0 & Pixel War 2K26.",
    highlights: [
      "1st Prize – Hacktoberfest Hackday × CNCG Pune",
      "VORTEXA 3.0 – 12-Hour Hackathon",
      "Pixel War 2K26 – UI/UX Design Battle",
    ],
  },
  {
    id: "exploring-emerging-tech",
    phase: "Phase VI",
    label: "Horizons",
    title: "Exploring Emerging Technologies",
    category: "Emerging",
    summary:
      "Broadening perspective through NASA Open Science, Remote Sensing fundamentals, citizen astronomy with Pune Knowledge Cluster, and open-source developer communities.",
    highlights: [
      "NASA Open Science 101 & Open Science Essentials",
      "Fundamentals of Remote Sensing & Roman Telescope Pixel Adoption",
      "One Million Galaxies – Pune Knowledge Cluster",
    ],
  },
];

export const VERIFIED_STATS = {
  featuredProjectsCount: PROJECTS.length,
  certificationsCount: CERTIFICATIONS.length,
  verifiedSkillsCount: new Set(
    TECH_CATEGORIES.flatMap((category) => category.items.map((item) => item.name))
  ).size,
  firstPrizeCount: ACHIEVEMENTS.filter((a) => a.highlight).length,
};
