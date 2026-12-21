import { useRef } from "react";
import { Link } from "react-router-dom";
import { useReducedMotion } from "../hooks/useReducedMotion";

const VARIANT_CLASSES = {
  primary:
    "bg-[#F9EDF1] text-[#160620] hover:bg-[#F0B9CC] shadow-[0_12px_40px_rgba(240,185,204,0.18)]",
  secondary:
    "border border-[#F5D5E0]/25 bg-[#F9EDF1]/[0.04] text-[#F9EDF1] hover:border-[#F0B9CC]/60 hover:bg-[#F0B9CC]/[0.1] backdrop-blur-md",
  ghost:
    "text-[#C9AFC0] hover:text-[#F9EDF1] hover:bg-[#F9EDF1]/[0.06]",
};

/**
 * Tactile button / anchor / router Link with subtle magnetic pull on pointer move.
 */
export default function MagneticButton({
  to,
  href,
  variant = "primary",
  className = "",
  children,
  strength = 0.18,
  external = false,
  type = "button",
  onClick,
  ...rest
}) {
  const ref = useRef(null);
  const reducedMotion = useReducedMotion();

  const handleMove = (event) => {
    if (reducedMotion || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = (event.clientX - (rect.left + rect.width / 2)) * strength;
    const y = (event.clientY - (rect.top + rect.height / 2)) * strength;
    ref.current.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
  };

  const handleLeave = () => {
    if (!ref.current) return;
    ref.current.style.transform = "translate3d(0, 0, 0)";
  };

  const shared = `group focus-ring inline-flex items-center justify-center gap-2.5 rounded-full px-6 py-3 text-sm font-medium tracking-wide transition-[background-color,border-color,color,box-shadow,transform] duration-300 ease-out active:scale-[0.97] ${VARIANT_CLASSES[variant] || VARIANT_CLASSES.primary} ${className}`;

  if (to) {
    return (
      <Link
        ref={ref}
        to={to}
        onPointerMove={handleMove}
        onPointerLeave={handleLeave}
        onClick={onClick}
        className={shared}
        {...rest}
      >
        {children}
      </Link>
    );
  }

  if (href) {
    return (
      <a
        ref={ref}
        href={href}
        onPointerMove={handleMove}
        onPointerLeave={handleLeave}
        onClick={onClick}
        className={shared}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        {...rest}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      ref={ref}
      type={type}
      onClick={onClick}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      className={shared}
      {...rest}
    >
      {children}
    </button>
  );
}
