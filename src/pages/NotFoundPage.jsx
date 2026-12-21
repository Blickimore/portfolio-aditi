import MagneticButton from "../components/MagneticButton";
import { ArrowLeft, MoonIcon } from "../components/Icons";

export default function NotFoundPage() {
  return (
    <main
      id="main-content"
      className="mx-auto flex min-h-[78vh] max-w-2xl flex-col items-center justify-center px-5 pt-24 text-center"
    >
      <span className="flex h-14 w-14 items-center justify-center rounded-full border border-[#F0B9CC]/30 bg-[#F0B9CC]/10 text-[#F0B9CC]">
        <MoonIcon className="h-6 w-6" />
      </span>
      <p className="mt-6 font-mono text-xs uppercase tracking-[0.22em] text-[#F0B9CC]">
        404 · Page Not Found
      </p>
      <h1 className="mt-3 font-display text-5xl font-medium text-[#F9EDF1] sm:text-6xl">
        Drifted off the <span className="italic text-[#F0B9CC]">orbit.</span>
      </h1>
      <p className="mt-4 max-w-md text-base leading-7 text-[#C9AFC0]">
        The page you requested doesn&apos;t exist. Head back to the portfolio to
        explore projects or step into Beyond The Code.
      </p>
      <div className="mt-9 flex flex-wrap justify-center gap-3">
        <MagneticButton to="/" variant="primary">
          <ArrowLeft className="h-4 w-4" />
          Back Home
        </MagneticButton>
        <MagneticButton to="/beyond-code" variant="secondary">
          Beyond The Code
        </MagneticButton>
      </div>
    </main>
  );
}
