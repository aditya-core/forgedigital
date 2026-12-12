import micImg from "../assets/mic.webp";
import { focusForge, links } from "../config";
import { sketchCurve, sketchEllipse } from "../lib/sketchShapes";
import { Arrow, SmartLink, Tear, Tip, cssVars } from "./ui";
import { FeatureIcon } from "./Illustrations";

/* Wobbly outline of the blue paper sheet (unit coordinates) */
const SHEET_CLIP =
  "M.04 .02C.3 .005 .7 .035 .96 .015C.985 .012 .995 .04 .993 .08L.998 .5L.992 .93C.991 .965 .975 .985 .95 .984C.7 .996 .3 .975 .05 .99C.02 .992 .006 .972 .007 .94L.002 .5L.008 .07C.009 .04 .02 .022 .04 .02Z";

/* A speech bubble sketched in a few strokes, with a tail at the lower left */
function bubblePath(cx: number, cy: number, w: number, h: number, seed: number): string {
  const x0 = cx - w / 2;
  const x1 = cx + w / 2;
  const y0 = cy - h / 2;
  const y1 = cy + h / 2;
  return [
    sketchCurve([[x0 + 18, y0 + 2], [cx, y0 - 3], [x1 - 16, y0 + 1], [x1, y0 + h * 0.3], [x1 - 2, y1 - 14], [x1 - 30, y1], [cx + 30, y1 + 2], [cx + 8, y1 + 1]], seed, 2),
    sketchCurve([[cx + 2, y1 + 2], [cx - 22, y1 + 26], [cx - 40, y1 + 30]], seed + 1, 1.2),
    sketchCurve([[cx - 34, y1 + 26], [cx - 46, y1 + 2]], seed + 2, 1),
    sketchCurve([[cx - 52, y1 + 1], [x0 + 24, y1 - 2], [x0 + 2, y1 - 20], [x0, y0 + 26], [x0 + 10, y0 + 6], [x0 + 40, y0 + 1]], seed + 3, 2),
  ].join(" ");
}

/* Sound arcs continuing to the right of the microphone */
function arc(radius: number): string {
  const cx = 500;
  const cy = 230;
  const x = cx + radius * 0.574;
  const y = radius * 0.819;
  return `M${(cx + radius * 0.574).toFixed(1)} ${(cy - y).toFixed(1)}A${radius} ${radius} 0 0 1 ${x.toFixed(1)} ${(cy + y).toFixed(1)}`;
}

export default function Products(): React.JSX.Element {
  return (
    <section id="projects" className="section products" aria-labelledby="projects-title">
      <Tear color="var(--paper-2)" variant="curve" />
      <div className="container">
        <div className="section-head">
          <p className="eyebrow" data-reveal="fade">
            What we're building
          </p>
          <h2 id="projects-title" className="display" data-reveal style={cssVars({ "--d": "100ms" })}>
            Ideas deserve to become <em>something real.</em>
          </h2>
        </div>

        <div className="sheet-wrap" data-reveal="scale">
          <span className="tape tape-a" aria-hidden="true" />
          <span className="tape tape-b" aria-hidden="true" />
          <article id="focus-forge" className="sheet" data-tilt="2" aria-labelledby="focus-forge-title">
            <svg width="0" height="0" aria-hidden="true" focusable="false" style={{ position: "absolute" }}>
              <clipPath id="sheet-clip" clipPathUnits="objectBoundingBox">
                <path d={SHEET_CLIP} />
              </clipPath>
            </svg>

            <div className="sheet-grid">
              <div className="ff-lead">
                <span className="ff-tag">
                  <svg viewBox="0 0 200 40" preserveAspectRatio="none" aria-hidden="true" focusable="false">
                    <path data-d="0" d={sketchEllipse(100, 20, 95, 16, 3, 0.03)} />
                  </svg>
                  {focusForge.tag}
                </span>
                <h3 id="focus-forge-title" className="ff-title">
                  <span className="u-draw">
                    Focus Forge
                    <svg viewBox="0 0 100 10" preserveAspectRatio="none" aria-hidden="true" focusable="false">
                      <path data-d="1" d={sketchCurve([[3, 5], [40, 8], [96, 4]], 5, 1.2)} />
                    </svg>
                  </span>
                </h3>
                <p className="ff-desc">{focusForge.description}</p>
              </div>

              <ul className="ff-features" aria-label="What you practise">
                {focusForge.features.map((feature, index) => (
                  <li key={feature.label} className="ff-feature">
                    <Tip text={feature.note}>
                      <FeatureIcon index={index} />
                      <span>{feature.label}</span>
                    </Tip>
                    <span className="sr-only">: {feature.note}</span>
                  </li>
                ))}
              </ul>

              <div className="ff-cta">
                <SmartLink className="btn btn-dark" href={links.focusForge} fallback="#pricing">
                  Explore Focus Forge <Arrow />
                </SmartLink>
              </div>

              <div className="ff-art" role="img" aria-label="Ink illustration of a vintage studio microphone standing on a stack of books">
                <div className="ff-art-img">
                  <img src={micImg} alt="" width={1024} height={1024} loading="lazy" decoding="async" />
                </div>
                <div className="notes" aria-hidden="true">
                  <svg viewBox="0 0 1024 1024" focusable="false">
                    <path data-d="0" className="ff-bubble" d={bubblePath(770, 220, 270, 130, 21)} />
                    <path data-d="1" className="ff-bubble" d={bubblePath(200, 405, 230, 112, 31)} />
                    <path data-loop="1" data-d="2" className="ink orange" style={cssVars({ "--loop": "5s", "--loop-delay": "0s" })} d={arc(200)} />
                    <path data-loop="1" data-d="3" className="ink orange" style={cssVars({ "--loop": "5s", "--loop-delay": "0.5s" })} d={arc(240)} />
                    <path data-loop="1" data-d="4" className="ink orange" style={cssVars({ "--loop": "5s", "--loop-delay": "1s" })} d={arc(280)} />
                    <text className="hand" x="770" y="232" textAnchor="middle">
                      say it out loud
                    </text>
                    <text className="hand" x="200" y="416" textAnchor="middle">
                      what do you think?
                    </text>
                  </svg>
                  <span className="note" style={{ left: "67%", top: "36%" }}>
                    <span>your voice, sharpened</span>
                  </span>
                </div>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
