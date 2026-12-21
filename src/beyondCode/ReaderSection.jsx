import { Link } from "react-router-dom";
import lib1 from "../assets/lib1.jpg";
import { BOOKS, READER_QUOTES, READING_ATMOSPHERE } from "../data/beyondCode";
import Reveal from "../components/Reveal";
import { ArrowLeft } from "../components/Icons";

const QUOTE_ROTATIONS = [
  "md:-rotate-3",
  "md:rotate-2",
  "md:-rotate-2",
  "md:rotate-3",
  "md:-rotate-1",
];

export default function ReaderSection() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-[#210207] text-[#f5e6df]">
      {/* Pure CSS Ambient Glows & Stardust (no external texture dependency) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,#730c1e45,transparent_60%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-0 h-[620px] w-[620px] rounded-full bg-[#480415]/35 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-[8%] top-[22%] h-[460px] w-[460px] rounded-full bg-[#730c1e]/25 blur-3xl"
      />
      <div aria-hidden="true" className="stardust-layer pointer-events-none absolute inset-0 opacity-45" />

      {/* HERO SECTION */}
      <section
        className="relative flex min-h-screen flex-col items-center justify-center bg-cover bg-center px-6 py-24 text-center"
        style={{
          backgroundImage: `linear-gradient(rgba(20,15,23,0.82), rgba(33,2,7,0.92)), url(${lib1})`,
        }}
      >
        <Link
          to="/beyond-code"
          className="focus-ring group absolute left-6 top-7 inline-flex items-center gap-2 rounded-full border border-[#f5e6df]/20 bg-[#210207]/60 px-4 py-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[#e7cfcf] backdrop-blur-md transition-colors hover:border-[#f5e6df]/50 hover:text-white sm:left-10 sm:top-9"
        >
          <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5" />
          Beyond The Code
        </Link>

        <p className="font-mono text-xs uppercase tracking-[0.3em] text-[#d7b5b5]">
          The Reader In Me
        </p>

        <h1 className="mt-8 max-w-4xl font-display text-3xl font-medium italic leading-[1.35] tracking-wide text-[#f7e3da] drop-shadow-2xl sm:text-5xl md:text-6xl">
          “I have lived a thousand lives
          <br className="hidden sm:inline" /> and loved a thousand loves.
          <br className="hidden sm:inline" /> I have walked on distant lands
          <br className="hidden sm:inline" /> and seen the end of time
          <br className="hidden sm:inline" /> because I read.”
        </h1>

        <div className="my-10 h-px w-36 bg-[#d7b5b5]/50" />

        <p className="max-w-2xl text-sm leading-8 text-[#d7b5b5] sm:text-lg">
          Stories have always been more than stories to me. They became worlds I
          escaped into, people I carried with me, and emotions that stayed long
          after the final page.
        </p>
      </section>

      {/* LIBRARY HALL */}
      <section className="relative px-6 py-24 sm:py-32">
        <Reveal className="mb-14 text-center">
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#d7b5b5]">
            Shelf Favorites
          </p>
          <h2 className="mt-3 font-display text-4xl text-[#f5ddd5] sm:text-6xl">
            The Library Hall
          </h2>
          <p className="mt-4 text-sm text-[#caa6a6] sm:text-base">
            The stories that left permanent fingerprints on my soul.
          </p>
        </Reveal>

        <div className="mx-auto max-w-7xl">
          <div className="rounded-[36px] border border-[#ffffff14] bg-[#2a120f]/75 p-6 backdrop-blur-xl sm:p-10">
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-5">
              {BOOKS.map((book, idx) => (
                <Reveal key={book.title} delay={idx * 70}>
                  <div className="group relative h-[360px] overflow-hidden rounded-b-[12px] rounded-t-[24px] border border-[#ffffff18] bg-gradient-to-b from-[#730c1e] via-[#480415] to-[#210207] shadow-[0_20px_40px_rgba(0,0,0,0.5)] transition-all duration-700 hover:-translate-y-3 hover:rotate-1">
                    <img
                      src={book.cover}
                      alt={book.title}
                      className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 z-10 p-5">
                      <h3 className="font-display text-2xl font-medium leading-snug text-[#f7e3da]">
                        {book.title}
                      </h3>
                      <p className="mt-1.5 text-sm text-[#d6aaaa]">{book.author}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* QUOTES SECTION (Responsive Grid with Static Tailwind Rotations) */}
      <section className="relative px-6 py-24 sm:py-32">
        <Reveal className="mb-16 text-center">
          <h2 className="font-display text-4xl text-[#f5ddd5] sm:text-6xl">
            Words That Stayed
          </h2>
          <p className="mt-3 text-sm text-[#caa6a6] sm:text-base">
            Some lines never leave you.
          </p>
        </Reveal>

        <div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-2 lg:grid-cols-3">
          {READER_QUOTES.map((quote, index) => (
            <Reveal
              key={quote}
              delay={index * 70}
              className={index === 4 ? "lg:col-span-2" : ""}
            >
              <blockquote
                className={`h-full rounded-[14px] bg-[#f5e6df] p-7 text-[#210207] shadow-[0_22px_50px_rgba(0,0,0,0.45)] transition-transform duration-500 hover:rotate-0 hover:scale-[1.02] sm:p-8 ${
                  QUOTE_ROTATIONS[index % QUOTE_ROTATIONS.length]
                }`}
              >
                <p className="font-display text-2xl italic leading-snug">
                  “{quote}”
                </p>
              </blockquote>
            </Reveal>
          ))}
        </div>
      </section>

      {/* READING ATMOSPHERE */}
      <section className="relative px-6 py-24 sm:py-32">
        <div className="mx-auto flex max-w-5xl flex-col items-center text-center">
          <Reveal className="mb-12 flex h-64 w-64 flex-col items-center justify-center rounded-full border border-[#ffffff18] bg-[#480415]/45 px-8 shadow-[0_0_80px_rgba(0,0,0,0.45)] backdrop-blur-xl sm:h-72 sm:w-72">
            <h2 className="font-display text-4xl leading-tight text-[#f7e3da]">
              Reading
              <br />
              Atmosphere
            </h2>
            <p className="mt-3 text-xs leading-6 text-[#d7b5b5]">
              The little things that make reading feel like magic.
            </p>
          </Reveal>

          <Reveal delay={100} className="flex flex-wrap justify-center gap-3.5">
            {READING_ATMOSPHERE.map((item) => (
              <span
                key={item}
                className="rounded-full border border-[#f5e6df]/15 bg-[#730c1e]/35 px-6 py-3 text-sm text-[#f7e3da] backdrop-blur-lg transition-all duration-300 hover:-translate-y-0.5 hover:border-[#f5e6df]/40 hover:bg-[#730c1e]/60"
              >
                {item}
              </span>
            ))}
          </Reveal>
        </div>
      </section>

      {/* END SECTION */}
      <section className="relative px-6 py-28 text-center">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#140f17] to-transparent"
        />
        <div className="relative z-10 mx-auto max-w-3xl">
          <p className="font-display text-3xl italic text-[#f3d6d0] sm:text-5xl">
            “A reader lives a thousand lives before he dies.”
          </p>
          <div className="mt-12 flex flex-wrap justify-center gap-4">
            <Link
              to="/beyond-code"
              className="focus-ring inline-flex items-center gap-2 rounded-full border border-[#ffffff25] bg-[#730c1e]/45 px-8 py-3.5 text-sm font-medium text-[#f7e3da] backdrop-blur-lg transition-all duration-300 hover:bg-[#730c1e]"
            >
              <ArrowLeft className="h-4 w-4" />
              Return To Beyond The Code
            </Link>
            <Link
              to="/"
              className="focus-ring inline-flex items-center gap-2 rounded-full border border-[#f5e6df]/18 px-8 py-3.5 text-sm font-medium text-[#d7b5b5] transition-colors hover:border-[#f5e6df]/45 hover:text-white"
            >
              Portfolio Home
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
