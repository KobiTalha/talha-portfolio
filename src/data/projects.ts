import type { Project } from "@/lib/types";

export const projects: Project[] = [
  {
    title: "EduSphere — E-Learning Platform",
    stack: ["NestJS", "TypeORM", "PostgreSQL", "JWT"],
    description:
      "Full e-learning platform built with a four-person team for Advanced Web Technology (CSC4161): 65 REST endpoints across 16 modules, JWT authentication with role-based access for Admin, Instructor, Student and Teaching Assistant, enrolment guarded by database transactions, and ten bonus features including audit logging, Swagger UI and a mailer. I owned the admin module and the shared infrastructure — middleware, guards, interceptors and audit logging.",
    featured: true,
    year: "2026",
    status: "shipped",
    links: { github: "https://github.com/KobiTalha/advanced-webtech-project" },
  },
  {
    title: "Car Management System",
    stack: ["NestJS", "PostgreSQL", "Docker", "GitHub Actions"],
    description:
      "Production-level car inventory platform taken all the way: JWT authentication with role-based access, 15-minute access tokens with rotating refresh tokens, Joi config validation, Helmet, rate limiting, migrations-only schema, photo uploads, a live browser dashboard, Docker + nginx deployment and CI — 15 unit and 21 end-to-end tests passing.",
    featured: true,
    year: "2026",
    status: "live",
    links: {
      live: "https://car-management-system-talha-chowdhurys-projects.vercel.app/",
    },
  },
  {
    title: "Study Buddy",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Gemini API"],
    description:
      "Study companion that turns lecture slides into handwritten-style notes, step-by-step maths practice and interactive MCQ quizzes. Upload a PDF, PPTX or image and get ruled-paper notes you can export as PNG, plus board-style theory questions. Installable as a PWA on Android.",
    featured: true,
    year: "2026",
    status: "live",
    links: { live: "https://study-buddy-nu-blush.vercel.app" },
  },
  {
    title: "ThunderWhatsApp",
    stack: ["Rust", "egui", "whatsapp-rust", "SQLite"],
    description:
      "Native WhatsApp desktop client in Rust, in the spirit of ZapFast: QR pairing, a persistent SQLite session, live messages grouped by chat, and sending by number with country code. First release out; pair-code login, history sync and media support on the roadmap.",
    featured: true,
    year: "2026",
    status: "in progress",
    links: { github: "https://github.com/KobiTalha/thunder-whatsapp-client" },
  },
  {
    title: "AI Resume Builder SaaS",
    stack: ["Next.js", "Clerk", "Prisma", "Gemini API"],
    description:
      "AI-powered resume builder, built and deployed on Vercel with Clerk authentication and a Neon PostgreSQL database.",
    year: "2026",
  },
  {
    title: "PixelForge",
    stack: ["React", "TypeScript", "WebGL2", "Tauri", "Rust"],
    description: "Desktop and web photo editor powered by custom GLSL shaders.",
    year: "2025",
  },
  {
    title: "VaxInfo",
    stack: ["Next.js", "Prisma", "Supabase"],
    description: "AI vaccine intelligence platform with a Supabase PostgreSQL backend.",
    year: "2025",
  },
  {
    title: "PharmaLens",
    stack: ["Node.js", "Express", "SQLite"],
    description:
      "Drug intelligence for Bangladesh — generic-to-brand mapping with fuzzy search.",
    year: "2025",
  },
  {
    title: "Shop Sphere BD",
    stack: ["Next.js", "E-commerce"],
    description: "Full e-commerce platform built with structured AI prompt methodologies.",
    year: "2025",
  },
  {
    title: "Open-World Game Architecture",
    stack: ["Unity", "C#"],
    description:
      "GTA-style open-world architecture refactored into modular controllers, event buses and interaction interfaces for scale.",
    year: "2025",
  },
  {
    title: "Parliament House Simulation",
    stack: ["C++", "OpenGL"],
    description:
      "Single-file simulation of Bangladesh's National Parliament House interior — dynamic day/night cycles, lighting toggles, animated security patrols.",
    year: "2024",
  },
  {
    title: "LLM Accuracy Research",
    stack: ["Research", "R", "Machine Learning"],
    description:
      "Co-authored an IEEE-style paper on optimizing LLM accuracy through structured prompt engineering, alongside ML and sentiment-analysis pipelines in R.",
    year: "2024",
  },
];
