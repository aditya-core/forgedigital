import { Fragment, useEffect, useRef } from "react";
import heroImg from "../assets/hero.webp";
import { links } from "../config";
import { prepareSketches } from "../lib/sketch";
import { hasFinePointer, prefersReducedMotion } from "../lib/motion";
import { subscribeFrame } from "../lib/ticker";
import { sketchCurve, sketchEllipse, sketchLine } from "../lib/sketchShapes";
import { Arrow, cx, cssVars } from "./ui";
import { Birds, Cloud, ScrollCue } from "./Illustrations";

const WORDS = ["Where", "Curiosity", "Builds"];

/* Annotation leaders, in illustration coordinates (1248 × 832) */
const LEADERS = (
  <>
    <path data-d="10" className="ink-stroke is-orange" d={sketchEllipse(292, 505, 78, 128, 7, 0.03)} />
    <path data-d="11" className="ink-stroke is-orange" d={sketchCurve([[205, 348], [236, 388], [262, 426]], 12, 1.5)} />
    <path data-d="12" className="ink-stroke" d={sketchLine(262, 426, 254, 418, 13, 0.3)} />
    <path data-d="12" className="ink-stroke" d={sketchLine(262, 426, 266, 415, 14, 0.3)} />
    <path data-d="13" className="ink-stroke is-dashed" d={sketchCurve([[1118, 318], [1086, 310], [1052, 296]], 15, 1.2)} />
    <path data-d="14" className="ink-stroke" d={sketchCurve([[548, 122], [572, 100], [606, 88]], 16, 1.5)} />
    <path data-d="15" className="ink-stroke" d={sketchLine(606, 88, 597, 92, 17, 0.3)} />
    <path data-d="15" className="ink-stroke" d={sketchLine(606, 88, 602, 79, 18, 0.3)} />
    <path data-d="16" className="ink-stroke" d="M592 168v20M582 178h20" />
    <path data-d="16" className="ink-stroke" d="M96 242v20M86 252h20" />
    <path data-loop="1" data-d="17" className="ink-stroke is-orange" style={cssVars({ "--loop": "5.5s", "--loop-delay": "0s" })} d="M773 43A45 45 0 0 0 773 107" />
    <path data-loop="1" data-d="18" className="ink-stroke is-orange" style={cssVars({ "--loop": "5.5s", "--loop-delay": "0.5s" })} d="M749 18A80 80 0 0 0 749 132" />
    <path data-loop="1" data-d="19" className="ink-stroke is-orange" style={cssVars({ "--loop": "5.5s", "--loop-delay": "1s" })} d="M724 -6A115 115 0 0 0 724 156" />
  </>
);

function underlinePath(): string {
  return `${sketchLine(2, 6, 96, 4, 3, 0.8)} ${sketchLine(6, 9, 88, 7.5, 4, 0.6)}`;
}

export default function Hero(): React.JSX.Element {
  const ref = useRef<HTMLElement>(null);
  const artRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    const art = artRef.current;
    if (!el) return;
    prepareSketches();
    let ready = requestAnimationFrame(() => {
      ready = requestAnimationFrame(() => el.classList.add("is-ready"));
    });

    /* Subtle pointer parallax on the illustration layers (desktop only) */
    let unsubscribe = () => {};
    let removeListeners = () => {};
    if (art && !prefersReducedMotion() && hasFinePointer()) {
      let tx = 0;
      let ty = 0;
      let x = 0;
      let y = 0;
      let running = false;
      const tick = () => {
        x += (tx - x) * 0.08;
        y += (ty - y) * 0.08;
        art.style.setProperty("--mx", x.toFixed(4));
        art.style.setProperty("--my", y.toFixed(4));
        if (Math.abs(tx - x) < 0.002 && Math.abs(ty - y) < 0.002) {
          running = false;
          unsubscribe();
        }
      };
      const wake = () => {
        if (running) return;
        running = true;
        unsubscribe = subscribeFrame(tick);
      };
      const onMove = (event: PointerEvent) => {
        const rect = art.getBoundingClientRect();
        tx = (event.clientX - rect.left) / rect.width - 0.5;
        ty = (event.clientY - rect.top) / rect.height - 0.5;
        wake();
      };
      const onLeave = () => {
        tx = 0;
        ty = 0;
        wake();
      };
      art.addEventListener("pointermove", onMove, { passive: true });
      art.addEventListener("pointerleave", onLeave);
      removeListeners = () => {
        art.removeEventListener("pointermove", onMove);
        art.removeEventListener("pointerleave", onLeave);
      };
    }

    return () => {
      cancelAnimationFrame(ready);
      unsubscribe();
      removeListeners();
    };
  }, []);

  return (
    <section ref={ref} id="hero" className="hero" aria-labelledby="hero-title" data-pause>
      <div className="hero-inner">
        <div className="hero-copy">
          <p className="eyebrow" data-enter style={cssVars({ "--d": "0.35s" })}>
            A digital studio for ideas, people and possibilities
          </p>
          <h1 id="hero-title" className="hero-title">
            {WORDS.map((word, index) => (
              <Fragment key={word}>
                <span className="word">
                  <span style={cssVars({ "--i": `${0.4 + index * 0.13}s` })}>{word}</span>
                </span>{" "}
              </Fragment>
            ))}
            <span className="word">
              <span className="hl" style={cssVars({ "--i": "0.79s" })}>
                Real Things.
                <span className="hl-mark" aria-hidden="true" />
                <svg className="hl-line" viewBox="0 0 100 10" preserveAspectRatio="none" aria-hidden="true" focusable="false">
                  <path data-d="7" d={underlinePath()} />
                </svg>
                <svg className="hero-spark" viewBox="0 0 40 40" aria-hidden="true" focusable="false">
                  <path data-d="8" d="M8 30L17 22" />
                  <path data-d="9" d="M16 37L21 27" />
                  <path data-d="10" d="M23 12L27 2" />
                </svg>
              </span>
            </span>
          </h1>
          <p className="hero-lede" data-enter style={cssVars({ "--d": "1.2s" })}>
            Forge Digital creates digital products, communities and experiences that help people think, communicate and grow.
          </p>
          <div className="hero-actions" data-enter style={cssVars({ "--d": "1.45s" })}>
            <a className="btn btn-dark" href="#pricing">
              Get Started <Arrow />
            </a>
            <a className="btn btn-line btn-focusforge" href={links.focusForge}>
              Focusforge <Arrow />
            </a>
          </div>
        </div>

        <div
          ref={artRef}
          className="hero-art"
          role="img"
          aria-label="Ink illustration of an explorer on a mountain looking towards a giant radio telescope beneath an orange sun"
        >
          <div className="sun" data-px="10" aria-hidden="true">
            <div className="sun-core" />
          </div>
          <Cloud className="cloud-a" />
          <Cloud className="cloud-b" />
          <Birds />
          <div className="hero-art-img">
            <img src={heroImg} alt="" width={1248} height={832} decoding="async" fetchPriority="high" />
          </div>
          <div className="hero-notes" aria-hidden="true">
            <svg viewBox="0 0 1248 832" focusable="false">
              {LEADERS}
            </svg>
            <span className="note" data-enter style={cssVars({ "--d": "2.3s", left: "8%", top: "38%" })}>
              <span>stay curious</span>
            </span>
            <span className={cx("note", "is-orange")} data-enter style={cssVars({ "--d": "2.5s", right: "1%", top: "35%" })}>
              <span>listening</span>
            </span>
            <span className="note" data-enter style={cssVars({ "--d": "2.7s", left: "43%", top: "9.5%" })}>
              <span>keep looking up</span>
            </span>
          </div>
        </div>
      </div>
      <ScrollCue />
    </section>
  );
}
