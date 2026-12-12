import headImg from "../assets/head.webp";
import { principles } from "../config";
import { sketchCurve, sketchEllipse, sketchLine } from "../lib/sketchShapes";
import { Arrow, Tear, Underline, cssVars } from "./ui";
import { PrincipleIcon } from "./Illustrations";

export default function About(): React.JSX.Element {
  return (
    <section id="about" className="section about" aria-labelledby="about-title">
      <Tear color="var(--paper)" variant="rough" />
      <div className="container">
        <div className="about-grid">
          <div
            className="about-art"
            data-reveal="fade"
            role="img"
            aria-label="Ink illustration of a classical sculpture wearing an orange blindfold, surrounded by a light bulb, a ringed planet and geometric paper shapes"
          >
            <div className="about-art-img" data-hatch="16">
              <img src={headImg} alt="" width={1024} height={1024} loading="lazy" decoding="async" />
            </div>
            <div className="notes" aria-hidden="true">
              <svg viewBox="0 0 1024 1024" focusable="false">
                <path data-d="0" className="ink orange" d={sketchEllipse(876, 132, 96, 74, 5, 0.03, -0.3)} />
                <path data-d="1" className="ink" d={sketchCurve([[712, 58], [752, 36], [800, 46]], 6, 1.5)} />
                <path data-d="2" className="ink" d={sketchLine(800, 46, 790, 40, 7, 0.3)} />
                <path data-d="2" className="ink" d={sketchLine(800, 46, 789, 54, 8, 0.3)} />
                <path data-d="3" className="ink dashed" d={sketchCurve([[668, 450], [712, 492], [770, 524]], 9, 1.2)} />
                <path data-d="4" className="ink orange" d={sketchEllipse(815, 842, 160, 100, 10, 0.03)} />
                <path data-d="5" className="ink" d={sketchCurve([[590, 905], [620, 880], [648, 872]], 11, 1.2)} />
                <path data-d="6" className="ink" d="M70 70v26M57 83h26" />
              </svg>
              <span className="note" style={{ left: "60%", top: "2%" }}>
                <span>what if?</span>
              </span>
              <span className="note" style={{ left: "76%", top: "50.5%" }}>
                <span>see differently</span>
              </span>
              <span className="note" style={{ left: "40%", top: "86%" }}>
                <span>keep exploring</span>
              </span>
            </div>
          </div>

          <div className="about-copy">
            <p className="eyebrow" data-reveal="fade">
              Beyond the ordinary
            </p>
            <h2 id="about-title" className="display" data-reveal style={cssVars({ "--d": "100ms" })}>
              We don't just build products.{" "}
              <em className="u-draw">
                <Underline seed={4} order={1} />
                We build possibilities.
              </em>
            </h2>
            <p className="lede" data-reveal style={cssVars({ "--d": "200ms" })}>
              Forge Digital is an independent digital studio exploring the intersection of technology, creativity and
              human potential. We turn ideas into meaningful digital experiences, products and communities.
            </p>
            <div data-reveal="fade" style={cssVars({ "--d": "300ms" })}>
              <a className="btn btn-text" href="#projects">
                Learn more <Arrow />
              </a>
            </div>
          </div>
        </div>

        <ol className="principles">
          {principles.map((principle, index) => (
            <li key={principle.number} className="principle" data-reveal style={cssVars({ "--d": `${index * 140}ms` })}>
              <PrincipleIcon index={index} />
              <span className="num" aria-hidden="true">
                {principle.number}
              </span>
              <h3>{principle.title}</h3>
              <p>{principle.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
