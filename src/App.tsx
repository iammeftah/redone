import { useState, useEffect, useRef, useCallback } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Slide1 from "./components/slides/slide1";
import Slide2 from "./components/slides/slide2";
import Slide3 from "./components/slides/slide3";
import Slide4 from "./components/slides/slide4";
import Slide5 from "./components/slides/slide5";
import Slide6 from "./components/slides/slide6";
import Slide7 from "./components/slides/slide7";
import Slide8 from "./components/slides/slide8";
import Slide9 from "./components/slides/slide9";

const SLIDES = [
  Slide1, Slide2, Slide3, Slide4, Slide5,
  Slide6, Slide7, Slide8, Slide9,
];

const SLIDE_LABELS = [
  "Page de garde",
  "Introduction",
  "La SGTM",
  "Bâtiment Q1",
  "Second Œuvre",
  "Suivi Chantier",
  "Analyse Thermique",
  "Analyse Critique",
  "Conclusion",
];

const TOTAL = SLIDES.length;
const DURATION = 0.55;

const slideVariants = {
  enter: (dir: number) => ({
    x: dir > 0 ? "100%" : "-100%",
    opacity: 0,
  }),
  center: { x: "0%", opacity: 1 },
  exit: (dir: number) => ({
    x: dir > 0 ? "-100%" : "100%",
    opacity: 0,
  }),
};

const transition = {
  duration: DURATION,
  ease: [0.76, 0, 0.24, 1] as [number, number, number, number],
};

export default function App() {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showHint, setShowHint] = useState(true);
  const [showMenu, setShowMenu] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const navigate = useCallback((delta: number) => {
    if (isAnimating) return;
    setCurrent((prev) => {
      const next = Math.max(0, Math.min(TOTAL - 1, prev + delta));
      if (next === prev) return prev;
      setDirection(delta);
      setIsAnimating(true);
      return next;
    });
  }, [isAnimating]);

  const goTo = useCallback((index: number) => {
    if (isAnimating || index === current) return;
    setDirection(index > current ? 1 : -1);
    setIsAnimating(true);
    setCurrent(index);
    setShowMenu(false);
  }, [isAnimating, current]);

  const toggleFullscreen = useCallback(() => {
    if (!document.fullscreenElement) {
      containerRef.current?.requestFullscreen();
    } else {
      document.exitFullscreen();
    }
  }, []);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.repeat) return;
      if (e.key === "ArrowRight" || e.key === "ArrowDown" || e.key === " ") {
        e.preventDefault(); navigate(+1);
      } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
        e.preventDefault(); navigate(-1);
      } else if (e.key === "f" || e.key === "F") {
        toggleFullscreen();
      } else if (e.key === "m" || e.key === "M") {
        setShowMenu((v) => !v);
      } else if (e.key === "Escape") {
        setShowMenu(false);
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [navigate, toggleFullscreen]);

  useEffect(() => {
    const onFsChange = () => setIsFullscreen(!!document.fullscreenElement);
    document.addEventListener("fullscreenchange", onFsChange);
    return () => document.removeEventListener("fullscreenchange", onFsChange);
  }, []);

  useEffect(() => {
    const t = setTimeout(() => setShowHint(false), 3500);
    return () => clearTimeout(t);
  }, []);

  const SlideComponent = SLIDES[current];

  const btnStyle: React.CSSProperties = {
    background: "rgba(200,169,126,0.10)",
    border: "1px solid rgba(200,169,126,0.35)",
    color: "#C8A97E",
    borderRadius: "50%",
    width: "40px",
    height: "40px",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "20px",
    lineHeight: "1",
    transition: "background 0.2s, border-color 0.2s",
    backdropFilter: "blur(4px)",
  };

  return (
    <div
      ref={containerRef}
      style={{
        width: "100vw",
        height: "100vh",
        overflow: "hidden",
        position: "relative",
        background: "#FAF8F4",
        fontFamily: "sans-serif",
      }}
    >
      {/* Slide area with AnimatePresence */}
      <AnimatePresence initial={false} custom={direction} mode="sync">
        <motion.div
          key={current}
          custom={direction}
          variants={slideVariants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={transition}
          onAnimationComplete={() => setIsAnimating(false)}
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
          }}
        >
          <SlideComponent />
        </motion.div>
      </AnimatePresence>

      {/* Progress bar */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          height: "2px",
          background: "#C8A97E",
          width: `${((current + 1) / TOTAL) * 100}%`,
          transition: `width ${DURATION}s cubic-bezier(0.76, 0, 0.24, 1)`,
          zIndex: 200,
        }}
      />

      {/* Left arrow */}
      {current > 0 && (
        <button
          onClick={() => navigate(-1)}
          style={{ ...btnStyle, position: "absolute", left: "1.25rem", top: "50%", transform: "translateY(-50%)", zIndex: 100 }}
          aria-label="Slide précédente"
          onMouseEnter={(e) => { e.currentTarget.style.background = "rgba(200,169,126,0.22)"; e.currentTarget.style.borderColor = "rgba(200,169,126,0.7)"; }}
          onMouseLeave={(e) => { e.currentTarget.style.background = "rgba(200,169,126,0.10)"; e.currentTarget.style.borderColor = "rgba(200,169,126,0.35)"; }}
        >‹</button>
      )}

      {/* Right arrow */}
      {current < TOTAL - 1 && (
        <button
          onClick={() => navigate(+1)}
          style={{ ...btnStyle, position: "absolute", right: "1.25rem", top: "50%", transform: "translateY(-50%)", zIndex: 100 }}
          aria-label="Slide suivante"
          onMouseEnter={(e) => { e.currentTarget.style.background = "rgba(200,169,126,0.22)"; e.currentTarget.style.borderColor = "rgba(200,169,126,0.7)"; }}
          onMouseLeave={(e) => { e.currentTarget.style.background = "rgba(200,169,126,0.10)"; e.currentTarget.style.borderColor = "rgba(200,169,126,0.35)"; }}
        >›</button>
      )}

      {/* Dot indicators */}
      <div
        style={{
          position: "absolute",
          bottom: "1.2rem",
          left: "50%",
          transform: "translateX(-50%)",
          display: "flex",
          gap: "7px",
          zIndex: 100,
        }}
      >
        {SLIDES.map((_, i) => (
          <button
            key={i}
            onClick={() => goTo(i)}
            title={SLIDE_LABELS[i]}
            style={{
              width: i === current ? "24px" : "6px",
              height: "6px",
              borderRadius: "3px",
              background: i === current ? "#C8A97E" : "rgba(200,169,126,0.28)",
              border: "none",
              cursor: "pointer",
              padding: 0,
              transition: "all 0.3s ease",
            }}
            aria-label={`Slide ${i + 1} — ${SLIDE_LABELS[i]}`}
          />
        ))}
      </div>

      {/* Top bar: fullscreen + menu toggle + slide label */}
      <div
        style={{
          position: "absolute",
          top: "1.2rem",
          left: "1.2rem",
          display: "flex",
          alignItems: "center",
          gap: "8px",
          zIndex: 100,
        }}
      >
        <button
          onClick={toggleFullscreen}
          title="Plein écran (F)"
          style={{
            ...btnStyle,
            borderRadius: "8px",
            width: "34px",
            height: "34px",
            fontSize: "12px",
            fontFamily: "monospace",
            fontWeight: "bold",
          }}
          onMouseEnter={(e) => { e.currentTarget.style.background = "rgba(200,169,126,0.22)"; e.currentTarget.style.borderColor = "rgba(200,169,126,0.7)"; }}
          onMouseLeave={(e) => { e.currentTarget.style.background = "rgba(200,169,126,0.10)"; e.currentTarget.style.borderColor = "rgba(200,169,126,0.35)"; }}
          aria-label="Plein écran"
        >
          {isFullscreen ? "↙" : "↗"}
        </button>

        <button
          onClick={() => setShowMenu((v) => !v)}
          title="Menu (M)"
          style={{
            ...btnStyle,
            borderRadius: "8px",
            width: "34px",
            height: "34px",
            fontSize: "14px",
          }}
          onMouseEnter={(e) => { e.currentTarget.style.background = "rgba(200,169,126,0.22)"; e.currentTarget.style.borderColor = "rgba(200,169,126,0.7)"; }}
          onMouseLeave={(e) => { e.currentTarget.style.background = "rgba(200,169,126,0.10)"; e.currentTarget.style.borderColor = "rgba(200,169,126,0.35)"; }}
          aria-label="Menu slides"
        >
          ≡
        </button>
      </div>

      {/* Slide menu dropdown */}
      <AnimatePresence>
        {showMenu && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.97 }}
            transition={{ duration: 0.18 }}
            style={{
              position: "absolute",
              top: "4.5rem",
              left: "1.2rem",
              background: "#FFFDF9",
              border: "1px solid rgba(200,169,126,0.25)",
              borderRadius: "12px",
              padding: "8px 6px",
              zIndex: 200,
              minWidth: "220px",
              boxShadow: "0 4px 24px rgba(0,0,0,0.08)",
            }}
          >
            {SLIDE_LABELS.map((label, i) => (
              <button
                key={i}
                onClick={() => goTo(i)}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                  width: "100%",
                  textAlign: "left",
                  background: i === current ? "rgba(200,169,126,0.12)" : "transparent",
                  border: "none",
                  padding: "8px 12px",
                  borderRadius: "8px",
                  cursor: "pointer",
                  color: i === current ? "#C8A97E" : "#4A3E2E",
                  fontSize: "13px",
                  fontFamily: "sans-serif",
                }}
                onMouseEnter={(e) => { if (i !== current) e.currentTarget.style.background = "rgba(200,169,126,0.06)"; }}
                onMouseLeave={(e) => { if (i !== current) e.currentTarget.style.background = "transparent"; }}
              >
                <span style={{ color: "#D0C5B0", fontSize: "11px", fontFamily: "monospace", minWidth: "22px" }}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                {label}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Keyboard hint */}
      <div
        style={{
          position: "absolute",
          bottom: "3rem",
          right: "1.2rem",
          color: "rgba(200,169,126,0.4)",
          fontSize: "10px",
          fontFamily: "monospace",
          letterSpacing: "0.1em",
          zIndex: 100,
          opacity: showHint ? 1 : 0,
          transition: "opacity 0.8s ease",
          pointerEvents: "none",
        }}
      >
        ← → naviguer · F plein écran · M menu
      </div>
    </div>
  );
}