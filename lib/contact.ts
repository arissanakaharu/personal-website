// Contact constants.
// GITHUB_URL and LINKEDIN_URL live in lib/site.ts (this project has no src/
// folder) and are reused here so Navbar imports stay unchanged.

import { GITHUB_URL, LINKEDIN_URL } from "@/lib/site";

export { GITHUB_URL, LINKEDIN_URL };

// TODO: verify/edit email if needed
export const EMAIL_ADDRESS = "hanunnisa.diar@gmail.com";

// TODO: clear or edit subject line
export const MAILTO_SUBJECT = "Hello from your portfolio";

export const MAILTO_HREF = `mailto:${EMAIL_ADDRESS}?subject=${encodeURIComponent(MAILTO_SUBJECT)}`;

export const LOCATION_LABEL = "South Jakarta, Indonesia";
