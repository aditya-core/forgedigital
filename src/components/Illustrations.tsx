import { sketchCurve, sketchEllipse, sketchLine } from "../lib/sketchShapes";

/* ==========================================================================
   ILLUSTRATION PIECES — small hand-drawn SVGs shared across sections
   ========================================================================== */

export function Cloud({ className }: { className?: string }): React.JSX.Element {
  return (
    <div className={`cloud ${className || ""}`} aria-hidden="true">
      <svg viewBox="0 0 60 44" focusable="false">
        <path d="M10 40C4 40 1 36 1 31 1 26 5 22 10 22 10 13 17 7 26 7 33 7 39 11 41 18 43 17 45 16 48 16 52 16 55 19 55 23 55 25 54 27 53 28 56 29 58 32 58 35 58 38 55 40 52 40Z" />
        <path d="M16 30c4-3 9-3 13 0" />
      </svg>
    </div>
  );
}

export function Birds(): React.JSX.Element {
  return (
    <div className="birds" aria-hidden="true">
      <svg viewBox="0 0 60 24" focusable="false">
        <path d="M2 14Q7 9 12 14Q17 9 22 14" />
        <path d="M30 8Q34 4 38 8Q42 4 46 8" />
        <path d="M44 19Q47 16 50 19Q53 16 56 19" />
      </svg>
    </div>
  );
}

export function ScrollCue(): React.JSX.Element {
  return (
    <a className="scroll-cue" href="#about" aria-label="Scroll to explore">
      <span>scroll</span>
      <svg viewBox="0 0 26 40" aria-hidden="true" focusable="false">
        <path d={sketchEllipse(13, 17, 10, 15, 4, 0.04)} />
        <path d="M13 10v13M8.5 19l4.5 5 4.5-5" />
        <path className="cue-dash" d="M13 35v5" />
      </svg>
    </a>
  );
}

/* ------------------------------------------------------- Principle icons */
export function PrincipleIcon({ index }: { index: number }): React.JSX.Element {
  return (
    <svg className="principle-icon" viewBox="0 0 48 48" aria-hidden="true" focusable="false">
      {index === 0 && (
        <>
          <path data-d="0" d={sketchEllipse(24, 19, 11, 12, 21, 0.04)} />
          <path data-d="1" d="M20 31h8M20.5 35h7M22 38h4" />
          <path data-d="2" className="accent" d="M21 28v-5l3-3 3 3v5" />
          <path data-d="3" d="M24 2v3M10 8l2.5 2.5M38 8l-2.5 2.5M7 19h3M38 19h3" />
        </>
      )}
      {index === 1 && (
        <>
          <path data-d="0" d="M24 8L39 15.5 24 23 9 15.5Z" />
          <path data-d="1" d="M9 23l15 7.5L39 23M9 30l15 7.5L39 30" />
          <path data-d="2" className="accent" d="M24 36v5" />
          <path data-d="3" className="accent" d={sketchEllipse(24, 15.5, 2.4, 2, 8, 0.1)} />
        </>
      )}
      {index === 2 && (
        <>
          <path data-d="0" d="M12 40C12 27 36 29 36 17 36 10 27 8 23 13" />
          <path data-d="1" className="accent" d="M20 9l3 4 4-3" />
          <path data-d="2" className="accent" d="M12 40c-4-6-6-10-6-14 4 1 6 3 7 6 0-5 2-9 5-11 1 4 1 8-1 12" />
        </>
      )}
    </svg>
  );
}

/* --------------------------------------------------------- Feature icons */
export function FeatureIcon({ index }: { index: number }): React.JSX.Element {
  return (
    <svg className="icon" viewBox="0 0 40 40" aria-hidden="true" focusable="false">
      {index === 0 && (
        <>
          <path data-d="0" d={sketchEllipse(20, 13, 6, 8.5, 5, 0.04)} />
          <path data-d="1" d="M12.5 16c0 5 3.5 8 7.5 8s7.5-3 7.5-8M20 24v7M15 31.5h10" />
          <path data-d="2" className="accent" d="M20 9.5v7M16.8 13h6.4" />
        </>
      )}
      {index === 1 && (
        <>
          <path data-d="0" d="M6 9h17v11H13l-5 4v-4H6z" />
          <path data-d="1" d="M18 22h16v10h-3v4l-5-4H18z" />
          <path data-d="2" className="accent" d="M11 14.5h7M24 27h5" />
        </>
      )}
      {index === 2 && (
        <>
          <path data-d="0" d="M22 4L10 22h8l-2 14 14-19h-9z" />
          <path data-d="1" className="accent" d="M6 9l3 2M34 8l-3 2.5M4 20h3.5" />
        </>
      )}
      {index === 3 && (
        <>
          <path data-d="0" d={sketchEllipse(20, 13, 4.5, 5, 9, 0.05)} />
          <path data-d="1" d={sketchEllipse(9, 16, 3.6, 4, 10, 0.05)} />
          <path data-d="2" d={sketchEllipse(31, 16, 3.6, 4, 11, 0.05)} />
          <path data-d="3" d="M13 33c0-5 3-8 7-8s7 3 7 8M4 33c0-4 2-6.5 5-6.5M36 33c0-4-2-6.5-5-6.5" />
          <path data-d="4" className="accent" d="M24 6.5h7" />
        </>
      )}
      {index === 4 && (
        <>
          <path data-d="0" d="M7 33V23M15 33V17M23 33V11M31 33V20" />
          <path data-d="1" className="accent" d="M8 14L30 5M30 5l-6 .5M30 5l-1.5 5.5" />
          <path data-d="2" d="M4 33.5h32" />
        </>
      )}
    </svg>
  );
}

/* ----------------------------------------------------------- Block icons */
export function BlockIcon({ index }: { index: number }): React.JSX.Element {
  return (
    <svg className="block-icon" viewBox="0 0 44 44" aria-hidden="true" focusable="false">
      {index === 0 && (
        <>
          <path data-d="0" d="M22 12c-4-3-9-4-14-3v23c5-1 10 0 14 3 4-3 9-4 14-3V9c-5-1-10 0-14 3z" />
          <path data-d="1" d="M22 12v23" />
          <path data-d="2" className="accent" d="M9 15c3 0 6 .5 9 2M9 21c3 0 6 .5 9 2" />
        </>
      )}
      {index === 1 && (
        <>
          <path data-d="0" d="M6 9h17v11H13l-5 4v-4H6z" />
          <path data-d="1" d="M18 22h16v10h-3v4l-5-4H18z" />
          <path data-d="2" className="accent" d="M11 14.5h7M24 27h5" />
        </>
      )}
      {index === 2 && (
        <>
          <path data-d="0" d="M8 19v6h6l9 7V12l-9 7z" />
          <path data-d="1" className="accent" d="M28 16c2 3 2 9 0 12M33 13c3.5 5 3.5 13 0 18" />
        </>
      )}
      {index === 3 && (
        <>
          <path data-d="0" d="M22 38V22" />
          <path data-d="1" d="M22 28c-7 0-11-4-11-10 7 0 11 4 11 10z" />
          <path data-d="2" className="accent" d="M22 22c0-6 4-10 11-10 0 6-4 10-11 10z" />
          <path data-d="3" d="M10 38h24" />
        </>
      )}
    </svg>
  );
}

/* ---------------------------------------------------- Doodles and arrows */
export function CurvedArrow(): React.JSX.Element {
  return (
    <svg className="price-arrow" viewBox="0 0 90 70" aria-hidden="true" focusable="false" data-reveal="fade">
      <path data-d="0" d={sketchCurve([[8, 8], [30, 26], [58, 30], [76, 56]], 31, 1.5)} />
      <path data-d="1" d={sketchLine(76, 56, 64, 52, 32, 0.3)} />
      <path data-d="2" d={sketchLine(76, 56, 74, 43, 33, 0.3)} />
    </svg>
  );
}

export function FooterDoodle(): React.JSX.Element {
  return (
    <svg className="f-doodle" viewBox="0 0 132 64" aria-hidden="true" focusable="false">
      <path data-d="0" d={sketchEllipse(30, 32, 18, 17, 41, 0.03)} />
      <path data-d="1" d="M30 8v6M30 50v6M6 32h6M48 32h6" />
      <path data-d="2" className="accent" d="M24 38l4-10 8-4-4 10z" />
      <path data-d="3" d={sketchCurve([[62, 40], [80, 30], [98, 34], [118, 20]], 42, 1.5)} />
      <path data-d="4" d={sketchLine(118, 20, 108, 19, 43, 0.3)} />
      <path data-d="5" d={sketchLine(118, 20, 114, 30, 44, 0.3)} />
      <path data-d="6" className="accent" d={sketchEllipse(88, 14, 5, 4.5, 45, 0.08)} />
    </svg>
  );
}
