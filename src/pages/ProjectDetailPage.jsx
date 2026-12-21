import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { getProjectBySlug, PROJECTS } from "../data/projects";
import ProjectArtwork from "../components/ProjectArtwork";
import MagneticButton from "../components/MagneticButton";
import Reveal from "../components/Reveal";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckIcon,
  GithubIcon,
} from "../components/Icons";

export default function ProjectDetailPage() {
  const { slug } = useParams();
  const project = getProjectBySlug(slug);

  useEffect(() => {
    if (project) {
      document.title = `${project.title} — Case Study | Aditi Gunapal`;
    } else {
      document.title = "Project Not Found | Aditi Gunapal";
    }
  }, [project]);

  if (!project) {
    return (
      <main
        id="main-content"
        className="mx-auto flex min-h-[75vh] max-w-3xl flex-col items-center justify-center px-5 pt-28 text-center"
      >
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#F0B9CC]">
          Case Study Unavailable
        </p>
        <h1 className="mt-4 font-display text-5xl text-[#F9EDF1]">
          Project not found
        </h1>
        <p className="mt-4 text-[#C9AFC0]">
          The project you&apos;re looking for doesn&apos;t exist or may have moved.
        </p>
        <div className="mt-8">
          <MagneticButton to="/#projects" variant="primary">
            <ArrowLeft className="h-4 w-4" />
            Back to Projects
          </MagneticButton>
        </div>
      </main>
    );
  }

  const currentIdx = PROJECTS.findIndex((p) => p.slug === project.slug);
  const prevProject = PROJECTS[(currentIdx - 1 + PROJECTS.length) % PROJECTS.length];
  const nextProject = PROJECTS[(currentIdx + 1) % PROJECTS.length];

  return (
    <main id="main-content" className="relative overflow-x-clip pb-24 pt-28 sm:pt-32">
      {/* Ambient glow */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10">
        <div className="absolute -left-24 top-10 h-[440px] w-[440px] rounded-full bg-[#642270]/25 blur-[130px]" />
        <div className="absolute -right-28 top-[30%] h-[420px] w-[420px] rounded-full bg-[#4B3A8A]/20 blur-[130px]" />
      </div>

      <article className="mx-auto max-w-5xl px-5 sm:px-8">
        {/* Back link */}
        <div className="mb-10">
          <Link
            to="/#projects"
            className="focus-ring group inline-flex items-center gap-2 rounded-full border border-[#F5D5E0]/15 bg-[#F9EDF1]/[0.03] px-4 py-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[#C9AFC0] transition-colors hover:border-[#F0B9CC]/50 hover:text-[#F9EDF1]"
          >
            <ArrowLeft className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-x-0.5" />
            All Projects
          </Link>
        </div>

        {/* Hero header */}
        <header className="mb-12">
          <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] uppercase tracking-[0.16em] text-[#C9AFC0]">
            <span className="text-[#F0B9CC]">{project.index} / 0{PROJECTS.length}</span>
            <span className="h-1 w-1 rounded-full bg-[#F5D5E0]/40" />
            <span>{project.category}</span>
            <span className="h-1 w-1 rounded-full bg-[#F5D5E0]/40" />
            <span>{project.year}</span>
            <span className="rounded-full border border-[#F0B9CC]/30 bg-[#F0B9CC]/10 px-2.5 py-0.5 text-[10px] text-[#F9D6E3]">
              {project.status}
            </span>
          </div>

          <h1 className="mt-5 font-display text-[clamp(2.9rem,6.5vw,5rem)] font-medium leading-[0.98] text-[#F9EDF1]">
            {project.title}
          </h1>

          <p className="mt-5 max-w-2xl text-lg leading-8 text-[#C9AFC0]">
            {project.tagline}. {project.summary}
          </p>

          {/* Action links */}
          {(project.demo || project.github) && (
            <div className="mt-8 flex flex-wrap gap-3">
              {project.demo && (
                <MagneticButton href={project.demo} external variant="primary">
                  Live Preview
                  <ArrowUpRight className="h-4 w-4" />
                </MagneticButton>
              )}
              {project.github && (
                <MagneticButton href={project.github} external variant="secondary">
                  <GithubIcon className="h-4 w-4" />
                  Source Code
                </MagneticButton>
              )}
            </div>
          )}
        </header>

        {/* Hero Visual Frame */}
        <Reveal className="group mb-14 overflow-hidden rounded-[32px] border border-[#F5D5E0]/16 shadow-[0_32px_90px_rgba(0,0,0,0.55)]">
          <ProjectArtwork
            theme={project.artworkTheme}
            large
            className="h-[280px] w-full sm:h-[380px] md:h-[430px]"
          />
        </Reveal>

        {/* Metadata strip */}
        <Reveal className="mb-16 grid gap-4 rounded-[24px] border border-[#F5D5E0]/12 bg-[#160820]/70 p-6 backdrop-blur-xl sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#9B8094]">
              Role
            </p>
            <p className="mt-1.5 text-sm font-medium text-[#F9EDF1]">{project.role}</p>
          </div>
          {project.metrics.map((metric) => (
            <div key={metric.label}>
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#9B8094]">
                {metric.label}
              </p>
              <p className="mt-1.5 text-sm font-medium text-[#F9EDF1]">{metric.value}</p>
            </div>
          ))}
        </Reveal>

        {/* Narrative sections */}
        <div className="space-y-12">
          <Reveal className="grid gap-6 border-t border-[#F5D5E0]/10 pt-10 md:grid-cols-12">
            <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-[#F0B9CC] md:col-span-4">
              Overview
            </h2>
            <p className="text-base leading-8 text-[#C9AFC0] md:col-span-8">
              {project.overview}
            </p>
          </Reveal>

          <Reveal className="grid gap-6 border-t border-[#F5D5E0]/10 pt-10 md:grid-cols-12">
            <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-[#F0B9CC] md:col-span-4">
              The Challenge
            </h2>
            <p className="text-base leading-8 text-[#C9AFC0] md:col-span-8">
              {project.challenge}
            </p>
          </Reveal>

          <Reveal className="grid gap-6 border-t border-[#F5D5E0]/10 pt-10 md:grid-cols-12">
            <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-[#F0B9CC] md:col-span-4">
              Approach &amp; Solution
            </h2>
            <p className="text-base leading-8 text-[#C9AFC0] md:col-span-8">
              {project.approach}
            </p>
          </Reveal>

          <Reveal className="grid gap-6 border-t border-[#F5D5E0]/10 pt-10 md:grid-cols-12">
            <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-[#F0B9CC] md:col-span-4">
              Key Highlights
            </h2>
            <ul className="space-y-3.5 md:col-span-8">
              {project.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 rounded-2xl border border-[#F5D5E0]/10 bg-[#F9EDF1]/[0.03] px-5 py-4 text-sm leading-6 text-[#E8D2DC]"
                >
                  <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#F0B9CC]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal className="grid gap-6 border-t border-[#F5D5E0]/10 pt-10 md:grid-cols-12">
            <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-[#F0B9CC] md:col-span-4">
              Stack &amp; Deliverables
            </h2>
            <div className="space-y-6 md:col-span-8">
              <div>
                <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.16em] text-[#9B8094]">
                  Technologies
                </p>
                <div className="flex flex-wrap gap-2.5">
                  {project.tech.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-[#F0B9CC]/25 bg-[#F0B9CC]/10 px-4 py-1.5 font-mono text-xs text-[#F9EDF1]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
              <div>
                <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.16em] text-[#9B8094]">
                  Deliverables
                </p>
                <div className="flex flex-wrap gap-2.5">
                  {project.deliverables.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-[#F5D5E0]/15 bg-[#F9EDF1]/[0.04] px-4 py-1.5 text-xs text-[#C9AFC0]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Previous / Next Navigation */}
        <nav
          aria-label="Adjacent projects"
          className="mt-20 grid gap-4 border-t border-[#F5D5E0]/12 pt-10 sm:grid-cols-2"
        >
          <Link
            to={`/projects/${prevProject.slug}`}
            data-cursor="Prev"
            className="focus-ring group flex flex-col rounded-[24px] border border-[#F5D5E0]/12 bg-[#160820]/65 p-6 transition-all hover:-translate-y-0.5 hover:border-[#F0B9CC]/40"
          >
            <span className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-[#9B8094]">
              <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5" />
              Previous Project
            </span>
            <span className="mt-2 font-display text-2xl font-medium text-[#F9EDF1] group-hover:text-[#F0B9CC]">
              {prevProject.title}
            </span>
          </Link>

          <Link
            to={`/projects/${nextProject.slug}`}
            data-cursor="Next"
            className="focus-ring group flex flex-col items-start rounded-[24px] border border-[#F5D5E0]/12 bg-[#160820]/65 p-6 text-left transition-all hover:-translate-y-0.5 hover:border-[#F0B9CC]/40 sm:items-end sm:text-right"
          >
            <span className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-[#9B8094]">
              Next Project
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
            </span>
            <span className="mt-2 font-display text-2xl font-medium text-[#F9EDF1] group-hover:text-[#F0B9CC]">
              {nextProject.title}
            </span>
          </Link>
        </nav>
      </article>
    </main>
  );
}
