import { useEffect, useState, type RefObject } from "react";
import { hasFinePointer, prefersReducedMotion, scrollToElement } from "../lib/motion";
import { prepareSketches } from "../lib/sketch";

const reduced = (): boolean => prefersReducedMotion();

/* --------------------------------------------------- Scroll reveal + sketching
   One IntersectionObserver drives everything: sections fade/slide in, and the
   SVG strokes inside them are drawn via the sketch engine. */
export function useReveal(): void {
  useEffect(() => {
    prepareSketches();
    const elements = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    if (reduced() || !("IntersectionObserver" in window)) {
      elements.forEach((el) => el.classList.add("is-visible"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.15, rootMargin: "0px 0px -6% 0px" },
    );
    elements.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

/* ---------------------------------------------- Scroll-scrubbed hatching reveal
   [data-hatch] elements are uncovered by widening diagonal "pencil" strokes
   as they travel up the viewport — like a drawing being shaded in. */
export function useHatchScrub(): void {
  useEffect(() => {
    const elements = Array.from(document.querySelectorAll<HTMLElement>("[data-hatch]"));
    if (!elements.length || reduced()) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const vh = window.innerHeight;
      for (const el of elements) {
        const rect = el.parentElement ? el.parentElement.getBoundingClientRect() : el.getBoundingClientRect();
        if (rect.bottom < -100 || rect.top > vh + 100) continue;
        const max = Number(el.dataset.hatch) || 16;
        const p = Math.min(1, Math.max(0, (vh * 0.95 - rect.top) / (vh * 0.55)));
        const eased = 1 - Math.pow(1 - p, 2);
        el.style.setProperty("--hatch", `${(eased * max).toFixed(2)}px`);
      }
    };
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);
}

/* ---------------------------------------------------------------- Parallax */
export function useParallax(): void {
  useEffect(() => {
    if (reduced() || !hasFinePointer()) return;
    const elements = Array.from(document.querySelectorAll<HTMLElement>("[data-parallax]"));
    if (!elements.length) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const vh = window.innerHeight;
      for (const el of elements) {
        const host = el.parentElement;
        if (!host) continue;
        const rect = host.getBoundingClientRect();
        if (rect.bottom < -200 || rect.top > vh + 200) continue;
        const speed = parseFloat(el.dataset.parallax || "0.1");
        const offset = (rect.top + rect.height / 2 - vh / 2) * -speed;
        el.style.setProperty("--py", `${offset.toFixed(1)}px`);
      }
    };
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);
}

/* --------------------------------------------------------- Card tilt (desktop) */
export function useInteractions(): void {
  useEffect(() => {
    if (reduced() || !hasFinePointer()) return;
    let raf = 0;
    let last: PointerEvent | null = null;
    const apply = () => {
      raf = 0;
      const e = last;
      const card = (e?.target as Element | null)?.closest?.<HTMLElement>("[data-tilt]");
      if (!e || !card) return;
      const r = card.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5;
      const py = (e.clientY - r.top) / r.height - 0.5;
      const max = parseFloat(card.dataset.tilt || "3");
      card.style.setProperty("--rx", `${(-py * max).toFixed(2)}deg`);
      card.style.setProperty("--ry", `${(px * max).toFixed(2)}deg`);
    };
    const onMove = (e: PointerEvent) => {
      if (!(e.target as Element | null)?.closest?.("[data-tilt]")) return;
      last = e;
      if (!raf) raf = requestAnimationFrame(apply);
    };
    const onLeave = (e: PointerEvent) => {
      const card = (e.target as Element | null)?.closest?.<HTMLElement>("[data-tilt]");
      const related = e.relatedTarget as Node | null;
      if (!card || (related && card.contains(related))) return;
      card.style.removeProperty("--rx");
      card.style.removeProperty("--ry");
    };
    document.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerout", onLeave);
    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerout", onLeave);
    };
  }, []);
}

/* ------------------------------------------------------ In-page anchor scroll */
export function useSmoothAnchors(): void {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const anchor = (e.target as Element | null)?.closest?.("a[href]");
      const href = anchor?.getAttribute("href") ?? "";
      if (!href.startsWith("#") || href.length < 2) return;
      const target = document.getElementById(decodeURIComponent(href.slice(1)));
      if (!target) return;
      e.preventDefault();
      scrollToElement(target);
      history.replaceState(null, "", href);
      if (!target.hasAttribute("tabindex")) target.setAttribute("tabindex", "-1");
      target.focus({ preventScroll: true });
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);
}

/* --------------------------------------------------- Header + progress helpers */
export function useScrolled(threshold = 12): boolean {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    let raf = 0;
    const check = () => {
      raf = 0;
      setScrolled(window.scrollY > threshold);
    };
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(check);
    };
    check();
    window.addEventListener("scroll", schedule, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", schedule);
    };
  }, [threshold]);
  return scrolled;
}

/* Drives the hand-drawn progress line at the very top of the page. */
export function useScrollProgress(): void {
  useEffect(() => {
    if (reduced()) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      document.documentElement.style.setProperty("--progress", p.toFixed(4));
    };
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);
}

export function useActiveSection(ids: readonly string[]): string | null {
  const [active, setActive] = useState<string | null>(null);
  useEffect(() => {
    const elements = ids.map((id) => document.getElementById(id)).filter((el): el is HTMLElement => !!el);
    if (!elements.length || !("IntersectionObserver" in window)) return;
    let raf = 0;
    const compute = () => {
      raf = 0;
      const vh = window.innerHeight;
      const bandTop = vh * 0.3;
      const bandBottom = vh * 0.6;
      let current: string | null = null;
      for (const el of elements) {
        const rect = el.getBoundingClientRect();
        if (rect.top <= bandBottom && rect.bottom >= bandTop) current = el.id;
      }
      setActive((previous) => (previous === current ? previous : current));
    };
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(compute);
    };
    const io = new IntersectionObserver(schedule, { rootMargin: "-30% 0px -40% 0px", threshold: 0 });
    elements.forEach((el) => io.observe(el));
    window.addEventListener("resize", schedule);
    compute();
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener("resize", schedule);
    };
  }, [ids]);
  return active;
}

/* ------------------------------------------------ Pause ambient loops off-screen */
export function useInViewPause(): void {
  useEffect(() => {
    const elements = Array.from(document.querySelectorAll<HTMLElement>("[data-pause]"));
    if (!elements.length || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) entry.target.classList.toggle("is-inview", entry.isIntersecting);
      },
      { rootMargin: "10% 0px" },
    );
    elements.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

/* ---------------------------------------------- Scroll-scrubbed quote reveal */
export function useQuoteScrub(ref: RefObject<HTMLElement | null>, words: number): void {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (reduced()) {
      el.style.setProperty("--q", "999");
      return;
    }
    let raf = 0;
    const update = () => {
      raf = 0;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const p = Math.min(1, Math.max(0, (vh * 0.9 - rect.top) / (vh * 0.65)));
      el.style.setProperty("--q", (p * (words + 1)).toFixed(3));
    };
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [ref, words]);
}
