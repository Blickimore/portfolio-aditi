import { Link } from "react-router-dom";
import { ArrowLeft, SparkleIcon } from "../components/Icons";

export default function BeyondSubpageLayout({
  eyebrow,
  title,
  subtitle,
  emoji,
  theme = "forest",
  children,
}) {
  const palettes = {
    forest: "bg-[#09201b] text-[#ecdfab] border-[#ecdfab]/20",
    terracotta: "bg-[#2b1008] text-[#ffe9dc] border-[#ffb89d]/20",
    amber: "bg-[#1f1606] text-[#fbe9b8] border-[#f9b122]/25",
    plum: "bg-[#13071d] text-[#f9edf1] border-[#f0b9cc]/20",
  };

  const palette = palettes[theme] || palettes.forest;

  return (
    <div className={`relative min-h-screen overflow-hidden px-6 py-8 ${palette}`}>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-white/[0.06] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-24 h-96 w-96 rounded-full bg-white/[0.05] blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-5xl">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Link
            to="/beyond-code"
            className="focus-ring group inline-flex items-center gap-2 rounded-full border border-current/25 px-4 py-2 font-mono text-[11px] uppercase tracking-[0.16em] opacity-85 transition-opacity hover:opacity-100"
          >
            <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5" />
            Beyond The Code
          </Link>

          <Link
            to="/"
            className="focus-ring font-mono text-[11px] uppercase tracking-[0.16em] opacity-70 transition-opacity hover:opacity-100"
          >
            Portfolio Home
          </Link>
        </div>

        <header className="mx-auto max-w-2xl pb-16 pt-20 text-center">
          <span className="text-4xl" aria-hidden="true">
            {emoji}
          </span>
          <p className="mt-5 font-mono text-xs uppercase tracking-[0.26em] opacity-75">
            {eyebrow}
          </p>
          <h1 className="mt-4 font-display text-5xl font-medium leading-[1.05] sm:text-6xl">
            {title}
          </h1>
          <p className="mt-5 text-base leading-8 opacity-80 sm:text-lg">{subtitle}</p>
        </header>

        {children || (
          <div className="mx-auto max-w-2xl rounded-[28px] border border-current/15 bg-white/[0.04] p-10 text-center backdrop-blur-xl">
            <SparkleIcon className="mx-auto h-5 w-5 opacity-70" />
            <p className="mt-4 font-display text-2xl italic">
              This corner is currently being curated.
            </p>
            <p className="mt-2 text-sm leading-6 opacity-75">
              More stories, notes, and visuals are coming soon—in the meantime,
              explore The Library Hall or return to the portfolio.
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <Link
                to="/reader"
                className="focus-ring rounded-full border border-current/30 bg-white/10 px-5 py-2.5 text-sm font-medium transition-colors hover:bg-white/20"
              >
                Visit The Reader In Me
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
