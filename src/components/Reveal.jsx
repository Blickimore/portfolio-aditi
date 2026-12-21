import { useInView } from "../hooks/useInView";

export default function Reveal({
  children,
  className = "",
  delay = 0,
  y = 24,
  as: Component = "div",
}) {
  const [ref, isInView] = useInView({ threshold: 0.05, rootMargin: "0px 0px -20px 0px" });

  return (
    <Component
      ref={ref}
      style={{
        transitionDelay: `${delay}ms`,
        transform: isInView ? "translate3d(0, 0, 0)" : `translate3d(0, ${y}px, 0)`,
      }}
      className={`transition-[opacity,transform] duration-[800ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
        isInView ? "opacity-100" : "opacity-0"
      } ${className}`}
    >
      {children}
    </Component>
  );
}
