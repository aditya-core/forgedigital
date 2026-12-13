import { useEffect, useRef, useState } from "react";
import { links, site, socials } from "../config";
import { useScrolled } from "../hooks/useMotion";
import { cx, SmartLink, Tear } from "./ui";
import Logo from "./Logo";
import { IconInstagram, IconLinkedIn, IconX, IconYouTube } from "./Icons";

const SOCIAL_ICONS: Record<string, React.JSX.Element> = {
  instagram: <IconInstagram />,
  linkedin: <IconLinkedIn />,
  x: <IconX />,
  youtube: <IconYouTube />,
};

function SocialLinks(): React.JSX.Element {
  return (
    <ul className="socials" aria-label="Social media">
      {socials.map((social) => (
        <li key={social.id}>
          <SmartLink className="social-link" href={social.url} ariaLabel={social.label} notice={`${social.label} profile — link coming soon.`}>
            {SOCIAL_ICONS[social.id]}
          </SmartLink>
        </li>
      ))}
    </ul>
  );
}

export default function Header(): React.JSX.Element {
  const scrolled = useScrolled(12);
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const close = () => setOpen(false);

  useEffect(() => {
    if (open) menuRef.current?.querySelector<HTMLElement>("a, button")?.focus({ preventScroll: true });
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const { body, documentElement } = document;
    const previousOverflow = body.style.overflow;
    const previousPadding = body.style.paddingRight;
    const gap = window.innerWidth - documentElement.clientWidth;
    body.style.overflow = "hidden";
    if (gap > 0) {
      body.style.paddingRight = `${gap}px`;
      documentElement.style.setProperty("--sb", `${gap}px`);
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => {
      body.style.overflow = previousOverflow;
      body.style.paddingRight = previousPadding;
      documentElement.style.removeProperty("--sb");
      document.removeEventListener("keydown", onKeyDown);
      toggleRef.current?.focus({ preventScroll: true });
    };
  }, [open]);

  return (
    <>
      <header className={cx("site-header", scrolled && "is-scrolled")} id="top">
        <div className="header-inner">
          <div className="header-left">
            <SocialLinks />
            <button
              ref={toggleRef}
              type="button"
              className="menu-toggle"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((value) => !value)}
            >
              <svg viewBox="0 0 22 18" aria-hidden="true" focusable="false">
                <path d="M2 3.5C7 2.5 15 3.5 20 3" />
                <path d="M2.5 9h17" />
                <path d="M3 14.5c5 1 13-1 17-.5" />
              </svg>
            </button>
          </div>

          <a className="logo" href="#top" aria-label={`${site.name} — home`}>
            <Logo />
          </a>

          <div className="header-right">
            <div className="header-actions">
              <SmartLink className="btn btn-sm btn-dark" href={links.joinCommunity} fallback="#pricing">
                Join Us
              </SmartLink>
              <a className="btn btn-sm btn-travel btn-focusforge" href={links.focusForge}>
                Focusforge <ArrowSmall />
              </a>
            </div>
            <SmartLink className="btn btn-sm btn-dark header-join" href={links.joinCommunity} fallback="#pricing">
              Join Us
            </SmartLink>
          </div>
        </div>
      </header>

      <div ref={menuRef} id="mobile-menu" className={cx("menu-panel", open && "is-open")} role="dialog" aria-modal="true" aria-label="Site menu" inert={!open}>
        <div className="menu-actions" style={{ "--i": 0 } as React.CSSProperties}>
          <SmartLink className="btn btn-dark btn-block" href={links.joinCommunity} fallback="#pricing" onClick={close}>
            Join Us
          </SmartLink>
          <a className="btn btn-line btn-block btn-focusforge" href={links.focusForge} onClick={close}>
            Focusforge
          </a>
        </div>
        <div className="menu-socials" style={{ "--i": 1 } as React.CSSProperties}>
          <SocialLinks />
        </div>
        <p className="menu-foot" style={{ "--i": 2 } as React.CSSProperties}>
          {site.motto}
        </p>
        <Tear className="menu-tear" color="var(--ivory)" variant="rough" flip />
      </div>
    </>
  );
}

function ArrowSmall(): React.JSX.Element {
  return (
    <svg className="arrow" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M7 17L17 7" />
      <path d="M9 7h8v8" />
    </svg>
  );
}
