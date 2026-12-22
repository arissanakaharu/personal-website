// Experience, education, and recognition data.
// Edit this file to add or change timeline entries or award details.

export type TimelineEntry = {
  title: string;
  organization: string;
  period: string;
  description?: string;
  tags?: string[];
};

export type Certificate = {
  title: string;
  meta: string;
  previewSrc: string;
  pdfSrc: string;
};

export type Recognition = {
  badge: string;
  title: string;
  subtitle: string;
  certificates: Certificate[];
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
      "Active in public speaking and academic research competitions.",
  },
  {
    title: "Open Class RISTEK Fasilkom UI",
    organization: "Mobile Development SIG",
    period: "Nov 2026",
    // TODO: add details if needed
    description: "",
  },
];

// TODO: certificate filenames must match public/certificates/ exactly (case-sensitive).
export const RECOGNITION: Recognition = {
  badge: "AISEEF (ASEAN Innovative Science Environmental and Entrepreneur Fair) · 2026",
  title: "Gold Medal & IYSA Semi Grand Award",
  subtitle: "Awarded for DIMPLE",
  certificates: [
    {
      title: "Gold Medal",
      meta: "Social Science Category · AISEEF 2026",
      previewSrc: "/certificates/Gold Medal.png",
      pdfSrc: "/certificates/Gold Medal.pdf",
    },
    {
      title: "IYSA Semi Grand Award",
      meta: "Social Science Category · AISEEF 2026",
      previewSrc: "/certificates/IYSA semi grand award.png",
      pdfSrc: "/certificates/IYSA semi grand award.pdf",
    },
  ],
};
