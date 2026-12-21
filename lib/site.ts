// Swappable site constants. Update these values without touching components.

export const CV_URL = "/CV_Hanunnisa_Diar.pdf";

export const LINKEDIN_URL = "https://www.linkedin.com/in/hanunnisa-diar0402/";

export const GITHUB_URL = "https://github.com/arissanakaharu";

export const NAV_LINKS = [
  { id: "skills", label: "SKILLS" },
  { id: "experience", label: "EXPERIENCE" },
  { id: "projects", label: "PROJECTS" },
  { id: "contact", label: "CONTACT" },
] as const;

export type SectionId = (typeof NAV_LINKS)[number]["id"];
