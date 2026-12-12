import peopleImg from "../assets/people.webp";
import { communityBlocks, links } from "../config";
import { sketchCurve, sketchEllipse, sketchLine } from "../lib/sketchShapes";
import { Arrow, SmartLink, cssVars } from "./ui";
import { BlockIcon } from "./Illustrations";

/* Labels and arrows in illustration coordinates (1280 × 720) */
const NOTES = (
  <>
    <path data-d="0" className="ink orange" d={sketchEllipse(415, 262, 42, 32, 5, 0.04)} />
    <path data-d="1" className="ink" d={sketchCurve([[385, 92], [400, 150], [412, 218]], 6, 1.5)} />
    <path data-d="2" className="ink" d={sketchLine(412, 218, 404, 210, 7, 0.3)} />
    <path data-d="2" className="ink" d={sketchLine(412, 218, 419, 209, 8, 0.3)} />
    <path data-d="3" className="ink" d={sketchCurve([[600, 66], [640, 150], [684, 228]], 9, 1.5)} />
    <path data-d="4" className="ink" d={sketchLine(684, 228, 678, 218, 10, 0.3)} />
    <path data-d="4" className="ink" d={sketchLine(684, 228, 690, 218, 11, 0.3)} />
    <path data-d="5" className="ink dashed" d={sketchCurve([[820, 96], [810, 170], [802, 242]], 12, 1.5)} />
    <path data-d="6" className="ink" d={sketchCurve([[1040, 92], [1060, 230], [1058, 392]], 13, 1.5)} />
    <path data-d="7" className="ink" d={sketchLine(1058, 392, 1051, 383, 14, 0.3)} />
    <path data-d="7" className="ink" d={sketchLine(1058, 392, 1065, 383, 15, 0.3)} />
    <path data-d="8" className="ink orange" d={sketchEllipse(1062, 430, 60, 70, 16, 0.04)} />
    <path data-d="9" className="ink" d="M110 70v24M98 82h24" />
  </>
);

export default function Community(): React.JSX.Element {
  return (
    <section id="community" className="section community" aria-labelledby="community-title">
      <div className="container">
        <svg className="ink-divider" viewBox="0 0 1200 12" preserveAspectRatio="none" aria-hidden="true" focusable="false" data-reveal="fade">
          <path data-d="0" d="M2 6C100 3 200 9 300 6S500 3 600 6S800 9 900 5S1100 7 1198 4" />
        </svg>

        <div className="community-head">
          <div>
            <p className="eyebrow" data-reveal="fade">
              People make the difference
            </p>
            <h2 id="community-title" className="display" data-reveal style={cssVars({ "--d": "100ms" })}>
              Built around people. <em>Driven by possibilities.</em>
            </h2>
          </div>
          <p className="lede" data-reveal style={cssVars({ "--d": "200ms" })}>
            We believe the best experiences are built with people, not just for them. Forge Digital creates space for
            curious minds — learners, creators, thinkers and professionals — to practise together, share perspectives
            and grow with each other.
          </p>
        </div>

        <div className="frieze" data-reveal="wipe" role="img" aria-label="Ink illustration of five people in conversation, connected by dotted lines">
          <div className="wipe">
            <div className="frieze-img">
              <img src={peopleImg} alt="" width={1280} height={720} loading="lazy" decoding="async" />
            </div>
            <div className="notes" aria-hidden="true">
              <svg viewBox="0 0 1280 720" focusable="false">
                {NOTES}
              </svg>
              <span className="note" style={{ left: "28%", top: "7%" }}>
                <span>share</span>
              </span>
              <span className="note" style={{ left: "45.5%", top: "4%" }}>
                <span>speak</span>
              </span>
              <span className="note" style={{ left: "63%", top: "7.5%" }}>
                <span>listen</span>
              </span>
              <span className="note" style={{ left: "80.5%", top: "7%" }}>
                <span>belong</span>
              </span>
            </div>
          </div>
        </div>

        <ul className="blocks">
          {communityBlocks.map((block, index) => (
            <li key={block.title} className="block" data-reveal style={cssVars({ "--d": `${index * 90}ms` })}>
              <BlockIcon index={index} />
              <h3>{block.title}</h3>
              <p>{block.text}</p>
            </li>
          ))}
        </ul>

        <div className="community-cta" data-reveal="fade" style={cssVars({ "--d": "200ms" })}>
          <SmartLink className="btn btn-dark" href={links.joinCommunity} fallback="#pricing">
            Become part of the community <Arrow />
          </SmartLink>
        </div>
      </div>
    </section>
  );
}
