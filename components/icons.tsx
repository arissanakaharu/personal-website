import type { SVGProps } from "react";

// Minimalist brand marks (lucide-react 1.x no longer ships brand icons).

export function GithubIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M12 .5C5.73.5.62 5.61.62 11.88c0 5.02 3.26 9.28 7.78 10.78.57.1.78-.25.78-.55 0-.27-.01-1.17-.02-2.12-3.16.69-3.83-1.34-3.83-1.34-.52-1.31-1.26-1.66-1.26-1.66-1.03-.7.08-.69.08-.69 1.14.08 1.74 1.17 1.74 1.17 1.01 1.73 2.65 1.23 3.3.94.1-.73.4-1.23.72-1.52-2.52-.29-5.17-1.26-5.17-5.61 0-1.24.44-2.25 1.17-3.05-.12-.29-.51-1.44.11-3 0 0 .95-.3 3.12 1.17a10.9 10.9 0 0 1 5.68 0c2.17-1.47 3.12-1.17 3.12-1.17.62 1.56.23 2.71.11 3 .73.8 1.17 1.81 1.17 3.05 0 4.36-2.66 5.32-5.19 5.6.41.35.77 1.05.77 2.12 0 1.53-.01 2.76-.01 3.14 0 .31.21.66.79.55a11.38 11.38 0 0 0 7.77-10.78C23.38 5.61 18.27.5 12 .5Z" />
    </svg>
  );
}

export function LaurelWreathIcon(props: SVGProps<SVGSVGElement>) {
  // One branch of the wreath; the second half is a mirrored copy below.
  const leaves = [
    "M21 45 C17.5 47.2 13.4 46.6 11 44.2 C14 41.8 18.2 42.2 21 45 Z",
    "M15 41 C11.4 42.4 7.6 41.2 5.8 38.4 C9 36.6 13 37.8 15 41 Z",
    "M10.5 35 C7 35.6 3.8 33.8 2.8 30.8 C6.4 29.8 9.8 31.8 10.5 35 Z",
    "M8.3 28.2 C5 27.8 2.6 25.4 2.4 22.2 C6 21.8 8.8 24.4 8.3 28.2 Z",
    "M8.5 21.5 C5.8 20 4.4 17 5 13.8 C8.4 14.4 10.6 17.8 8.5 21.5 Z",
    "M11 15.5 C9.2 13.2 9 10 10.6 7.2 C13.6 8.8 14.6 12.6 11 15.5 Z",
    "M16 10.5 C15 8 15.6 5.2 17.8 3.2 C20.2 5.4 20.2 8.6 16 10.5 Z",
  ];

  const branch = (
    <g>
      <path
        d="M28 47 C16 46 8 37 8 26 C8 17 15 9 24 7.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
      {leaves.map((d) => (
        <path key={d} d={d} fill="currentColor" fillOpacity="0.9" />
      ))}
    </g>
  );

  return (
    <svg
      viewBox="0 0 56 56"
      fill="none"
      aria-hidden="true"
      {...props}
    >
      {branch}
      <g transform="translate(56 0) scale(-1 1)">{branch}</g>
    </svg>
  );
}

export function FigmaIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="M5 5.5A3.5 3.5 0 0 1 8.5 2H12v7H8.5A3.5 3.5 0 0 1 5 5.5Z" />
      <path d="M12 2h3.5a3.5 3.5 0 1 1 0 7H12V2Z" />
      <path d="M12 12.5a3.5 3.5 0 1 1 7 0 3.5 3.5 0 1 1-7 0Z" />
      <path d="M5 19.5A3.5 3.5 0 0 1 8.5 16H12v3.5a3.5 3.5 0 1 1-7 0Z" />
      <path d="M5 12.5A3.5 3.5 0 0 1 8.5 9H12v7H8.5A3.5 3.5 0 0 1 5 12.5Z" />
    </svg>
  );
}

export function LinkedinIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13Zm1.78 13.02H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.22 0Z" />
    </svg>
  );
}
