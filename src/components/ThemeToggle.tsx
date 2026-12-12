import { useEffect, useRef, useState } from "react";

export default function ThemeToggle(): React.JSX.Element {
  const [dark, setDark] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const pixelLayerRef = useRef<HTMLDivElement>(null);
  const pixelTimerRef = useRef<number | null>(null);
  const moonFlightRef = useRef<HTMLSpanElement>(null);
  const flightFrameRef = useRef<number | null>(null);
  const bounceFrameRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (pixelTimerRef.current !== null) window.clearTimeout(pixelTimerRef.current);
      if (flightFrameRef.current !== null) cancelAnimationFrame(flightFrameRef.current);
      if (bounceFrameRef.current !== null) cancelAnimationFrame(bounceFrameRef.current);
      pixelLayerRef.current?.remove();
      moonFlightRef.current?.remove();
    };
  }, []);

  function pixelate(oldColor: string): void {
    if (pixelTimerRef.current !== null) window.clearTimeout(pixelTimerRef.current);
    pixelLayerRef.current?.remove();

    const cellSize = 42;
    const columns = Math.ceil(window.innerWidth / cellSize);
    const rows = Math.ceil(window.innerHeight / cellSize);
    const maxDistance = Math.hypot(columns / 2, rows / 2);
    const layer = document.createElement("div");
    const cells = document.createDocumentFragment();

    layer.className = "theme-pixel-transition";
    layer.setAttribute("aria-hidden", "true");
    layer.style.setProperty("--pixel-columns", String(columns));
    layer.style.setProperty("--pixel-rows", String(rows));
    layer.style.setProperty("--pixel-color", oldColor);

    for (let row = 0; row < rows; row++) {
      for (let column = 0; column < columns; column++) {
        const cell = document.createElement("span");
        const distance = Math.hypot(column + 0.5 - columns / 2, row + 0.5 - rows / 2);
        const delay = (distance / maxDistance) * 0.55 + Math.random() * 0.16;
        cell.style.setProperty("--pixel-delay", `${delay.toFixed(2)}s`);
        cells.appendChild(cell);
      }
    }

    layer.appendChild(cells);
    document.body.appendChild(layer);
    pixelLayerRef.current = layer;
    pixelTimerRef.current = window.setTimeout(() => {
      if (pixelLayerRef.current === layer) {
        layer.remove();
        pixelLayerRef.current = null;
        pixelTimerRef.current = null;
      }
    }, 2200);
  }

  function flyMoon(nextDark: boolean): void {
    const button = buttonRef.current;
    const logoMark = document.querySelector<SVGElement>(".site-header .logo-mark");
    const moonIcon = button?.querySelector(".moon-icon");
    if (!button || !logoMark || !moonIcon) return;
    const activeButton = button;
    const activeLogoMark = logoMark;

    if (flightFrameRef.current !== null) cancelAnimationFrame(flightFrameRef.current);
    moonFlightRef.current?.remove();

    const source = (nextDark ? activeLogoMark : activeButton).getBoundingClientRect();
    const destination = (nextDark ? activeButton : activeLogoMark).getBoundingClientRect();
    const startX = source.left + source.width / 2;
    const startY = source.top + source.height / 2;
    const endX = destination.left + destination.width / 2;
    const distance = destination.top + destination.height / 2 - startY;
    const gravity = 1800;
    let y = 0;
    let velocity = nextDark ? 0 : -Math.sqrt(2 * gravity * Math.abs(distance));
    let progress = 0;
    let previousTime = performance.now();

    const flight = document.createElement("span");
    flight.className = "theme-moon-flight";
    flight.appendChild(moonIcon.cloneNode(true));
    document.body.appendChild(flight);
    moonFlightRef.current = flight;

    function finish(): void {
      flight.remove();
      moonFlightRef.current = null;
      flightFrameRef.current = null;
      if (!nextDark) {
        activeLogoMark.classList.add("is-lit");
        window.setTimeout(() => activeLogoMark.classList.remove("is-lit"), 850);
      }
    }

    function step(now: number): void {
      const elapsed = Math.min((now - previousTime) / 1000, 0.032);
      previousTime = now;
      y += velocity * elapsed + (gravity * elapsed * elapsed) / 2;
      velocity += gravity * elapsed;

      if (nextDark && y >= distance) {
        y = distance;
        velocity = -velocity * 0.24;
        if (velocity > -36) {
          flight.style.left = `${endX}px`;
          flight.style.top = `${destination.top + destination.height / 2}px`;
          finish();
          return;
        }
      } else if (!nextDark && (y <= distance || velocity >= 0)) {
        flight.style.left = `${endX}px`;
        flight.style.top = `${destination.top + destination.height / 2}px`;
        finish();
        return;
      }

      progress = Math.max(progress, Math.min(1, Math.max(0, distance ? y / distance : 1)));
      flight.style.left = `${startX + (endX - startX) * progress}px`;
      flight.style.top = `${startY + y}px`;
      flightFrameRef.current = requestAnimationFrame(step);
    }

    flight.style.left = `${startX}px`;
    flight.style.top = `${startY}px`;
    flightFrameRef.current = requestAnimationFrame(step);
  }

  function bounceButton(): void {
    const button = buttonRef.current;
    if (!button) return;
    const activeButton = button;
    if (bounceFrameRef.current !== null) cancelAnimationFrame(bounceFrameRef.current);

    let y = 0;
    let velocity = -560;
    let previousTime = performance.now();
    activeButton.classList.add("is-bouncing");

    function step(now: number): void {
      const elapsed = Math.min((now - previousTime) / 1000, 0.032);
      previousTime = now;
      y += velocity * elapsed + 900 * elapsed * elapsed;
      velocity += 1800 * elapsed;

      if (y >= 0) {
        y = 0;
        velocity = -velocity * 0.32;
        if (velocity > -36) {
          activeButton.style.removeProperty("--bounce-y");
          activeButton.classList.remove("is-bouncing");
          bounceFrameRef.current = null;
          return;
        }
      }

      activeButton.style.setProperty("--bounce-y", `${y.toFixed(2)}px`);
      bounceFrameRef.current = requestAnimationFrame(step);
    }

    bounceFrameRef.current = requestAnimationFrame(step);
  }

  function toggleTheme(): void {
    const nextDark = !dark;
    const oldColor = getComputedStyle(document.body).backgroundColor;
    document.body.classList.toggle("dark-mode", nextDark);
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", nextDark ? "#171A1D" : "#F5F0E6");
    document.querySelector<HTMLElement>(".hero-art")?.setAttribute(
      "aria-label",
      nextDark
        ? "Ink illustration of an explorer on a mountain looking towards a giant radio telescope beneath a crescent moon"
        : "Ink illustration of an explorer on a mountain looking towards a giant radio telescope beneath an orange sun",
    );
    setDark(nextDark);
    pixelate(oldColor);
    flyMoon(nextDark);
    bounceButton();
  }

  return (
    <button
      ref={buttonRef}
      className="theme-toggle"
      type="button"
      aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
      aria-pressed={dark}
      title={dark ? "Switch to light mode" : "Switch to dark mode"}
      onClick={toggleTheme}
    >
      <svg className="moon-icon" viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false">
        <path d="M19.2 15.1A8.2 8.2 0 0 1 8.9 4.8 8.4 8.4 0 1 0 19.2 15.1Z" fill="currentColor" />
        <path d="m17.7 3 .55 1.55L19.8 5l-1.55.55L17.7 7.1l-.55-1.55L15.6 5l1.55-.45L17.7 3Z" fill="currentColor" />
      </svg>
      <svg className="sun-icon" viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false">
        <circle cx="12" cy="12" r="4" fill="currentColor" />
        <path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
      </svg>
    </button>
  );
}
