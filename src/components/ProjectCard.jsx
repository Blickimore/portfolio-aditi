import { Link } from "react-router-dom";
import { usePointerGlow } from "../hooks/usePointerGlow";
import { ArrowUpRight } from "./Icons";
import ProjectArtwork from "./ProjectArtwork";

const STATUS_STYLES = {
  Completed: "border-[#8AE0D0]/30 bg-[#77D5C4]/10 text-[#BEEFE6]",
  "In Development": "border-[#9F8AE8]/35 bg-[#9F8AE8]/12 text-[#DDD4FF]",
  Prototype: "border-[#F0B9CC]/35 bg-[#F0B9CC]/12 text-[#F9D6E3]",
};

export default function ProjectCard({ project, featured = false }) {
  const handlePointerMove = usePointerGlow();
  const statusClass =
    STATUS_STYLES[project.status] ||
    "border-[#F5D5E0]/25 bg-[#F9EDF1]/8 text-[#F9EDF1]";

  return (
    <article
      onPointerMove={handlePointerMove}
      data-cursor="View"
      className={`spotlight-card group flex h-full flex-col rounded-[28px] border border-[#F5D5E0]/12 bg-[#160820]/65 p-4 backdrop-blur-xl transition-[transform,border-color,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 hover:border-[#F0B9CC]/35 hover:shadow-[0_28px_80px_rgba(0,0,0,0.5)] sm:p-5 ${
        featured ? "md:flex-row md:items-stretch md:gap-7" : ""
      }`}
    >
      {/* Visual Artwork */}
      <Link
        to={`/projects/${project.slug}`}
        aria-label={`View ${project.title} case study`}
        className={`focus-ring relative block overflow-hidden rounded-[20px] border border-[#F5D5E0]/10 ${
          featured ? "md:w-1/2 md:shrink-0" : ""
        }`}
      >
        <ProjectArtwork
          theme={project.artworkTheme}
          large={featured}
          className={`w-full transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03] ${
            featured ? "h-60 md:h-full md:min-h-[290px]" : "h-56 sm:h-64"
          }`}
        />
        <span className="absolute right-3.5 top-3.5 flex h-9 w-9 items-center justify-center rounded-full border border-[#F9EDF1]/20 bg-[#0E0514]/60 text-[#F9EDF1] opacity-0 backdrop-blur-md transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100">
          <ArrowUpRight className="h-4 w-4" />
        </span>
      </Link>

      {/* Body */}
      <div
        className={`flex flex-1 flex-col px-1 pb-1 ${
          featured ? "justify-center pt-5 md:py-3 md:pr-3" : "pt-5"
        }`}
      >
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <span className="font-mono text-xs text-[#9B8094]">{project.index}</span>
            <span className="h-1 w-1 rounded-full bg-[#F0B9CC]/50" />
            <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#C9AFC0]">
              {project.category}
            </span>
          </div>
          <span
            className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.1em] ${statusClass}`}
          >
            {project.status}
          </span>
        </div>

        <Link to={`/projects/${project.slug}`} className="focus-ring rounded-lg">
          <h3 className="font-display text-3xl font-semibold leading-tight text-[#F9EDF1] transition-colors duration-300 group-hover:text-[#F0B9CC]">
            {project.title}
          </h3>
        </Link>

        <p className="mt-2.5 flex-1 text-sm leading-6 text-[#C9AFC0]">
          {project.summary}
        </p>

        {/* Tech tags */}
        <div className="mt-5 flex flex-wrap gap-2">
          {project.tech.slice(0, 4).map((item) => (
            <span
              key={item}
              className="rounded-full border border-[#F5D5E0]/12 bg-[#F9EDF1]/[0.04] px-3 py-1 font-mono text-[11px] text-[#E8D2DC]"
            >
              {item}
            </span>
          ))}
        </div>

        {/* Footer link bar */}
        <div className="mt-6 flex items-center justify-between border-t border-[#F5D5E0]/10 pt-4">
          <Link
            to={`/projects/${project.slug}`}
            className="focus-ring inline-flex items-center gap-1.5 text-sm font-medium text-[#F9EDF1] transition-colors hover:text-[#F0B9CC]"
          >
            Read Case Study
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>

          <span className="font-mono text-xs text-[#9B8094]">{project.year}</span>
        </div>
      </div>
    </article>
  );
}
