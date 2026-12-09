const ROOMS = [
  {
    title: "The Haunted Games",
    description:
      "Interactive games, icebreakers, and challenges lurk around every corner. From dance-offs to mystery games, the house always has another trick waiting.",
    icon: "gamepad",
  },
  {
    title: "Sounds From Below",
    description:
      "Heavy Bollytech and hip-hop beats, sinister lighting, and a dance floor that refuses to stay dead. Follow the bass if you lose your way.",
    icon: "music",
  },
  {
    title: "The Endless Feast",
    description:
      "Non-stop food and blood-red mocktails to keep your energy alive. Street-food favorites and curated bites, all strictly non-alcoholic.",
    icon: "utensils",
  },
  {
    title: "Kiss Cam",
    description:
      "A playful crowd moment built for main character reactions. Pair up, pose, and let the room catch the best smiles.",
    icon: "heart",
  },
  {
    title: "Phantom Portraits",
    description:
      "Black-and-red photo sets for outfit checks, group shots, and portraits that may reveal more than expected.",
    icon: "camera",
  },
  {
    title: "Glow Sticks",
    description:
      "Grab a glow stick when the beat peaks and light up the dance floor in black-and-red style.",
    icon: "sparkles",
  },
];

const STATUS_COLORS = [
  {
    label: "Single",
    description: "Green means single and open to being spotted on the kiss cam.",
    border: "border-emerald-500/40 hover:border-emerald-400/70",
    ring: "border-emerald-400/80 bg-emerald-950/30 shadow-[0_0_24px_rgba(16,185,129,0.28)]",
    titleColor: "text-emerald-400",
  },
  {
    label: "Complicated",
    description: "Yellow means it is complicated, so proceed with style and caution.",
    border: "border-amber-500/40 hover:border-amber-400/70",
    ring: "border-amber-400/80 bg-amber-950/30 shadow-[0_0_24px_rgba(245,158,11,0.28)]",
    titleColor: "text-amber-400",
  },
  {
    label: "Taken",
    description: "Red means taken, locked in, and here to vibe without confusion.",
    border: "border-red-500/40 hover:border-red-400/70",
    ring: "border-red-500/80 bg-red-950/30 shadow-[0_0_24px_rgba(239,68,68,0.28)]",
    titleColor: "text-red-400",
  },
];

const DRESS_CODE = [
  {
    title: "Black Base",
    subtitle: "Lead energy, clean silhouette",
    description:
      "Start with black fits: cargos, denim, dresses, boots, oversized shirts, jackets, or sharp streetwear.",
    swatch: "border-red-600/80 bg-black shadow-[0_0_22px_rgba(220,38,38,0.45)]",
    cardBg: "from-zinc-950/90 to-red-950/20 border-red-950/60",
  },
  {
    title: "Red Accents",
    subtitle: "Make the look pop",
    description:
      "Add red through tops, laces, belts, nails, bandanas, lipstick, shades, or layered accessories.",
    swatch: "border-zinc-200/70 bg-black shadow-[0_0_22px_rgba(255,255,255,0.25)]",
    cardBg: "from-zinc-900/70 to-zinc-950/90 border-zinc-700/50",
  },
  {
    title: "Main Character Finish",
    subtitle: "No extra energy",
    description:
      "Show up confident, comfortable, and camera-ready. The brief is simple: black and red, with presence.",
    swatch: "border-red-600/80 bg-black shadow-[0_0_22px_rgba(220,38,38,0.45)]",
    cardBg: "from-red-950/40 to-zinc-950/90 border-red-900/60",
  },
];

function RoomIcon({ name }) {
  const cls = "h-4 w-4 text-red-400";
  switch (name) {
    case "gamepad":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" className={cls} aria-hidden="true">
          <rect x="2" y="6" width="20" height="12" rx="4" />
          <path d="M6 12h4M8 10v4M15 11h.01M17 13h.01" />
        </svg>
      );
    case "music":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" className={cls} aria-hidden="true">
          <path d="M9 18V5l12-2v13" />
          <circle cx="6" cy="18" r="3" />
          <circle cx="18" cy="16" r="3" />
        </svg>
      );
    case "utensils":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" className={cls} aria-hidden="true">
          <path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2M7 2v20M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7" />
        </svg>
      );
    case "heart":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" className={cls} aria-hidden="true">
          <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
        </svg>
      );
    case "camera":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" className={cls} aria-hidden="true">
          <path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3Z" />
          <circle cx="12" cy="13" r="3" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" className={cls} aria-hidden="true">
          <path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3L12 3Z" />
        </svg>
      );
  }
}

export default function Experience({ onNavigate }) {
  const handlePassClick = (e) => {
    if (onNavigate) {
      e.preventDefault();
      onNavigate("/passes");
    }
  };

  return (
    <div className="relative z-10 mx-auto max-w-5xl px-4 pb-24 pt-12 sm:px-6">
      {/* Section 1: WHAT AWAITS YOU */}
      <section className="text-center">
        <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-red-900/60 bg-red-950/30 px-4 py-1 text-[10px] font-semibold uppercase tracking-[0.26em] text-red-400">
          <span className="h-1.5 w-1.5 rotate-45 bg-red-500" aria-hidden="true" />
          <span>BEYOND THE DOOR</span>
        </div>

        <h1
          className="text-4xl uppercase tracking-wide text-[#e85d66] drop-shadow-[0_0_24px_rgba(220,38,38,0.3)] sm:text-5xl md:text-6xl"
          style={{ fontFamily: "'Rubik Wet Paint', cursive" }}
        >
          WHAT AWAITS YOU
        </h1>

        <p className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-zinc-400">
          Six rooms. One pulse. A black-and-red party experience designed to follow you home.
        </p>

        <div className="mt-10 grid grid-cols-1 gap-5 text-left sm:grid-cols-2 lg:grid-cols-3">
          {ROOMS.map((room) => (
            <article
              key={room.title}
              className="group rounded-2xl border border-red-950/60 bg-[#0d0607]/85 p-6 backdrop-blur-sm transition-all duration-200 hover:border-red-800/70 hover:bg-[#14080a]/90"
            >
              <div className="mb-5 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-red-900/50 bg-red-950/45 transition-transform duration-200 group-hover:scale-105">
                <RoomIcon name={room.icon} />
              </div>
              <h2 className="text-base font-bold text-zinc-100">{room.title}</h2>
              <p className="mt-2.5 text-xs leading-relaxed text-zinc-400">
                {room.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* Section 2: STATUS COLORS */}
      <section className="mt-20 rounded-2xl border border-red-950/60 bg-[#0b0506]/85 p-6 text-center backdrop-blur-sm sm:p-10">
        <h2
          className="text-2xl uppercase tracking-wide text-zinc-100 sm:text-3xl"
          style={{ fontFamily: "'Rubik Wet Paint', cursive" }}
        >
          STATUS COLORS
        </h2>
        <p className="mt-2 text-xs text-zinc-400 sm:text-sm">
          A simple color code for the night.
        </p>

        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-3">
          {STATUS_COLORS.map((item) => (
            <div
              key={item.label}
              className={`flex flex-col items-center rounded-xl border bg-black/55 px-5 py-7 transition-colors ${item.border}`}
            >
              <div className={`mb-4 h-12 w-12 rounded-full border ${item.ring}`} aria-hidden="true" />
              <h3 className={`text-sm font-bold ${item.titleColor}`}>{item.label}</h3>
              <p className="mt-2 text-[11px] leading-relaxed text-zinc-400">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Section 3: BLACK & RED DRESS CODE */}
      <section className="mt-20 text-center">
        <h2
          className="text-3xl uppercase tracking-wide text-[#f08389] drop-shadow-[0_0_20px_rgba(220,38,38,0.25)] sm:text-4xl"
          style={{ fontFamily: "'Rubik Wet Paint', cursive" }}
        >
          BLACK &amp; RED DRESS CODE
        </h2>
        <p className="mt-2.5 text-xs text-zinc-400 sm:text-sm">
          Dress like you&apos;re the lead, not the extra.
        </p>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-3">
          {DRESS_CODE.map((item) => (
            <article
              key={item.title}
              className={`flex flex-col items-center rounded-2xl border bg-gradient-to-b px-6 py-8 backdrop-blur-sm ${item.cardBg}`}
            >
              <div className={`mb-5 h-11 w-11 rounded-xl border ${item.swatch}`} aria-hidden="true" />
              <h3 className="text-sm font-bold text-zinc-100">{item.title}</h3>
              <p className="mt-1 text-[11px] font-medium text-zinc-400">{item.subtitle}</p>
              <p className="mt-4 text-[11px] leading-relaxed text-zinc-400">
                {item.description}
              </p>
            </article>
          ))}
        </div>

        {/* CTA Button */}
        <div className="mt-12 flex justify-center">
          <a
            href="/passes"
            onClick={handlePassClick}
            className="inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-[#8b1122] via-[#c8192f] to-[#a11224] px-8 py-3.5 text-xs font-bold uppercase tracking-[0.2em] text-white shadow-[0_0_30px_-4px_rgba(220,38,38,0.65)] ring-1 ring-red-500/40 transition-all duration-200 hover:brightness-115 hover:shadow-[0_0_38px_-2px_rgba(239,68,68,0.8)] active:scale-[0.98]"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-4 w-4" aria-hidden="true">
              <path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3L12 3Z" />
            </svg>
            <span>ANSWER THE INVITATION</span>
          </a>
        </div>
      </section>
    </div>
  );
}
