import trc from "../assets/TRC_BC.jpg";
import wolves from "../assets/wolves.jpg";
import bfb from "../assets/BFB_BC.jpg";
import ps from "../assets/PS_BC.jpg";
import atss from "../assets/ATSS_BC.jpg";

export const BEYOND_SECTIONS = [
  {
    title: "The Reader In Me",
    emoji: "📚",
    subtitle: "Fantasy worlds, annotated margins & lines that linger.",
    path: "/reader",
    bg: "bg-[#09201b]",
    text: "text-[#ecdfab]",
    desktopPos: "xl:top-[8%] xl:left-[5%]",
    rotateClass: "xl:-rotate-6",
  },
  {
    title: "Creative Side",
    emoji: "🎨",
    subtitle: "Visual experiments, color palettes & small crafts.",
    path: "/creative",
    bg: "bg-[#1b7754]",
    text: "text-[#ecdfab]",
    desktopPos: "xl:top-[9%] xl:right-[6%]",
    rotateClass: "xl:rotate-6",
  },
  {
    title: "Current Obsessions",
    emoji: "✨",
    subtitle: "Things living rent-free in my mind right now.",
    path: "/obsessions",
    bg: "bg-[#eb5c37]",
    text: "text-[#fff7ed]",
    desktopPos: "xl:top-[42%] xl:left-[3%]",
    rotateClass: "xl:rotate-3",
  },
  {
    title: "My Music",
    emoji: "🎧",
    subtitle: "Late-night coding loops & rainy-day soundtracks.",
    path: "/music",
    bg: "bg-[#f9b122]",
    text: "text-[#09201b]",
    desktopPos: "xl:top-[42%] xl:right-[3%]",
    rotateClass: "xl:-rotate-3",
  },
  {
    title: "Comfort Zone",
    emoji: "☕",
    subtitle: "Warm mugs, quiet mornings & soft playlists.",
    path: "/comfort-zone",
    bg: "bg-[#1b7754]",
    text: "text-[#ecdfab]",
    desktopPos: "xl:bottom-[10%] xl:left-[9%]",
    rotateClass: "xl:rotate-6",
  },
  {
    title: "Tiny Fun Facts",
    emoji: "🌙",
    subtitle: "Little quirks that explain the human behind the repo.",
    path: "/fun-facts",
    bg: "bg-[#09201b]",
    text: "text-[#ecdfab]",
    desktopPos: "xl:bottom-[5%] xl:left-1/2 xl:-translate-x-1/2",
    rotateClass: "xl:-rotate-2",
  },
  {
    title: "Moodboard",
    emoji: "🕯️",
    subtitle: "Textures, light, stillness & aesthetic anchors.",
    path: "/moodboard",
    bg: "bg-[#eb5c37]",
    text: "text-[#fff7ed]",
    desktopPos: "xl:bottom-[10%] xl:right-[9%]",
    rotateClass: "xl:rotate-3",
  },
];

export const BOOKS = [
  {
    title: "The Remnant Chronicles",
    author: "Mary E. Pearson",
    cover: trc,
  },
  {
    title: "Wolves of Mercy Falls",
    author: "Maggie Stiefvater",
    cover: wolves,
  },
  {
    title: "Blood For Blood",
    author: "Catherine Doyle",
    cover: bfb,
  },
  {
    title: "P.S. I Love You",
    author: "Cecelia Ahern",
    cover: ps,
  },
  {
    title: "A Thousand Splendid Suns",
    author: "Khaled Hosseini",
    cover: atss,
  },
];

export const READER_QUOTES = [
  "It can take years to mold a dream. It takes only a fraction of a second for it to be shattered.",
  "Maybe there were as many shades of love as the blues of the sky.",
  "If one can't be trusted in love, one can't be trusted in anything.",
  "Don't be afraid to fall in love again. Open your heart and follow where it leads you.",
  "To live is the rarest thing in the world. Most people exist, that's all.",
];

export const READING_ATMOSPHERE = [
  "Rainy Nights",
  "Quiet Music",
  "Candles",
  "Coffee & Silence",
  "Midnight Reading",
  "Warm Lamps",
  "Fantasy Worlds",
  "Annotated Pages",
];
