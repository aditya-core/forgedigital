import { Component, useEffect, type ErrorInfo, type ReactNode } from "react";
import { startInkCursor } from "./lib/inkCursor";
import { useHatchScrub, useInteractions, useInViewPause, useParallax, useReveal, useScrollProgress, useSmoothAnchors } from "./hooks/useMotion";
import { useTooltips } from "./hooks/useTooltips";
import Header from "./components/Header";
import ThemeToggle from "./components/ThemeToggle";
import Hero from "./components/Hero";
import About from "./components/About";
import Community from "./components/Community";
import Products from "./components/Products";
import Pricing from "./components/Pricing";
import Philosophy from "./components/Philosophy";
import Footer from "./components/Footer";
import { BackToTop, ToastHost } from "./components/Widgets";

class ErrorBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError(): { failed: boolean } {
    return { failed: true };
  }
  componentDidCatch(error: Error, info: ErrorInfo): void {
    console.error("Forge Digital UI error:", error, info);
  }
  render(): ReactNode {
    if (!this.state.failed) return this.props.children;
    return (
      <div
        role="alert"
        style={{
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: "20px",
          padding: "24px",
          textAlign: "center",
          background: "#F5F0E6",
          color: "#20201D",
          fontFamily: "system-ui, sans-serif",
        }}
      >
        <p style={{ color: "#B5401D", letterSpacing: "0.18em", textTransform: "uppercase", fontSize: 12, fontWeight: 700 }}>Something went wrong</p>
        <h1 style={{ fontSize: 36, fontWeight: 400, fontFamily: "Georgia, serif" }}>This page could not be displayed.</h1>
        <button
          type="button"
          onClick={() => window.location.reload()}
          style={{
            padding: "14px 28px",
            borderRadius: 999,
            background: "#20201D",
            color: "#FAF7F0",
            font: "600 15px system-ui, sans-serif",
            cursor: "pointer",
          }}
        >
          Reload page
        </button>
      </div>
    );
  }
}

export default function App(): React.JSX.Element {
  useSmoothAnchors();
  useReveal();
  useHatchScrub();
  useParallax();
  useInteractions();
  useScrollProgress();
  useInViewPause();
  useTooltips();

  useEffect(() => {
    const loaded = requestAnimationFrame(() => document.documentElement.classList.add("is-loaded"));
    const stopCursor = startInkCursor();
    return () => {
      cancelAnimationFrame(loaded);
      document.documentElement.classList.remove("is-loaded");
      stopCursor();
    };
  }, []);

  return (
    <ErrorBoundary>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header />
      <ThemeToggle />
      <main id="main">
        <Hero />
        <About />
        <Community />
        <Products />
        <Pricing />
        <Philosophy />
      </main>
      <Footer />
      <BackToTop />
      <ToastHost />
      <svg className="progress" viewBox="0 0 1200 5" preserveAspectRatio="none" aria-hidden="true" focusable="false">
        <path pathLength={1} d="M2 3C100 1.5 200 4 300 2.5S500 1 600 3S800 4.5 900 2S1100 3.5 1198 2" />
      </svg>
    </ErrorBoundary>
  );
}
