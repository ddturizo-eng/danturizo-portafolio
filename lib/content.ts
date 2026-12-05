/**
 * Contenido del portafolio en un solo lugar.
 * Edita aquí textos, proyectos, experiencia y contacto; los componentes solo lo leen.
 */

export const profile = {
  name: "Daniel Turizo",
  fullName: "Daniel David Turizo Chacón",
  firstName: "Daniel",
  role: "Full Stack Developer",
  headline: ["Tu negocio,", "más productivo."],
  tagline:
    "Diseño la experiencia que ven tus clientes y ordeno la operación que hay detrás: menos tareas manuales, procesos claros y software que tu equipo sí quiere usar.",
  location: "Valledupar, Colombia",
  portrait: "/img/hero-retrato.webp",
  portraitHover: "/img/hero-retrato.webp",
} as const;

export const contact = {
  email: "ddturizo@unicesar.edu.co",
  github: "https://github.com/ddturizo-eng",
  // Formato internacional sin "+" ni espacios para wa.me
  whatsapp: "https://wa.me/573006417405",
} as const;

export const about = {
  paragraphs: [
    "Soy desarrollador <b>Full Stack</b> y estudiante de Ingeniería de Sistemas (6.º semestre) en la Universidad Popular del Cesar. Me enfoco en <b>backend, bases de datos y arquitectura de software</b>.",
    "Diseño APIs REST y servicios modulares sobre PostgreSQL, Oracle, Redis y Firestore, integrando <b>biometría, OCR, IA e IoT</b>. Trabajo con Spec-Driven Development, modelo C4 y ADRs, y uso orquestación de agentes de IA dentro de flujos de ingeniería estructurados.",
    "He liderado equipos de desarrollo estudiantiles, gané <b>Mejor Proyecto de Aula en ExpoSoftware UPC</b> dos semestres seguidos y hoy apoyo como mentor a otros estudiantes de programación.",
  ],
} as const;

export type OrganizationMark =
  | "averyn"
  | "abis"
  | "sicap"
  | "daniel"
  | "upc"
  | "oracle";

export type ExperienceEntry = {
  company: string;
  role: string;
  period: string;
  mark: OrganizationMark;
};

export const experience: ExperienceEntry[] = [
  {
    company: "Averyn",
    role: "Project Lead & Full Stack",
    period: "Jul 2026 – Actual",
    mark: "averyn",
  },
  {
    company: "ABIS-UPC",
    role: "Project Lead & Full Stack",
    period: "2026",
    mark: "abis",
  },
  {
    company: "SICAP",
    role: "Full Stack Developer",
    period: "Dic 2025 – Actual",
    mark: "sicap",
  },
  {
    company: "Freelance",
    role: "Software Developer",
    period: "2022 – Actual",
    mark: "daniel",
  },
  {
    company: "Universidad Popular del Cesar",
    role: "Mentor de pares",
    period: "Oct 2026 – Actual",
    mark: "upc",
  },
];

export type EducationEntry = {
  school: string;
  degree: string;
  period: string;
  mark: OrganizationMark;
};

export const education: EducationEntry[] = [
  {
    school: "Universidad Popular del Cesar",
    degree: "Ingeniería de Sistemas · 6.º semestre",
    period: "2023 – Actual",
    mark: "upc",
  },
  {
    school: "Oracle Academy",
    degree: "Database Foundations · Database Programming with SQL",
    period: "2026",
    mark: "oracle",
  },
];

export const skills = [
  "Full-Stack Development",
  "Arquitectura de software",
  "Backend & APIs REST",
  "Frontend & SSR",
  "DDD & Arquitectura modular",
  "Microservicios & EDA",
  "Integración de sistemas",
  "Diseño de bases de datos",
  "Data Engineering & BI",
  "Cloud & DevOps",
  "Docker & Linux",
  "Caching & rendimiento",
  "Seguridad de aplicaciones",
  "Biometría & OCR",
  "Computer Vision",
  "IoT & Hardware Integration",
  "Desarrollo con agentes de IA",
  "Automatización de procesos",
  "UI/UX & Design Systems",
  "SDD · C4 · ADRs",
] as const;

export type StackChip = {
  label: string;
  slug: string;
  bg: string;
  fg: string;
  iconUrl?: string;
};

export const stack: StackChip[] = [
  { label: "TypeScript", slug: "typescript", bg: "#2F74C0", fg: "#ffffff" },
  { label: "JavaScript", slug: "javascript", bg: "#F7DF1E", fg: "#171717" },
  { label: "Python", slug: "python", bg: "#3572A5", fg: "#ffffff" },
  { label: "Java", slug: "java", bg: "#945D12", fg: "#ffffff" },
  { label: "C#", slug: "csharp", bg: "#68217A", fg: "#ffffff" },
  { label: "SQL", slug: "sql", bg: "#386985", fg: "#ffffff" },
  { label: "React", slug: "react", bg: "#086C86", fg: "#ffffff" },
  { label: "Next.js", slug: "nextjs", bg: "#1f1f1f", fg: "#ffffff" },
  { label: "Tailwind CSS", slug: "tailwindcss", bg: "#076C83", fg: "#ffffff" },
  { label: "Node.js", slug: "nodejs", bg: "#357331", fg: "#ffffff" },
  { label: "NestJS", slug: "nestjs", bg: "#C81842", fg: "#ffffff" },
  { label: "FastAPI", slug: "fastapi", bg: "#007E73", fg: "#ffffff" },
  { label: "Express.js", slug: "express", bg: "#303030", fg: "#ffffff" },
  { label: ".NET", slug: "dotnetcore", bg: "#512BD4", fg: "#ffffff" },
  { label: "PostgreSQL", slug: "postgresql", bg: "#336791", fg: "#ffffff" },
  {
    label: "Oracle",
    slug: "oracle",
    bg: "#B63424",
    fg: "#ffffff",
    iconUrl: "/brand/organizations/oracle.webp",
  },
  { label: "MongoDB", slug: "mongodb", bg: "#14763E", fg: "#ffffff" },
  { label: "Cassandra", slug: "cassandra", bg: "#2D6A7B", fg: "#ffffff" },
  { label: "Redis", slug: "redis", bg: "#BC271D", fg: "#ffffff" },
  { label: "Firebase", slug: "firebase", bg: "#FFCA28", fg: "#171717" },
  { label: "Supabase", slug: "supabase", bg: "#127851", fg: "#ffffff" },
  { label: "Prisma", slug: "prisma", bg: "#2D3748", fg: "#ffffff" },
  { label: "Docker", slug: "docker", bg: "#086DA8", fg: "#ffffff" },
  { label: "Linux", slug: "linux", bg: "#454545", fg: "#ffffff" },
  { label: "Azure", slug: "azure", bg: "#006DBB", fg: "#ffffff" },
  { label: "Vercel", slug: "vercel", bg: "#171717", fg: "#ffffff" },
  { label: "Cloudflare", slug: "cloudflare", bg: "#9A4A0B", fg: "#ffffff" },
  { label: "Git", slug: "git", bg: "#BD3425", fg: "#ffffff" },
  { label: "Playwright", slug: "playwright", bg: "#226B3A", fg: "#ffffff" },
  { label: "Power BI", slug: "powerbi", bg: "#F2C811", fg: "#171717" },
  { label: "Grafana", slug: "grafana", bg: "#9A4F08", fg: "#ffffff" },
];

// Project editorial content and media are centralized in lib/projects.ts and lib/media.ts.
