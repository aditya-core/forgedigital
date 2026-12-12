import booksImg from "../assets/books.webp";
import globeImg from "../assets/globe.webp";
import { links, membershipIncludes, pricingPlans, site, type PricingPlan } from "../config";
import { notify } from "../lib/notice";
import { sketchCheck } from "../lib/sketchShapes";
import { Arrow, SmartLink, cx } from "./ui";
import { CurvedArrow } from "./Illustrations";
import { IconGlobe, IconIndia } from "./Icons";

function JoinButton({ plan }: { plan: PricingPlan }): React.JSX.Element {
  const mailto = links.contactEmail ? `mailto:${links.contactEmail}?subject=${encodeURIComponent("Focus Forge membership")}` : "";
  return (
    <SmartLink
      className="btn btn-dark"
      href={links.joinCommunity}
      fallback={mailto}
      notice="Membership links are being finalised — please check back shortly."
    >
      Join Focus Forge <Arrow />
      <span className="sr-only">— {plan.name}</span>
    </SmartLink>
  );
}

export default function Pricing(): React.JSX.Element {
  return (
    <section id="pricing" className="section pricing" aria-labelledby="pricing-title">
      <div className="container">
        <div className="pricing-head">
          <p className="eyebrow" data-reveal="fade">
            Join the experience
          </p>
          <h2 id="pricing-title" className="display" data-reveal style={{ "--d": "100ms" } as React.CSSProperties}>
            Invest in the way you <em>express yourself.</em>
          </h2>
          <p className="lede" data-reveal style={{ "--d": "200ms" } as React.CSSProperties}>
            Focus Forge membership gives you a structured space to practise, participate and track your progress —
            wherever you are in the world.
          </p>
        </div>

        <div className="price-area" style={{ position: "relative" }}>
          <div className="price-deco price-deco-left" aria-hidden="true">
            <img src={booksImg} alt="" width={1024} height={1024} loading="lazy" decoding="async" />
          </div>
          <div className="price-deco price-deco-right" aria-hidden="true">
            <img src={globeImg} alt="" width={1024} height={1024} loading="lazy" decoding="async" />
          </div>
          <CurvedArrow />

          <ul className="price-grid">
            {pricingPlans.map((plan, index) => (
              <li key={plan.id} data-reveal={index === 0 ? "left" : "right"} style={{ "--d": `${index * 120}ms` } as React.CSSProperties}>
                <article className={cx("price-card", `tone-${plan.tone}`)} data-tilt="2" aria-labelledby={`plan-${plan.id}`}>
                  <h3 id={`plan-${plan.id}`} className="price-name">
                    {plan.id === "india" ? <IconIndia /> : <IconGlobe />}
                    {plan.name}
                  </h3>
                  <p className="price-region">{plan.region}</p>
                  <p className="price-row">
                    <span className="price-symbol">{plan.symbol}</span>
                    <span className="price-amount">{plan.price.toLocaleString("en-US")}</span>
                    <span className="price-period">/ {plan.period}</span>
                  </p>
                  <ul className="includes" aria-label="Membership includes">
                    {membershipIncludes.map((feature, featureIndex) => (
                      <li key={feature}>
                        <svg className="check" viewBox="0 0 20 20" aria-hidden="true" focusable="false">
                          <path data-d={featureIndex} d={sketchCheck(3, 3, 14, featureIndex + 2)} />
                        </svg>
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <JoinButton plan={plan} />
                </article>
              </li>
            ))}
          </ul>
        </div>

        <p className="pricing-foot" data-reveal="fade">
          Prices are shown in USD and INR and billed monthly. Questions?{" "}
          {links.contactEmail ? (
            <a href={`mailto:${links.contactEmail}`}>Get in touch</a>
          ) : (
            <button type="button" onClick={() => notify("Contact details are being finalised — please check back shortly.")}>
              Get in touch
            </button>
          )}
        </p>
      </div>
    </section>
  );
}

export const pricingSiteName = site.name;
