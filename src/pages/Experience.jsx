const ROOMS = [
  {
    num: "01",
    tag: "INTERACTIVE",
    title: "The Haunted Games",
    description:
      "Interactive games, icebreakers, and challenges lurk around every corner. From dance-offs to mystery games, the house always has another trick waiting.",
    icon: "gamepad",
  },
  {
    num: "02",
    tag: "MAIN FLOOR",
    title: "Sounds From Below",
    description:
      "Heavy Bollytech and hip-hop beats, sinister lighting, and a dance floor that refuses to stay dead. Follow the bass if you lose your way.",
    icon: "music",
  },
  {
    num: "03",
    tag: "NON-ALCOHOLIC",
    title: "The Endless Feast",
    description:
      "Non-stop food and blood-red mocktails to keep your energy alive. Street-food favorites and curated bites, all strictly non-alcoholic.",
    icon: "utensils",
  },
  {
    num: "04",
    tag: "CROWD MOMENT",
    title: "Kiss Cam",
    description:
      "A playful crowd moment built for main character reactions. Pair up, pose, and let the room catch the best smiles.",
    icon: "heart",
  },
  {
    num: "05",
    tag: "PHOTO SETS",
    title: "Phantom Portraits",
    description:
      "Black-and-red photo sets for outfit checks, group shots, and portraits that may reveal more than expected.",
    icon: "camera",
  },
  {
    num: "06",
    tag: "PEAK HOUR",
    title: "Glow Sticks",
    description:
      "Grab a glow stick when the beat peaks and light up the dance floor in black-and-red style.",
    icon: "sparkles",
  },
];

const STATUS_COLORS = [
  {
    label: "Single",
    badge: "OPEN TO VIBE",
    description: "Green means single and open to being spotted on the kiss cam.",
    border: "border-emerald-500/35 hover:border-emerald-400/75",
    activeBorder: "border-emerald-400 bg-emerald-950/20 shadow-[0_0_32px_-8px_rgba(16,185,129,0.45)]",
    ring: "border-emerald-400/80 bg-emerald-950/40 shadow-[0_0_26px_rgba(16,185,129,0.35)]",
    pulse: "bg-emerald-400/35",
    dot: "bg-emerald-400",
    titleColor: "text-emerald-400",
  },
  {
    label: "Complicated",
    badge: "PROCEED WITH CARE",
    description: "Yellow means it is complicated, so proceed with style and caution.",
    border: "border-amber-500/35 hover:border-amber-400/75",
    activeBorder: "border-amber-400 bg-amber-950/20 shadow-[0_0_32px_-8px_rgba(245,158,11,0.45)]",
    ring: "border-amber-400/80 bg-amber-950/40 shadow-[0_0_26px_rgba(245,158,11,0.35)]",
    pulse: "bg-amber-400/35",
    dot: "bg-amber-400",
    titleColor: "text-amber-400",
  },
  {
    label: "Taken",
    badge: "LOCKED IN",
    description: "Red means taken, locked in, and here to vibe without confusion.",
    border: "border-red-500/35 hover:border-red-400/75",
    activeBorder: "border-red-500 bg-red-950/25 shadow-[0_0_32px_-8px_rgba(239,68,68,0.45)]",
    ring: "border-red-500/80 bg-red-950/40 shadow-[0_0_26px_rgba(239,68,68,0.35)]",
    pulse: "bg-red-500/35",
    dot: "bg-red-500",
    titleColor: "text-red-400",
  },
];

const DRESS_CODE = [
  {
    step: "01 · BASE",
    title: "Black Base",
    subtitle: "Lead energy, clean silhouette",
    description:
      "Start with black fits: cargos, denim, dresses, boots, oversized shirts, jackets, or sharp streetwear.",
    swatch: "border-red-600/80 bg-black shadow-[0_0_24px_rgba(220,38,38,0.45)]",
    innerDot: "bg-red-600/80",
    cardBg: "from-zinc-950/90 via-[#100507]/85 to-red-950/25 border-red-950/60 hover:border-red-700/70",
  },
  {
    step: "02 · ACCENT",
    title: "Red Accents",
    subtitle: "Make the look pop",
    description:
      "Add red through tops, laces, belts, nails, bandanas, lipstick, shades, or layered accessories.",
    swatch: "border-zinc-200/75 bg-black shadow-[0_0_24px_rgba(255,255,255,0.25)]",
    innerDot: "bg-zinc-200/85",
    cardBg: "from-zinc-900/75 via-zinc-950/90 to-zinc-950/95 border-zinc-700/50 hover:border-zinc-500/70",
  },
  {
    step: "03 · FINISH",
    title: "Main Character Finish",
    subtitle: "No extra energy",
    description:
      "Show up confident, comfortable, and camera-ready. The brief is simple: black and red, with presence.",
    swatch: "border-red-600/80 bg-black shadow-[0_0_24px_rgba(220,38,38,0.45)]",
    innerDot: "bg-red-500",
    cardBg: "from-red-950/40 via-[#120507]/85 to-zinc-950/90 border-red-900/60 hover:border-red-600/70",
  },
];

function useInView(threshold = 0.14) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(() => typeof IntersectionObserver === "undefined");

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  return [ref, visible];
}

function RoomIcon({ name }) {
  const cls = "h-4 w-4 text-red-400 transition-transform duration-300 group-hover:scale-110";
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
  const [roomsRef, roomsVisible] = useInView(0.1);
  const [statusRef, statusVisible] = useInView(0.15);
  const [dressRef, dressVisible] = useInView(0.15);
  const [selectedStatus, setSelectedStatus] = useState("Single");

  const handlePassClick = (e) => {
    if (onNavigate) {
      e.preventDefault();
      onNavigate("/contact");
    }
  };

  return (
      <div className="relative z-10 mx-auto max-w-6xl px-4 pb-24 pt-12 sm:px-6">
        <style>{`
        @keyframes expFadeUp {
          from { opacity: 0; transform: translateY(18px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes expPulseRing {
          0%, 100% { transform: scale(1); opacity: 0.55; }
          50% { transform: scale(1.26); opacity: 0; }
        }
        .exp-enter {
          animation: expFadeUp 0.7s cubic-bezier(0.22, 1, 0.36, 1) both;
        }
        .exp-pulse-ring {
          animation: expPulseRing 2.8s cubic-bezier(0.4, 0, 0.2, 1) infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .exp-enter, .exp-pulse-ring { animation: none; }
        }
      `}</style>

        {/* Section 1: WHAT AWAITS YOU */}
            <section ref={roomsRef} className="text-center">
              <div className="exp-enter mb-4 inline-flex items-center gap-2 rounded-full border border-red-900/60 bg-red-950/35 px-4 py-1 text-[10px] font-semibold uppercase tracking-[0.26em] text-red-400 shadow-[0_0_20px_-6px_rgba(220,38,38,0.5)]">
                <span className="h-1.5 w-1.5 rotate-45 bg-red-500" aria-hidden="true" />
                <span>BEYOND THE DOOR</span>
              </div>

              <h1
                className="exp-enter text-4xl uppercase tracking-wide text-[#e85d66] drop-shadow-[0_0_28px_rgba(220,38,38,0.35)] sm:text-5xl md:text-6xl"
                style={{ fontFamily: "'Rubik Wet Paint', cursive", animationDelay: "80ms" }}
              >
                WHAT AWAITS YOU
              </h1>

                <p
                  className="exp-enter mx-auto mt-4 max-w-lg text-sm leading-relaxed text-zinc-400"
                  style={{ animationDelay: "160ms" }}
                >
                  Six rooms. One pulse. A black-and-red party experience designed to follow you home.
                </p>

                    <div className="mt-12 grid grid-cols-1 gap-5 text-left sm:grid-cols-2 lg:grid-cols-3">
                      {ROOMS.map((room, idx) => (
                        <article
                          key={room.title}
                          style={{ transitionDelay: `${idx * 75}ms` }}
                          className={[
                            "group relative overflow-hidden rounded-2xl border border-red-950/60 bg-[#0d0607]/85 p-6 backdrop-blur-md",
                            "transition-all duration-500 ease-out hover:-translate-y-1.5 hover:border-red-700/75 hover:bg-[#15080a]/95 hover:shadow-[0_18px_40px_-16px_rgba(220,38,38,0.4)]",
                            roomsVisible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0",
                          ].join(" ")}
                        >
                            {/* Top hover hairline */}
                            <div
                              aria-hidden="true"
                              className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-red-500/70 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                            />

                            <div className="mb-5 flex items-center justify-between">
                              <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-red-900/50 bg-red-950/45 transition-colors duration-300 group-hover:border-red-600/70 group-hover:bg-red-900/40">
                                <RoomIcon name={room.icon} />
                              </div>
                              <div className="flex items-center gap-2">
                                <span className="text-[9px] font-semibold uppercase tracking-[0.2em] text-zinc-500 transition-colors group-hover:text-red-400/90">
                                  {room.tag}
                                </span>
                                <span className="font-mono text-xs font-bold text-red-950 transition-colors group-hover:text-red-800">
                                  {room.num}
                                </span>
                              </div>
                            </div>

                            <h2 className="text-base font-bold text-zinc-100 transition-colors group-hover:text-white">
                              {room.title}
                            </h2>
                            <p className="mt-2.5 text-xs leading-relaxed text-zinc-400">
                              {room.description}
                            </p>
                        </article>
                      ))}
                    </div>
      </section>

                {/* Section 2: STATUS COLORS */}
                  <section
                    ref={statusRef}
                    className={[
                      "mt-24 rounded-2xl border border-red-950/60 bg-[#0b0506]/85 p-6 text-center backdrop-blur-md transition-all duration-700 ease-out sm:p-10",
                      statusVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0",
                    ].join(" ")}
                  >
                    <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-red-400/80">
                      PICK YOUR SIGNAL
                    </p>
                    <h2
                      className="mt-2 text-2xl uppercase tracking-wide text-zinc-100 sm:text-3xl"
                      style={{ fontFamily: "'Rubik Wet Paint', cursive" }}
                    >
                      STATUS COLORS
                    </h2>
                    <p className="mt-2 text-xs text-zinc-400 sm:text-sm">
                      A simple color code for the night. Tap a status to preview your wristband.
                    </p>

                    <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-3">
                      {STATUS_COLORS.map((item, idx) => {
                        const active = selectedStatus === item.label;
                        return (
                          <button
                            key={item.label}
                            type="button"
                            onClick={() => setSelectedStatus(item.label)}
                            style={{ transitionDelay: `${idx * 90}ms` }}
                            className={[
                              "group flex flex-col items-center rounded-xl border bg-black/55 px-5 py-7 text-center transition-all duration-300 hover:-translate-y-1",
                              active ? item.activeBorder : item.border,
                              statusVisible ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0",
                            ].join(" ")}
                          >
                            <div className="relative mb-4 flex h-12 w-12 items-center justify-center">
                              <span
                                aria-hidden="true"
                                className={`exp-pulse-ring absolute inset-0 rounded-full ${item.pulse}`}
                              />
                              <div
                                className={`relative flex h-12 w-12 items-center justify-center rounded-full border transition-transform duration-300 group-hover:scale-105 ${item.ring}`}
                              >
                                <span className={`h-2.5 w-2.5 rounded-full ${item.dot}`} />
                              </div>
                            </div>
                            <span className="text-[9px] font-semibold uppercase tracking-[0.22em] text-zinc-500">
                              {item.badge}
                            </span>
                            <h3 className={`mt-1 text-sm font-bold ${item.titleColor}`}>{item.label}</h3>
                            <p className="mt-2 text-[11px] leading-relaxed text-zinc-400">
                              {item.description}
                            </p>
                          </button>
                        );
                      })}
                    </div>
                  </section>

                  {/* Section 3: BLACK & RED DRESS CODE */}
                    <section ref={dressRef} className="mt-24 text-center">
                      <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-red-400/80">
                        THE AESTHETIC
                      </p>
                      <h2
                        className="mt-2 text-3xl uppercase tracking-wide text-[#f08389] drop-shadow-[0_0_24px_rgba(220,38,38,0.28)] sm:text-4xl"
                        style={{ fontFamily: "'Rubik Wet Paint', cursive" }}
                      >
                        BLACK &amp; RED DRESS CODE
                      </h2>
                      <p className="mt-2.5 text-xs text-zinc-400 sm:text-sm">
                        Dress like you&apos;re the lead, not the extra.
                      </p>

                      <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-3">
                          {
                            DRESS_CODE.map((item, idx) => (
                              <article
                                key={item.title}
                                style={{ transitionDelay: `${idx * 90}ms` }}
                                className={[
                                  "group flex flex-col items-center rounded-2xl border bg-gradient-to-b px-6 py-8 backdrop-blur-md transition-all duration-500 ease-out hover:-translate-y-1.5",
                                  item.cardBg,
                                  dressVisible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0",
                                ].join(" ")}
                              >
                                <div
                                  className={`mb-5 flex h-12 w-12 items-center justify-center rounded-xl border transition-transform duration-300 group-hover:rotate-3 group-hover:scale-105 ${item.swatch}`}
                                  aria-hidden="true"
                                >
                                  <span className={`h-2.5 w-2.5 rounded-full ${item.innerDot}`} />
                                </div>
                                <span className="text-[9px] font-semibold uppercase tracking-[0.22em] text-zinc-500">
                                  {item.step}
                                </span>
                                <h3 className="mt-1.5 text-sm font-bold text-zinc-100">{item.title}</h3>
                                <p className="mt-1 text-[11px] font-medium text-zinc-400">{item.subtitle}</p>
                                <p className="mt-4 text-[11px] leading-relaxed text-zinc-400">
                                  {item.description}
                                </p>
                              </article>
                            ))
                          }
        </div>

                      {/* CTA Button */}
                      <div className="mt-12 flex justify-center">
                        <a
                          href="/contact"
                          onClick={handlePassClick}
                          className="group relative inline-flex items-center gap-2.5 overflow-hidden rounded-full bg-gradient-to-r from-[#8b1122] via-[#c8192f] to-[#a11224] px-8 py-3.5 text-xs font-bold uppercase tracking-[0.2em] text-white shadow-[0_0_30px_-4px_rgba(220,38,38,0.65)] ring-1 ring-red-500/40 transition-all duration-300 hover:-translate-y-0.5 hover:brightness-115 hover:shadow-[0_0_40px_-2px_rgba(239,68,68,0.85)] active:scale-[0.98]"
                        >
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-4 w-4 transition-transform duration-300 group-hover:rotate-12" aria-hidden="true">
                              <path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3L12 3Z" />
                            </svg>
                            <span>ANSWER THE INVITATION</span>
                        </a>
                      </div>
                    </section>
                  </div>
                  );
}
