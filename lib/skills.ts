// Core Tech Stack data. Edit this file to add or change skills.
// `usedIn` holds the project slugs that use the skill. An empty list means
// the skill is not linked to a project filter yet.

export type SkillSlug =
  | "python"
  | "javascript"
  | "typescript"
  | "dart"
  | "react"
  | "nextjs"
  | "vite"
  | "tailwindcss"
  | "flutter"
  | "flutterflow"
  | "flet"
  | "firebase"
  | "cloud-firestore"
  | "docker"
  | "git-github"
  | "figma"
  | "excel-google-sheets";

export type Skill = {
  slug: SkillSlug;
  name: string;
  usedIn: string[];
  label: string;
};

export type SkillCategory = {
  id: string;
  title: string;
  /** Card border color. */
  borderClass: string;
  /** 3px top accent bar. */
  barClass: string;
  /** Dot + category heading text on the burgundy surface. */
  accentTextClass: string;
  accentDotClass: string;
  /** Pill border and hover tint. */
  pillClass: string;
  /** Highlight ring shown briefly after a click. */
  pillSelectedClass: string;
  skills: Skill[];
};

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "01",
    title: "LANGUAGES",
    borderClass: "border-[#3B5A45]",
    barClass: "bg-[#78A184]",
    accentTextClass: "text-[#78A184]",
    accentDotClass: "bg-[#78A184]",
    pillClass:
      "border-[#78A184]/35 hover:border-[#78A184]/80 hover:bg-[#78A184]/10",
    pillSelectedClass:
      "border-[#78A184] bg-[#78A184]/15 ring-2 ring-[#78A184]/60 ring-offset-2 ring-offset-wine",
    skills: [
      {
        slug: "python",
        name: "Python",
        usedIn: ["petchill"],
        label: "Used in: PetChill",
      },
      {
        slug: "javascript",
        name: "JavaScript",
        usedIn: [],
        label: "Web fundamentals",
      },
      {
        slug: "typescript",
        name: "TypeScript",
        usedIn: ["queueku"],
        label: "Used in: QueueKu & Portfolio",
      },
      {
        slug: "dart",
        name: "Dart",
        usedIn: [],
        label: "Exploring with Flutter",
      },
    ],
  },
  {
    id: "02",
    title: "FRAMEWORKS & LIBRARIES",
    borderClass: "border-[#C84B31]",
    barClass: "bg-[#E06A50]",
    accentTextClass: "text-[#E06A50]",
    accentDotClass: "bg-[#E06A50]",
    pillClass:
      "border-[#E06A50]/35 hover:border-[#E06A50]/80 hover:bg-[#E06A50]/10",
    pillSelectedClass:
      "border-[#E06A50] bg-[#E06A50]/15 ring-2 ring-[#E06A50]/60 ring-offset-2 ring-offset-wine",
    skills: [
      {
        slug: "react",
        name: "React",
        usedIn: ["queueku"],
        label: "Used in: QueueKu & Portfolio",
      },
      {
        slug: "nextjs",
        name: "Next.js",
        usedIn: [],
        label: "Used in: This Portfolio",
      },
      {
        slug: "vite",
        name: "Vite",
        usedIn: ["queueku"],
        label: "Used in: QueueKu",
      },
      {
        slug: "tailwindcss",
        name: "Tailwind CSS",
        usedIn: [],
        label: "Used in: This Portfolio",
      },
      {
        slug: "flutter",
        name: "Flutter",
        usedIn: [],
        label: "Exploring",
      },
      {
        slug: "flutterflow",
        name: "FlutterFlow",
        usedIn: ["dimple"],
        label: "Used in: DIMPLE",
      },
      {
        slug: "flet",
        name: "Flet",
        usedIn: ["petchill"],
        label: "Used in: PetChill",
      },
    ],
  },
  {
    id: "03",
    title: "DATABASES & TOOLS",
    borderClass: "border-[#E5A93C]",
    barClass: "bg-[#E5A93C]",
    accentTextClass: "text-[#E5A93C]",
    accentDotClass: "bg-[#E5A93C]",
    pillClass:
      "border-[#E5A93C]/35 hover:border-[#E5A93C]/80 hover:bg-[#E5A93C]/10",
    pillSelectedClass:
      "border-[#E5A93C] bg-[#E5A93C]/15 ring-2 ring-[#E5A93C]/60 ring-offset-2 ring-offset-wine",
    skills: [
      {
        slug: "firebase",
        name: "Firebase",
        usedIn: ["dimple"],
        label: "Used in: DIMPLE",
      },
      {
        slug: "cloud-firestore",
        name: "Cloud Firestore",
        usedIn: ["dimple"],
        label: "Used in: DIMPLE",
      },
      {
        slug: "docker",
        name: "Docker",
        usedIn: ["petchill"],
        label: "Used in: PetChill",
      },
      {
        slug: "git-github",
        name: "Git / GitHub",
        usedIn: ["dimple", "queueku", "petchill"],
        label: "All projects",
      },
      {
        slug: "figma",
        name: "Figma",
        usedIn: [],
        label: "UI/UX prototyping",
      },
      {
        slug: "excel-google-sheets",
        name: "Excel / Google Sheets",
        usedIn: [],
        label: "Redcomm internship",
      },
    ],
  },
];
