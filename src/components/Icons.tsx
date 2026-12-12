import type { ReactElement } from "react";

/* Hand-drawn icons: slightly uneven geometry, round ink strokes. */
const base = {
  width: 18,
  height: 18,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
  focusable: false,
};

export const IconInstagram = (): ReactElement => (
  <svg {...base}>
    <rect x="3.2" y="3.4" width="17.6" height="17.4" rx="4.6" />
    <circle cx="12.1" cy="12" r="3.9" />
    <circle cx="17.2" cy="6.9" r="0.9" fill="currentColor" stroke="none" />
  </svg>
);

export const IconLinkedIn = (): ReactElement => (
  <svg {...base}>
    <rect x="3.3" y="3.5" width="17.5" height="17.2" rx="3.2" />
    <path d="M8 11.2v5" />
    <path d="M8 8v.01" />
    <path d="M12 16.2v-5" />
    <path d="M16 16.2v-3.1a2 2 0 0 0-4 0" />
  </svg>
);

export const IconX = (): ReactElement => (
  <svg {...base}>
    <path d="M5 4.6l14.2 15" />
    <path d="M19.2 4.4L4.8 19.6" />
  </svg>
);

export const IconYouTube = (): ReactElement => (
  <svg {...base}>
    <rect x="2.8" y="6" width="18.6" height="12.6" rx="3.4" />
    <path d="M10.4 9.7l4.6 2.6-4.6 2.6z" fill="currentColor" stroke="none" />
  </svg>
);

export const IconMail = (): ReactElement => (
  <svg {...base}>
    <rect x="3.2" y="5.2" width="17.8" height="13.6" rx="2.2" />
    <path d="M3.6 7.4l8.4 6 8.4-6" />
  </svg>
);

export const IconArrowUp = (): ReactElement => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M6.4 14.2l5.6-6 5.6 6" />
    <path d="M12 8.6V19.4" />
  </svg>
);

export const IconGlobe = (): ReactElement => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
    <circle cx="12" cy="12" r="8.6" />
    <path d="M3.6 12h16.8" />
    <path d="M12 3.4c2.6 2.4 3.9 5.3 3.9 8.6s-1.3 6.2-3.9 8.6c-2.6-2.4-3.9-5.3-3.9-8.6S9.4 5.8 12 3.4z" />
  </svg>
);

/* A small hand-inked flag mark for the India plan */
export const IconIndia = (): ReactElement => (
  <svg viewBox="0 0 20 16" aria-hidden="true">
    <path d="M1.2 1.4h17.6v4.2H1.2z" fill="#e65b36" />
    <path d="M1.2 5.6h17.6v4.2H1.2z" fill="#faf7f0" />
    <path d="M1.2 9.8h17.6v4.2H1.2z" fill="#77916b" />
    <circle cx="10" cy="7.7" r="1.6" fill="none" stroke="var(--cobalt)" strokeWidth="1" />
    <path d="M1.2 1.4h17.6v12.6H1.2z" fill="none" stroke="var(--ink)" strokeWidth="0.9" strokeLinejoin="round" />
  </svg>
);
