/* ==========================================================================
   SKETCH DRAW ENGINE
   Makes inline SVG strokes appear as if they are being drawn.

   Markup contract (inside any inline svg):
     <path data-d="2" />  stroke drawn in order 2 (staggered by 110ms)
     <path data-f="3" />  filled shape faded in after the strokes
   A stroke stays hidden until it has been measured, then is revealed by a
   stroke-dashoffset transition once an ancestor gets .is-visible (scroll
   reveal) or .is-ready (hero entrance).
   ========================================================================== */

export const DRAW_STEP_MS = 110;

function orderOf(el: Element): number {
  const raw = el.getAttribute("data-d") || el.getAttribute("data-f") || "0";
  const value = Number(raw);
  return Number.isFinite(value) ? value : 0;
}

function lengthOf(el: SVGGeometryElement): number {
  try {
    return el.getTotalLength();
  } catch (error) {
    return 0;
  }
}

export function prepareSketches(): void {
  const nodes = document.querySelectorAll<SVGGeometryElement>("svg [data-d], svg [data-f]");
  nodes.forEach((el) => {
    if (el.dataset.sketchReady) return;
    el.dataset.sketchReady = "1";
    const order = orderOf(el);
    if (el.hasAttribute("data-d")) {
      const length = lengthOf(el);
      el.style.setProperty("--l", length > 0 ? String(length.toFixed(1)) : "none");
      el.style.setProperty("--dd", String(order * DRAW_STEP_MS) + "ms");
    } else {
      el.style.setProperty("--dd", String(order * DRAW_STEP_MS + 320) + "ms");
    }
    el.style.visibility = "visible";
  });
}
