import { Achievement, CodingProfile, Project, SkillCategory } from "@/types";

export const personalInfo = {
  name: "Rishi Kumar",
  shortName: "Rishi",
  monogram: "RK",
  title: "Software Development Engineer",
  tagline: "Systems, backends, and software built to last",
  bio: "I am a Software Development Engineer and Full-Stack Developer. Skilled in C++, Data Structures, and modern web technologies like Next.js, React, Node.js, and MongoDB, I build scalable backends and clean, reliable web applications.",
  university: "Lovely Professional University",
  degree: "B.Tech in Computer Science and Engineering",
  period: "2024 — Present",
  cgpa: "9.11",
  cgpaMax: "10.0",
  cgpaPercent: "91.1%",
  location: "Punjab / Bihar, India",
  email: "rishiraj18sep2004@gmail.com",
  phone: "+91-9693152533",
  availability: "Open to SDE and Full-Stack roles",
  resumePath: "/Rishi_Kumar_Resume.pdf",
  socials: {
    github: "https://github.com/rishii555",
    linkedin: "https://www.linkedin.com/in/rishii555",
    leetcode: "https://leetcode.com/u/rishiraj18sep2004/",
    email: "mailto:rishiraj18sep2004@gmail.com",
  },
};

export const projects: Project[] = [
  {
    id: "elvora",
    title: "Elvora",
    tagline: "Multi-tenant GST billing and accounting ERP",
    category: "Full-Stack SaaS",
    description:
      "Multi-tenant GST billing, POS, and accounting web application engineered with 90+ RESTful APIs for invoices, inventory, customers, and financial reports.",
    problemSolved:
      "Small and mid-size businesses often split sales invoicing, inventory updates, and GST tax compliance across separate tools. Elvora unifies these workflows inside isolated organization workspaces.",
    features: [
      "Secure auth and RBAC via JWT (HS256) HTTP-only cookies, Bcrypt, and MongoDB compound indexes",
      "SWR client caching, Decimal.js for exact GST (CGST/SGST/IGST) math, and an integrated AI assistant",
      "GitHub Actions CI/CD and Docker (MongoDB replica set) running lint, typechecks, and 120+ Vitest tests",
    ],
    technologies: [
      "Next.js 15",
      "React 19",
      "TypeScript",
      "Prisma ORM",
      "MongoDB",
      "Tailwind CSS",
      "SWR",
      "Decimal.js",
      "Vitest",
      "Docker",
    ],
    image: "/images/elvora-dash.webp",
    metrics: "90+ APIs · 120+ Vitest tests",
    githubUrl: "https://github.com/rishii555/Elvora",
    liveUrl: "https://elvora.qd.je",
    featured: true,
  },
  {
    id: "smart-campus",
    title: "Smart Campus Lost & Found",
    tagline: "Campus item recovery and claim platform",
    category: "Web Application",
    description:
      "Responsive campus lost-and-found web app with dedicated pages for lost/found listings, item details, reporting validation, and student/admin dashboards.",
    problemSolved:
      "Campus lost-and-found notices are scattered across social feeds and physical boards where claims go untracked. Structured categories and status lifecycles keep reports verifiable.",
    features: [
      "Paginated REST API (/api/items) supporting keyword search and category filtering",
      "Secured user accounts using MongoDB, Mongoose, salted password hashing, and HttpOnly cookies",
      "Dedicated reporting validation and role-separated student and admin dashboards",
    ],
    technologies: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Tailwind CSS",
      "MongoDB",
      "Mongoose",
      "REST APIs",
    ],
    metrics: "Paginated /api/items · Role dashboards",
    githubUrl: "https://github.com/rishii555/SmartCampus-Lost-Found",
    featured: true,
  },
  {
    id: "code-arena",
    title: "Code Arena",
    tagline: "Algorithmic challenge runner and test case evaluator",
    category: "Systems & Platforms",
    description:
      "Programming practice platform centered on algorithmic problem sets, strict stdin/stdout test case validation, and runtime constraint checks.",
    problemSolved:
      "Engineers practicing data structures need a focused environment to benchmark time complexity and catch edge cases against predefined test suites.",
    features: [
      "Curated problem bank across arrays, dynamic programming, graphs, and trees",
      "Interactive code workspace supporting custom stdin runs and sample checks",
      "Automated verdict reporting for runtime limits, memory bounds, and pass counts",
    ],
    technologies: [
      "React",
      "Next.js",
      "Node.js",
      "Express.js",
      "Tailwind CSS",
      "REST API",
    ],
    metrics: "Automated test suite · Complexity benchmarks",
    githubUrl: "https://github.com/rishii555/CodeArena",
    featured: true,
  },
  {
    id: "techpulse",
    title: "TechPulse",
    tagline: "Technical news platform on Vercel Serverless",
    category: "Web Application",
    description:
      "Responsive tech news platform deployed on Vercel Serverless using an Express.js backend and a Vanilla JavaScript frontend with dark mode and bookmarking.",
    problemSolved:
      "Developers read across fragmented feeds; TechPulse integrates NewsAPI through dedicated REST endpoints to categorize articles into AI, Cybersecurity, Gadgets, and Programming with live search.",
    features: [
      "Integrated NewsAPI via backend REST endpoints (/api/articles, /api/trending)",
      "Automatic categorization into AI, Cybersecurity, Gadgets, and Programming with live search",
      "Responsive Vanilla JavaScript frontend featuring dark mode and article bookmarking",
    ],
    technologies: [
      "Node.js",
      "Express.js",
      "JavaScript (ES6+)",
      "HTML5",
      "CSS3",
      "NewsAPI",
      "Vercel",
    ],
    metrics: "Vercel Serverless · Live search",
    githubUrl: "https://github.com/rishii555/TechPulse-Technical-News-Website",
    liveUrl: "https://tech-pulse-technical-news-website.vercel.app/",
    featured: false,
  },
];

export const skillCategories: SkillCategory[] = [
  {
    title: "Languages",
    description: "Systems programming, algorithmic problem solving, and typed application code",
    skills: [
      { name: "C++", highlight: true, level: "DSA, Memory & STL" },
      { name: "Java", highlight: true, level: "OOP, Multithreading & JVM" },
      { name: "TypeScript", highlight: true, level: "Strict Type Safety" },
      { name: "JavaScript (ES6+)", highlight: false, level: "Async & Event Loop" },
      { name: "Python", highlight: false, level: "Scripting & Data" },
      { name: "SQL", highlight: false, level: "Queries, Indexes & Joins" },
    ],
  },
  {
    title: "CS Foundations",
    description: "Core theory backing daily architectural and performance decisions",
    skills: [
      { name: "Data Structures & Algorithms", highlight: true, level: "Trees, Graphs & DP" },
      { name: "DBMS", highlight: true, level: "ACID & Normalization" },
      { name: "OOP", highlight: true, level: "SOLID & Patterns" },
      { name: "Operating Systems", highlight: false, level: "Processes & Memory" },
      { name: "Computer Networks", highlight: false, level: "TCP/IP & HTTP" },
    ],
  },
  {
    title: "Backend & Databases",
    description: "REST services, auth/RBAC, and transactional relational/NoSQL data modeling",
    skills: [
      { name: "Node.js & Express.js", highlight: true, level: "RESTful APIs & Middleware" },
      { name: "JWT & RBAC", highlight: true, level: "HTTP-only Cookies & Bcrypt" },
      { name: "MongoDB Atlas", highlight: true, level: "Compound Indexing & ACID" },
      { name: "Prisma ORM & Mongoose", highlight: false, level: "Type-Safe Schemas" },
      { name: "PostgreSQL & MySQL", highlight: false, level: "Relational Design" },
    ],
  },
  {
    title: "Frontend, Testing & DevOps",
    description: "Component architecture, automated test suites, and CI/CD deployment workflows",
    skills: [
      { name: "Next.js & React 19", highlight: true, level: "App Router, SSR & SWR" },
      { name: "Tailwind CSS", highlight: true, level: "HTML5, CSS3 & Responsive UI" },
      { name: "Vitest & Postman", highlight: true, level: "120+ Tests & API Verification" },
      { name: "Docker & GitHub Actions", highlight: false, level: "Containers & CI/CD" },
      { name: "Vercel, Git & GitHub", highlight: false, level: "Deployments & VCS" },
    ],
  },
];

export const achievements: Achievement[] = [
  {
    id: "academic-cgpa",
    title: "9.11 CGPA Academic Distinction",
    organization: "Lovely Professional University, Punjab",
    period: "2024 — Present",
    description:
      "Earned Grade 'O' (10.0 grade points) across core coursework including Python Programming, Advanced Web Development, Software Engineering, DBMS, Computer Organization, and Java.",
    highlight: "Top Academic Decile",
    badge: "9.11 / 10.0 CGPA",
    verified: true,
  },
  {
    id: "java-excellence",
    title: "Programming in Java — Grade 'O'",
    organization: "Lovely Professional University · CSE310",
    period: "Term IV",
    description:
      "Top grade score in object-oriented design, collections framework, concurrency primitives, and JVM memory management.",
    highlight: "10.0 Grade Points",
    badge: "Grade O",
    verified: true,
  },
  {
    id: "infosys-dbms",
    title: "Database Management Systems",
    organization: "Infosys Springboard",
    period: "Jul 2026",
    description:
      "Credential covering relational schemas, SQL optimization, transaction isolation, ACID guarantees, indexing, and normalization.",
    highlight: "Verified Credential",
    badge: "Certification",
    verified: true,
  },
  {
    id: "infosys-cpp",
    title: "Programming using C++",
    organization: "Infosys Springboard",
    period: "Aug 2025",
    description:
      "Credential covering object-oriented architecture in C++, pointers, dynamic memory handling, templates, and the Standard Template Library.",
    highlight: "Systems Core",
    badge: "Certification",
    verified: true,
  },
  {
    id: "cipher-training",
    title: "C++ & Data Structures Specialization",
    organization: "CipherSchool",
    period: "Jun — Jul 2026",
    description:
      "Intensive problem-solving specialization implementing linked structures, stacks, queues, recursion, sorting, and STL optimizations.",
    highlight: "DSA Intensive",
    badge: "Specialization",
    verified: true,
  },
];

export const codingProfiles: CodingProfile[] = [
  {
    platform: "GitHub",
    username: "@rishii555",
    profileUrl: "https://github.com/rishii555",
    statsTitle: "Public codebase",
    statsValue: "4 Featured Systems",
    secondaryStats: "TypeScript · Next.js · C++ · Node.js",
    badgeText: "Repositories",
    iconName: "github",
  },
  {
    platform: "LeetCode",
    username: "@rishiraj18sep2004",
    profileUrl: "https://leetcode.com/u/rishiraj18sep2004/",
    statsTitle: "Algorithmic practice",
    statsValue: "C++ & STL",
    secondaryStats: "Trees · Graphs · Dynamic Programming",
    badgeText: "Problem Solving",
    iconName: "code",
  },
  {
    platform: "Academic Transcript",
    username: "Reg #12408074",
    profileUrl: "#about",
    statsTitle: "Verified standing",
    statsValue: "9.11 / 10.0 CGPA",
    secondaryStats: "Grade 'O' in DBMS, Java & OS",
    badgeText: "LPU Record",
    iconName: "award",
  },
];
