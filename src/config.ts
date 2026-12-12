/* ==========================================================================
   FORGE DIGITAL — SITE CONFIGURATION
   --------------------------------------------------------------------------
   Every price, destination and block of editable content lives here.

   PLACEHOLDER POLICY
   - "" means "not supplied yet". The UI then falls back to an in-page
     destination (scrolling to a section) or shows a small notice. It never
     links to a URL or address that does not exist.
   ========================================================================== */

export const site = {
  name: "Forge Digital",
  domain: "forgedigital.online",
  url: "https://forgedigital.online",
  motto: "A little imagination. A lot of possibility.",
  description: "Building digital products, communities and experiences for a world of possibilities.",
};

export const links = {
  /** Destination for the Explore Projects actions from the landing page. */
  exploreProjects: "/forgedigital/index2.html",
  /** Community invite link (WhatsApp / Telegram / Discord…). Used by every "Join" action. */
  joinCommunity: "",
  /** Focus Forge product page. Used by "Explore Focus Forge". */
  focusForge: "",
  /** Official contact address, without "mailto:". TODO: replace before launch. */
  contactEmail: "",
  legal: { privacy: "", terms: "", refund: "" },
};

export const socials = [
  { id: "instagram", label: "Instagram", url: "" },
  { id: "linkedin", label: "LinkedIn", url: "" },
  { id: "x", label: "X", url: "" },
  { id: "youtube", label: "YouTube", url: "" },
] as const;

/* ------------------------------------------------------------ FOCUS FORGE */
export const focusForge = {
  tag: "Our flagship experience",
  name: "Focus Forge",
  description:
    "A global practice community designed to help people think clearly, communicate confidently and speak persuasively.",
  features: [
    { label: "Public speaking", note: "Structured rounds that make you comfortable in front of any room." },
    { label: "Debate & argumentation", note: "Build and challenge arguments with evidence, logic and respect." },
    { label: "Extempore challenges", note: "Speak on a surprise topic with only moments to prepare." },
    { label: "Group discussions", note: "Listen, build on others and steer a conversation while thinking on your feet." },
    { label: "Communication development", note: "Steady practice and honest feedback that make progress visible." },
  ],
};

/* --------------------------------------------------------------- PRICING */
export interface PricingPlan {
  id: string;
  name: string;
  region: string;
  symbol: string;
  price: number;
  period: string;
  /** Which paper tint and accent the card uses. */
  tone: "orange" | "blue";
}

export const pricingPlans: PricingPlan[] = [
  { id: "international", name: "International Membership", region: "For members outside India", symbol: "$", price: 8, period: "month", tone: "orange" },
  { id: "india", name: "India Membership", region: "For members in India", symbol: "₹", price: 399, period: "month", tone: "blue" },
];

export const membershipIncludes: string[] = [
  "Community access",
  "Structured speaking practice",
  "Debate and extempore activities",
  "Learning challenges",
  "Peer participation",
  "Feedback and progress tracking",
];

/* ------------------------------------------------------------ COMMUNITY */
export const communityBlocks = [
  { title: "Learn together", text: "Structured practice that turns curious people into confident speakers." },
  { title: "Share perspectives", text: "Different voices, cultures and viewpoints sharpen every conversation." },
  { title: "Practise out loud", text: "Speaking, debating and thinking on your feet — in a room that wants you to improve." },
  { title: "Grow with feedback", text: "Honest, constructive feedback that turns every session into progress." },
];

export const principles = [
  { number: "01", title: "Think Differently.", text: "Every project starts with a question, not a template." },
  { number: "02", title: "Build Intentionally.", text: "Less, but better. Every detail has to earn its place." },
  { number: "03", title: "Grow Continuously.", text: "Ship, listen, learn, refine — and help others do the same." },
];

export const quote = {
  segments: [
    { text: "Great ideas mean little until you find the " },
    { text: "courage", mark: true },
    { text: " and " },
    { text: "clarity", mark: true },
    { text: " to express them." },
  ] as Array<{ text: string; mark?: boolean }>,
};
