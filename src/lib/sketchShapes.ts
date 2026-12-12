/* ==========================================================================
   SKETCH SHAPES
   Small generators for hand-drawn geometry. Each uses a seeded random
   function, so every "stroke" is a little imperfect yet identical on
   every render — the same wobbly line each time, like a practiced hand.
   ========================================================================== */

export function createRng(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const f = (n: number): number => Math.round(n * 10) / 10;
type Point = [number, number];

/** Smooth curve through points (Catmull-Rom converted to cubic Béziers). */
function smoothPath(points: Point[], closed: boolean): string {
  const n = points.length;
  if (n < 2) return "";
  const at = (i: number): Point => (closed ? points[(i + n) % n] : points[Math.min(n - 1, Math.max(0, i))]);
  let d = `M${f(points[0][0])} ${f(points[0][1])}`;
  const count = closed ? n : n - 1;
  for (let i = 0; i < count; i++) {
    const p0 = at(i - 1);
    const p1 = at(i);
    const p2 = at(i + 1);
    const p3 = at(i + 2);
    d += ` C${f(p1[0] + (p2[0] - p0[0]) / 6)} ${f(p1[1] + (p2[1] - p0[1]) / 6)} ${f(p2[0] - (p3[0] - p1[0]) / 6)} ${f(
      p2[1] - (p3[1] - p1[1]) / 6,
    )} ${f(p2[0])} ${f(p2[1])}`;
  }
  return d;
}

/** A straight line drawn in a few slightly off strokes. */
export function sketchLine(x1: number, y1: number, x2: number, y2: number, seed = 1, wobble = 1): string {
  const random = createRng(seed);
  const steps = 4;
  const dx = x2 - x1;
  const dy = y2 - y1;
  const length = Math.hypot(dx, dy) || 1;
  const nx = -dy / length;
  const ny = dx / length;
  let d = `M${f(x1)} ${f(y1)}`;
  for (let i = 1; i <= steps; i++) {
    const t = i / steps;
    const offset = i === steps ? 0 : (random() - 0.5) * 2 * wobble;
    d += ` L${f(x1 + dx * t + nx * offset)} ${f(y1 + dy * t + ny * offset)}`;
  }
  return d;
}

/** A loose curve through a few points. */
export function sketchCurve(points: Point[], seed = 1, wobble = 1.5): string {
  const random = createRng(seed);
  return smoothPath(
    points.map(([x, y]) => [x + (random() - 0.5) * 2 * wobble, y + (random() - 0.5) * 2 * wobble]),
    false,
  );
}

/** A circle drawn by hand: slightly uneven, with a small overshoot where the stroke meets its start. */
export function sketchEllipse(cx: number, cy: number, rx: number, ry: number, seed = 1, wobble = 0.035, tilt = 0): string {
  const random = createRng(seed);
  const points: Point[] = [];
  const steps = 9;
  const total = Math.PI * 2 + 0.4;
  const cos = Math.cos(tilt);
  const sin = Math.sin(tilt);
  for (let i = 0; i <= steps; i++) {
    const angle = (i / steps) * total - Math.PI / 2 + 0.2;
    const jitter = 1 + (random() - 0.5) * 2 * wobble;
    const x = Math.cos(angle) * rx * jitter;
    const y = Math.sin(angle) * ry * jitter;
    points.push([cx + x * cos - y * sin, cy + x * sin + y * cos]);
  }
  return smoothPath(points, false);
}

/** A rectangle sketched in four strokes that cross a little at the corners. */
export function sketchRect(x: number, y: number, w: number, h: number, seed = 1, over = 3): string {
  const random = createRng(seed);
  const j = () => (random() - 0.5) * 1.6;
  return [
    sketchLine(x - over + j(), y + j(), x + w + over + j(), y + j(), seed * 7 + 1),
    sketchLine(x + w + j(), y - over + j(), x + w + j(), y + h + over + j(), seed * 7 + 2),
    sketchLine(x + w + over + j(), y + h + j(), x - over + j(), y + h + j(), seed * 7 + 3),
    sketchLine(x + j(), y + h + over + j(), x + j(), y - over + j(), seed * 7 + 4),
  ].join(" ");
}

/** A check mark in two quick strokes. */
export function sketchCheck(x: number, y: number, size = 16, seed = 1): string {
  return [
    sketchLine(x, y + size * 0.58, x + size * 0.38, y + size, seed, 0.35),
    sketchLine(x + size * 0.36, y + size, x + size, y + size * 0.02, seed + 1, 0.45),
  ].join(" ");
}

/** A loose underline that bows a little and lifts at the end. */
export function sketchUnderline(x: number, y: number, w: number, seed = 1, bow = 3): string {
  const random = createRng(seed);
  const lift = w * 0.04;
  return `M${f(x)} ${f(y + (random() - 0.5) * 1.5)} Q${f(x + w * 0.5)} ${f(y + bow)} ${f(x + w - lift)} ${f(
    y - bow * 0.35,
  )} Q${f(x + w - lift * 0.3)} ${f(y - bow * 0.5)} ${f(x + w)} ${f(y - bow * 0.2)}`;
}

/** An arrow: a line plus a two-stroke head. */
export function sketchArrow(x1: number, y1: number, x2: number, y2: number, seed = 1, head = 7): string[] {
  const angle = Math.atan2(y2 - y1, x2 - x1);
  const spread = 0.5;
  return [
    sketchLine(x1, y1, x2, y2, seed, 0.8),
    sketchLine(x2, y2, x2 - head * Math.cos(angle - spread), y2 - head * Math.sin(angle - spread), seed + 1, 0.2),
    sketchLine(x2, y2, x2 - head * Math.cos(angle + spread), y2 - head * Math.sin(angle + spread), seed + 2, 0.2),
  ];
}
