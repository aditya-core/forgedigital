import type { CSSProperties, ReactNode } from "react";
import { notify } from "../lib/notice";
import { createRng, sketchUnderline } from "../lib/sketchShapes";

export const cssVars = (vars: Record<string, string | number>): CSSProperties => vars as CSSProperties;

export const cx = (...parts: Array<string | false | null | undefined>): string => parts.filter(Boolean).join(" ");

export function Arrow({ size = 16, className = "arrow" }: { size?: number; className?: string }): React.JSX.Element {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12h14" />
      <path d="M13 6l6 6-6 6" />
    </svg>
  );
}

interface SmartLinkProps {
  /** Destination. "" = not configured yet → fallback / notice. */
  href: string;
  /** In-page selector used when href is empty (e.g. "#pricing"). */
  fallback?: string;
  /** Notice shown when neither href nor fallback is available. */
  notice?: string;
  className?: string;
  ariaLabel?: string;
  onClick?: () => void;
  children: ReactNode;
}

/* A link that never points at a destination that does not exist. */
export function SmartLink({ href, fallback, notice = "This link is on its way — please check back soon.", className = "", ariaLabel, onClick, children }: SmartLinkProps): React.JSX.Element {
  const url = href.trim();
  const label = ariaLabel ? { "aria-label": ariaLabel } : {};
  if (url) {
    const external = /^https?:/i.test(url);
    return (
      <a className={className} href={url} onClick={onClick} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})} {...label}>
        {children}
      </a>
    );
  }
  if (fallback) {
    return (
      <a className={className} href={fallback} onClick={onClick} {...label}>
        {children}
      </a>
    );
  }
  return (
    <button type="button" className={className} onClick={() => (onClick?.(), notify(notice))} {...label}>
      {children}
    </button>
  );
}

export function Eyebrow({ children, className }: { children: ReactNode; className?: string }): React.JSX.Element {
  return <p className={cx("eyebrow", className)}>{children}</p>;
}

/* Hand-drawn underline used beneath emphasised words */
export function Underline({ seed = 2, order = 0 }: { seed?: number; order?: number }): React.JSX.Element {
  return (
    <svg viewBox="0 0 100 10" preserveAspectRatio="none" aria-hidden="true" focusable="false">
      <path data-d={order} d={sketchUnderline(2, 5.5, 96, seed, 2.5)} />
    </svg>
  );
}

/* ------------------------------------------------------------ Torn paper */
/* A torn edge: many small irregular fibres with the occasional deeper rip */
function tornPath(seed: number, base: number): string {
  const random = createRng(seed);
  let d = `M0 ${base + 3}`;
  let x = 0;
  while (x < 1440) {
    x += 9 + random() * 20;
    const rip = random() < 0.07 ? 9 + random() * 12 : 0;
    d += `L${x.toFixed(0)} ${(base + (random() - 0.5) * 11 + rip).toFixed(1)}`;
  }
  return `${d}L1440 60L0 60Z`;
}

const TEARS = {
  rough: tornPath(9, 27),
  curve: "M0 36C240 10 480 56 720 30C960 6 1200 52 1440 24L1440 60L0 60Z",
  mountain: "M0 40L120 30L260 42L400 18L540 36L680 8L820 34L960 22L1100 40L1240 14L1360 32L1440 26L1440 60L0 60Z",
} as const;

export type TearVariant = keyof typeof TEARS;

export function Tear({ color, variant = "rough", className, flip = false }: { color: string; variant?: TearVariant; className?: string; flip?: boolean }): React.JSX.Element {
  const d = TEARS[variant];
  return (
    <svg
      className={cx("tear", className)}
      viewBox="0 0 1440 60"
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
      style={flip ? { transform: "scaleY(-1)" } : undefined}
    >
      <path className="tear-shadow" d={d} fill="rgba(32,32,29,0.22)" transform="translate(0 -7)" />
      <path d={d} fill={color} />
    </svg>
  );
}

/* ------------------------------------------- Animated outline for buttons */
const PILL = "M14 5C60 2 142 3 187 5C195 6 197 14 196 24C195 35 193 43 185 44C136 47 60 46 13 44C5 43 3 34 4 23C5 13 7 6 14 5Z";

export function SketchOutline({ travel = false }: { travel?: boolean }): React.JSX.Element {
  return (
    <svg className="sketch-outline" viewBox="0 0 200 48" preserveAspectRatio="none" aria-hidden="true" focusable="false">
      <path className="so-base" d={PILL} />
      {travel && <path className="so-travel" d={PILL} pathLength={360} />}
    </svg>
  );
}

/* Tooltip wrapper: a hand-drawn paper note appears on hover / focus */
export function Tip({ text, children, className }: { text: string; children: ReactNode; className?: string }): React.JSX.Element {
  return (
    <span className={cx("tip", className)} data-tip={text} tabIndex={0}>
      {children}
    </span>
  );
}
