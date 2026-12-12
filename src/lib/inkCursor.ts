/* ==========================================================================
   INK CURSOR (desktop only)
   The native cursor stays exactly where it is. Alongside it we add a small
   ink dot, a hand-drawn ring that follows with a little lag, and a
   short-lived ink trail. Everything is pointer-events: none, so it can
   never get in the way of links, buttons or text selection.
   ========================================================================== */
import { hasFinePointer, prefersReducedMotion } from "./motion";
import { sketchEllipse } from "./sketchShapes";
import { subscribeFrame } from "./ticker";

const TRAIL_LIFE = 420; // ms a trail point stays visible
const TRAIL_WIDTH = 1.7;

export function startInkCursor(): () => void {
  if (!hasFinePointer() || prefersReducedMotion()) return () => {};

  const dot = document.createElement("span");
  dot.className = "ink-dot";
  const ring = document.createElement("span");
  ring.className = "ink-ring";
  ring.innerHTML = `<svg viewBox="0 0 40 40" aria-hidden="true" focusable="false"><path d="${sketchEllipse(20, 20, 17, 16, 11, 0.04)}"/></svg>`;
  const canvas = document.createElement("canvas");
  canvas.className = "ink-trail";
  canvas.setAttribute("aria-hidden", "true");
  document.body.append(canvas, ring, dot);

  const ctx = canvas.getContext("2d");
  let width = 0;
  let height = 0;
  let dpr = 1;
  const resize = () => {
    dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
  };
  resize();

  let shown = false;
  let x = -100;
  let y = -100;
  let ringX = x;
  let ringY = y;
  let ringScale = 1;
  let points: Array<[number, number, number]> = [];
  let stop = () => {};
  let running = false;

  const frame = (now: number) => {
    /* trail */
    points = points.filter((point) => now - point[2] < TRAIL_LIFE);
    if (ctx) {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.lineWidth = TRAIL_WIDTH;
      const dark = document.body.classList.contains("on-dark");
      for (let i = 1; i < points.length; i++) {
        const age = (now - points[i][2]) / TRAIL_LIFE;
        ctx.strokeStyle = dark ? `rgba(245,240,230,${(1 - age) * 0.4})` : `rgba(32,32,29,${(1 - age) * 0.34})`;
        ctx.beginPath();
        ctx.moveTo(points[i - 1][0], points[i - 1][1]);
        ctx.lineTo(points[i][0], points[i][1]);
        ctx.stroke();
      }
    }
    /* ring follows with a little lag */
    ringX += (x - ringX) * 0.2;
    ringY += (y - ringY) * 0.2;
    ringScale += ((ring.classList.contains("is-hover") ? 1.55 : 1) - ringScale) * 0.18;
    ring.style.transform = `translate3d(${ringX.toFixed(1)}px, ${ringY.toFixed(1)}px, 0) scale(${ringScale.toFixed(3)})`;
    const settled = points.length === 0 && Math.abs(x - ringX) < 0.2 && Math.abs(y - ringY) < 0.2;
    if (settled) {
      running = false;
      stop();
    }
  };
  const wake = () => {
    if (running) return;
    running = true;
    stop = subscribeFrame(frame);
  };

  const onMove = (event: PointerEvent) => {
    if (event.pointerType && event.pointerType !== "mouse" && event.pointerType !== "pen") return;
    x = event.clientX;
    y = event.clientY;
    dot.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    if (!shown) {
      shown = true;
      ringX = x;
      ringY = y;
      document.body.classList.add("has-ink-cursor");
    }
    const last = points[points.length - 1];
    if (!last || Math.hypot(last[0] - x, last[1] - y) > 1.5) points.push([x, y, performance.now()]);
    if (points.length > 48) points = points.slice(-48);
    wake();
  };
  const onOver = (event: PointerEvent) => {
    const target = event.target as Element | null;
    const interactive = !!target?.closest?.("a, button, [data-tilt], [data-tip], summary, label, input");
    ring.classList.toggle("is-hover", interactive);
    document.body.classList.toggle("on-dark", !!target?.closest?.(".ink-dark"));
    wake();
  };
  const onLeave = () => {
    shown = false;
    document.body.classList.remove("has-ink-cursor");
    points = [];
  };

  document.addEventListener("pointermove", onMove, { passive: true });
  document.addEventListener("pointerover", onOver, { passive: true });
  document.documentElement.addEventListener("mouseleave", onLeave);
  window.addEventListener("resize", resize);

  return () => {
    stop();
    document.removeEventListener("pointermove", onMove);
    document.removeEventListener("pointerover", onOver);
    document.documentElement.removeEventListener("mouseleave", onLeave);
    window.removeEventListener("resize", resize);
    dot.remove();
    ring.remove();
    canvas.remove();
    document.body.classList.remove("has-ink-cursor");
  };
}
