import { useCallback } from "react";

/**
 * Sets CSS custom properties (--mx, --my) relative to the hovered element
 * for GPU-composited radial spotlight hover effects with zero React re-renders.
 */
export function usePointerGlow() {
  return useCallback((event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    event.currentTarget.style.setProperty("--mx", `${x}px`);
    event.currentTarget.style.setProperty("--my", `${y}px`);
  }, []);
}
