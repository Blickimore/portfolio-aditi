import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "../hooks/useReducedMotion";

/**
 * Subtle desktop-only trailing lunar ring cursor.
 * Expands with a concise label over elements carrying data-cursor="...".
 */
export default function CustomCursor() {
  const reducedMotion = useReducedMotion();
  const [finePointer, setFinePointer] = useState(() => {
    if (typeof window === "undefined") return false;
    return window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  });
  const enabled = !reducedMotion && finePointer;
  const [visible, setVisible] = useState(false);
  const [hoverLabel, setHoverLabel] = useState("");
  const [isInteractive, setIsInteractive] = useState(false);
  const [isPressed, setIsPressed] = useState(false);

  const dotRef = useRef(null);
  const ringRef = useRef(null);

  useEffect(() => {
    if (typeof window === "undefined") return undefined;
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    const sync = (event) => setFinePointer(event.matches);
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("has-custom-cursor", enabled);
    return () => {
      document.documentElement.classList.remove("has-custom-cursor");
    };
  }, [enabled]);

  useEffect(() => {
    if (!enabled) return undefined;

    const target = { x: -100, y: -100 };
    const ring = { x: -100, y: -100 };
    let rafId;

    const onMove = (event) => {
      target.x = event.clientX;
      target.y = event.clientY;
      setVisible(true);

      const el = event.target instanceof Element ? event.target : null;
      const cursorNode = el?.closest("[data-cursor]");
      const interactiveNode = el?.closest("a, button, input, textarea, [role='button']");

      if (cursorNode) {
        setHoverLabel(cursorNode.getAttribute("data-cursor") || "");
        setIsInteractive(true);
      } else if (interactiveNode) {
        setHoverLabel("");
        setIsInteractive(true);
      } else {
        setHoverLabel("");
        setIsInteractive(false);
      }
    };

    const onLeave = () => setVisible(false);
    const onDown = () => setIsPressed(true);
    const onUp = () => setIsPressed(false);

    const animate = () => {
      ring.x += (target.x - ring.x) * 0.16;
      ring.y += (target.y - ring.y) * 0.16;

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${target.x}px, ${target.y}px, 0) translate(-50%, -50%)`;
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ring.x}px, ${ring.y}px, 0) translate(-50%, -50%)`;
      }
      rafId = window.requestAnimationFrame(animate);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("pointerup", onUp, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    rafId = window.requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      document.removeEventListener("mouseleave", onLeave);
      window.cancelAnimationFrame(rafId);
    };
  }, [enabled]);

  if (!enabled) return null;

  const hasLabel = Boolean(hoverLabel);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[70]">
      {/* Outer lunar ring / label pill */}
      <div
        ref={ringRef}
        className={`fixed left-0 top-0 flex items-center justify-center rounded-full transition-[width,height,background-color,border-color,opacity] duration-300 ease-out ${
          visible ? "opacity-100" : "opacity-0"
        } ${
          hasLabel
            ? "h-16 w-16 border border-[#F0B9CC]/70 bg-[#1B0A28]/80 backdrop-blur-md"
            : isInteractive
            ? "h-11 w-11 border border-[#F0B9CC]/70 bg-[#F0B9CC]/10"
            : "h-7 w-7 border border-[#F0B9CC]/40 bg-transparent"
        } ${isPressed ? "scale-90" : "scale-100"}`}
      >
        {hasLabel && (
          <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#F9EDF1]">
            {hoverLabel}
          </span>
        )}
      </div>

      {/* Inner pinpoint */}
      <div
        ref={dotRef}
        className={`fixed left-0 top-0 h-1.5 w-1.5 rounded-full bg-[#F9EDF1] transition-opacity duration-200 ${
          visible && !hasLabel ? "opacity-100" : "opacity-0"
        }`}
      />
    </div>
  );
}
