// Featured projects data.
// Edit this file to swap preview media, gallery items, links, or copy.
// All media is optional: empty strings render the clean outline placeholder.

export type ProjectAccent = "gold" | "sage" | "terracotta";

export type ProjectFrameType = "phone" | "laptop" | "desktop";

export type ProjectGalleryItem = {
  src: string;
  alt: string;
  caption: string;
  hint: string;
};

export type ProjectLinks = {
  github: string;
  live: string;
};

export type Project = {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  badge: string;
  period: string;
  role: string;
  accent: ProjectAccent;
  frameType: ProjectFrameType;
  placeholderHint: string;
  previewSrc: string;
  tags: string[];
  shortDescription: string;
  problem: string;
  solution: string;
  highlights: string[];
  gallery: ProjectGalleryItem[];
  links: ProjectLinks;
};

// Per-project accent styling (top bar, badge, pills, hover glow, modal details).
export const PROJECT_ACCENTS: Record<
  ProjectAccent,
  {
    bar: string;
    badge: string;
    pill: string;
    glow: string;
    dot: string;
    label: string;
    link: string;
  }
> = {
  gold: {
    bar: "bg-[#C5A46D]",
    badge: "border-[#C5A46D]/40 bg-[#C5A46D]/15 text-[#7A5F2E]",
    pill: "border-[#C5A46D]/50 bg-[#C5A46D]/10 text-[#7A5F2E]",
    glow: "hover:border-[#C5A46D]/70 hover:shadow-[0_0_0_1px_rgba(197,164,109,0.35),0_22px_55px_-20px_rgba(197,164,109,0.65)]",
    dot: "bg-[#C5A46D]",
    label: "text-[#7A5F2E]",
    link: "border-[#C5A46D]/70 text-[#7A5F2E] hover:border-[#7A5F2E] hover:bg-[#7A5F2E] hover:text-ivory",
  },
  sage: {
    bar: "bg-[#3B5A45]",
    badge: "border-[#3B5A45]/25 bg-[#3B5A45]/10 text-[#2C4635]",
    pill: "border-[#3B5A45]/35 bg-[#3B5A45]/[0.06] text-[#2C4635]",
    glow: "hover:border-[#3B5A45]/60 hover:shadow-[0_0_0_1px_rgba(59,90,69,0.3),0_22px_55px_-20px_rgba(59,90,69,0.6)]",
    dot: "bg-[#3B5A45]",
    label: "text-[#2C4635]",
    link: "border-[#3B5A45]/60 text-[#2C4635] hover:border-[#3B5A45] hover:bg-[#3B5A45] hover:text-ivory",
  },
  terracotta: {
    bar: "bg-[#C84B31]",
    badge: "border-[#C84B31]/25 bg-[#C84B31]/10 text-[#A63A24]",
    pill: "border-[#C84B31]/35 bg-[#C84B31]/[0.06] text-[#A63A24]",
    glow: "hover:border-[#C84B31]/60 hover:shadow-[0_0_0_1px_rgba(200,75,49,0.3),0_22px_55px_-20px_rgba(200,75,49,0.6)]",
    dot: "bg-[#C84B31]",
    label: "text-[#A63A24]",
    link: "border-[#C84B31]/60 text-[#A63A24] hover:border-[#C84B31] hover:bg-[#C84B31] hover:text-ivory",
  },
};

export const PROJECTS: Project[] = [
  {
    id: "dimple",
    number: "01",
    title: "DIMPLE",
    subtitle: "Impulsive Buying Preventer Mobile App",
    badge: "Passionate Project",
    period: "2026 - Present",
    // TODO: adjust role wording if needed
    role: "Product & Backend Logic",
    accent: "gold",
    frameType: "phone",
    placeholderHint: "dimple-preview.png",
    // TODO: set to "/images/projects/dimple-preview.png" (supports .png/.jpg/.webp/.gif/.mp4/.webm)
    previewSrc: "",
    tags: ["Flutter", "Firebase"],
    shortDescription:
      "Helps teenagers discourage impulsive buying with real-time transaction tracking.",
    problem:
      "Impulsive spending among teenagers often happens without reflection or clear visibility into daily purchasing habits.",
    solution:
      "Built an MVP mobile application centered on helping users pause before buying and track real-time transactions using FlutterFlow and Cloud Firestore.",
    highlights: [
      "Real-time transaction tracking backed by Cloud Firestore",
      "Intention-first flow designed to discourage impulsive purchases",
      "Awarded Gold Medal & IYSA Semi Grand Award at AISEEF 2026",
    ],
    gallery: [
      {
        src: "",
        alt: "DIMPLE preview",
        caption: "Main screen preview",
        hint: "dimple-detail-1.png",
      },
    ],
    // TODO: add repo/demo URL if public; hide buttons when empty
    links: { github: "https://github.com/arissanakaharu/DIMPLE", live: "" },
  },
  {
    id: "queueku",
    number: "02",
    title: "QUEUEKU",
    subtitle: "Canteen Queue Monitoring Website",
    badge: "BUSINESS & PARTNERSHIP INTERN SBF 2026",
    period: "Sep – Dec 2026",
    role: "Software Engineer",
    accent: "sage",
    frameType: "laptop",
    placeholderHint: "queueku-preview.png",
    // TODO: set to "/images/projects/queueku-preview.png" (supports .png/.jpg/.webp/.gif/.mp4/.webm)
    previewSrc: "",
    tags: ["React", "Vite", "TypeScript"],
    shortDescription:
      "Responsive web app letting students check queues and tenants manage queue status.",
    problem:
      "Students visiting campus canteens during peak hours had no quick way to check queue density before walking over.",
    solution:
      "Designed and built a responsive dual-view web app during my internship at BEM Fasilkom UI, connecting students checking wait times with tenants updating queue status.",
    highlights: [
      "Dual-view workflow for students and canteen tenants",
      "Responsive interface built with React, Vite, and TypeScript",
      "Shipped as a practical campus solution under BEM Fasilkom UI",
    ],
    gallery: [
      {
        src: "",
        alt: "QueueKu student and tenant view",
        caption: "Student & tenant view",
        hint: "queueku-detail-1.png",
      },
    ],
    // TODO: add repo/demo URL if public; hide buttons when empty
    links: { github: "https://github.com/rafifazzamh/queueku-project", live: "" },
  },
  {
    id: "petchill",
    number: "03",
    title: "PETCHILL",
    subtitle: "Desktop Productivity Companion",
    badge: "DDP 1 FINAL PROJECT",
    period: "Nov – Dec 2026",
    role: "Team Leader",
    accent: "terracotta",
    frameType: "desktop",
    placeholderHint: "petchill-preview.png",
    // TODO: set to "/images/projects/petchill-preview.gif" or ".png" / ".mp4"
    previewSrc: "",
    tags: ["Python", "Flet", "Docker"],
    shortDescription:
      "Virtual pet desktop app with task manager, mood check-in, journal, and focus tracker.",
    problem:
      "Students juggling assignments often push through without breaks, making productivity tools feel rigid and draining.",
    solution:
      "Built a cozy desktop productivity companion featuring a virtual pet paired with a task manager, mood check-in, journaling space, and focus timer, containerized for consistent setup.",
    highlights: [
      "Virtual pet companion reacting to study habits and breaks",
      "All-in-one task manager, mood check-in, journal, and focus tracker",
      "Containerized with Docker & Docker Compose using local JSON storage",
    ],
    gallery: [
      {
        src: "",
        alt: "PetChill app preview",
        caption: "Desktop app demo",
        hint: "petchill-demo.gif",
      },
    ],
    // TODO: add repo/demo URL if public; hide buttons when empty
    links: { github: "https://github.com/arissanakaharu/PetChill", live: "" },
  },
];
