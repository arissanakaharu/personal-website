// Experience, education, and recognition data.
// Edit this file to add or change timeline entries or award details.

export type TimelineEntry = {
  title: string;
  organization: string;
  period: string;
  description: string;
  tags?: string[];
};

export type Recognition = {
  badge: string;
  title: string;
  subtitle: string;
  details: string;
};

export const EXPERIENCE: TimelineEntry[] = [
  {
    title: "Business and Partnership Intern",
    organization: "BEM Fasilkom UI",
    period: "Sep – Dec 2026",
    description:
      "Built QueueKu, a responsive canteen queue-monitoring web app for students and tenants.",
    tags: ["React", "Vite", "TypeScript"],
  },
  {
    title: "Data Analyst Intern",
    organization: "Redcomm Indonesia",
    period: "May – Aug 2026",
    description:
      "Organized daily data, tabulation, basic analysis, and accuracy validation.",
    tags: ["Excel", "Google Sheets"],
  },
  {
    title: "Sekolah BEM Fasilkom 2026",
    organization: "BEM Fasilkom UI",
    period: "2026",
    description: "Leadership & Organizational Training",
    tags: [],
  },
];

export const EDUCATION: TimelineEntry[] = [
  {
    title: "Universitas Indonesia",
    organization: "Bachelor of Computer Science",
    period: "Aug 2026 – Present",
    description:
      "Coursework: Foundations of Programming 1 (DDP 1), Calculus, Discrete Math, Digital Systems.",
  },
  {
    title: "SMA Islam Hidayatullah",
    organization: "High School Diploma",
    period: "Jul 2023 – May 2026",
    description:
      "Active in debate, storytelling, public speaking, and academic research competitions.",
  },
  {
    title: "RISTEK Fasilkom UI",
    organization: "Open Class & SIG Workshops",
    period: "2026",
    description:
      "Explored software engineering practices through student-led technical sessions.",
  },
];

// TODO: Update the recognition details here whenever new award information is available.
export const RECOGNITION: Recognition = {
  badge: "[ INTERNATIONAL · 2026 ]",
  title: "Gold Medal & IYSA Semi Grand Award — AISEEF 2026",
  subtitle: "Interactive Presentation-Based Physics Learning Game",
  details:
    "Represented SMA Islam Hidayatullah with an interactive presentation-based physics learning game. The project received a Gold Medal and the IYSA Semi Grand Award at AISEEF 2026.",
};
