import { useMemo, useRef } from "react";
import mountainsImg from "../assets/mountains.webp";
import { quote } from "../config";
import { useQuoteScrub } from "../hooks/useMotion";
import { sketchLine, sketchUnderline } from "../lib/sketchShapes";
import { Fragment } from "react";
import { Tear, cssVars } from "./ui";

type Word = { text: string; mark: boolean };

export default function Philosophy(): React.JSX.Element {
  const ref = useRef<HTMLElement>(null);
  const words = useMemo<Word[]>(
    () =>
      quote.segments.flatMap((segment) =>
        segment.text
          .split(/\s+/)
          .filter(Boolean)
          .map((text) => ({ text, mark: !!segment.mark })),
      ),
    [],
  );
  useQuoteScrub(ref, words.length);

  return (
    <section ref={ref} id="philosophy" className="philosophy ink-dark" aria-labelledby="philosophy-title" style={cssVars({ "--q": 0 })}>
      <Tear color="var(--ink)" variant="mountain" />
      <div className="philosophy-img" aria-hidden="true">
        <img src={mountainsImg} alt="" width={1280} height={720} loading="lazy" decoding="async" />
      </div>

      <div className="container">
        <p id="philosophy-title" className="eyebrow" data-reveal="fade">
          The Forge philosophy
        </p>

        <figure className="quote" data-reveal="fade">
          <div className="quote-frame" aria-hidden="true">
            <svg viewBox="0 0 900 300" preserveAspectRatio="none" focusable="false">
              <path data-d="0" d={sketchLine(12, 10, 888, 10, 61, 1.2)} vectorEffect="non-scaling-stroke" />
              <path data-d="1" d={sketchLine(870, 10, 870, 296, 62, 1.2)} vectorEffect="non-scaling-stroke" />
              <path data-d="2" d={sketchLine(888, 296, 12, 296, 63, 1.2)} vectorEffect="non-scaling-stroke" />
              <path data-d="3" d={sketchLine(30, 296, 30, 10, 64, 1.2)} vectorEffect="non-scaling-stroke" />
            </svg>
          </div>
          <span className="quote-mark" aria-hidden="true">
            “
          </span>
          <blockquote>
            <span className="sr-only">Great ideas mean little until you find the courage and clarity to express them.</span>
            <span aria-hidden="true">
              {words.map((word, index) => (
                <Fragment key={index}>
                  <span className={word.mark ? "w m" : "w"} style={cssVars({ "--i": index })}>
                    {word.text}
                    {word.mark && (
                      <svg viewBox="0 0 100 10" preserveAspectRatio="none" focusable="false">
                        <path data-d={index} d={sketchUnderline(2, 5, 96, index + 3, 2.5)} />
                      </svg>
                    )}
                  </span>{" "}
                </Fragment>
              ))}
            </span>
          </blockquote>
          <span className="quote-mark is-end" aria-hidden="true">
            ”
          </span>
        </figure>

        <p className="quote-attr" data-reveal="fade">
          A little imagination. A lot of possibility.
        </p>
      </div>
    </section>
  );
}
