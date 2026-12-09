import { useEffect, useRef, useState } from "react";

/**
 * Experience page: rooms timeline, status colors, dress code.
 *
 *   <Experience onNavigate={(path) => navigate(path)} />
 *
 * Needs Tailwind. The "Rubik Wet Paint" font is imported below.
 * Animation uses only transform and opacity, so it stays on the GPU.
 */

const ROOMS = [
  { tag: "Interactive", title: "The Haunted Games", icon: "gamepad", description: "Icebreakers, dance-offs and mystery challenges lurk around every corner. The house always has another trick waiting." },
  { tag: "Main floor", title: "Sounds From Below", icon: "music", description: "Heavy Bollytech and hip-hop, sinister lighting, and a dance floor that refuses to stay dead. Follow the bass if you get lost." },
  { tag: "Non-alcoholic", title: "The Endless Feast", icon: "utensils", description: "Street-food favorites, curated bites and blood-red mocktails, served non-stop and strictly alcohol-free." },
  { tag: "Crowd moment", title: "Kiss Cam", icon: "heart", description: "A playful crowd moment built for big reactions. Pair up, pose, and let the room catch the best smiles." },
  { tag: "Photo sets", title: "Phantom Portraits", icon: "camera", description: "Black-and-red sets for outfit checks, group shots and portraits that may reveal more than expected." },
  { tag: "Peak hour", title: "Glow Sticks", icon: "sparkles", description: "When the beat peaks, grab a glow stick and light up the floor." },
];

const STATUS = [
  { label: "Single", color: "Green", hex: "#10b981", badge: "Open to vibe", description: "Single and happy to be spotted on the kiss cam." },
  { label: "Complicated", color: "Yellow", hex: "#f59e0b", badge: "Proceed with care", description: "It's complicated, so proceed with style and caution." },
  { label: "Taken", color: "Red", hex: "#ef4444", badge: "Locked in", description: "Locked in, and here to vibe without confusion." },
];

const DRESS = [
  { title: "Black base", subtitle: "Clean silhouette", description: "Start with black: cargos, denim, dresses, boots, oversized shirts, jackets or sharp streetwear." },
  { title: "Red accents", subtitle: "Make the look pop", description: "Add red through tops, laces, belts, nails, bandanas, lipstick, shades or layered accessories." },
  { title: "Main character finish", subtitle: "Confident, not extra", description: "Show up comfortable and camera-ready. The brief is simple: black and red, with presence." },
];

const HEAD = { fontFamily: "'Rubik Wet Paint', cursive" };
const EASE = "ease-[cubic-bezier(.22,1,.36,1)]";
const BAND = "polygon(0 0, 100% 0, calc(100% - 18px) 50%, 100% 100%, 0 100%, 18px 50%)";
const STRIPES = "repeating-linear-gradient(115deg, transparent 0 14px, rgba(0,0,0,.4) 14px 16px)";

/* ---------------------------- helpers ---------------------------- */

function useInView(threshold = 0.2, rootMargin = "0px 0px -8% 0px") {
  const ref = useRef(null);
  const [visible, setVisible] = useState(() => typeof IntersectionObserver === "undefined");
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setVisible(true); io.disconnect(); }
    }, { threshold, rootMargin });
    io.observe(el);
    return () => io.disconnect();
  }, [threshold, rootMargin]);
  return [ref, visible];
}

/** Opacity and transform only. `from` sets the direction it travels in from. */
function Reveal({ as: Tag = "div", from = "up", delay = 0, className = "", children, ...rest }) {
  const [ref, visible] = useInView();
  const hidden = { up: "translate-y-8", left: "-translate-x-10", right: "translate-x-10" }[from];
  return (
    <Tag
      ref={ref}
      style={{ transitionDelay: visible ? `${delay}ms` : "0ms" }}
      className={`transition-[opacity,transform] duration-1000 ${EASE} motion-reduce:transition-none ${visible ? "translate-x-0 translate-y-0 opacity-100" : `${hidden} opacity-0 motion-reduce:translate-x-0 motion-reduce:translate-y-0 motion-reduce:opacity-100`
        } ${className}`}
      {...rest}
    >
      {children}
    </Tag>
  );
}

/** Eases a spine fill toward the scroll position, written straight to the DOM. */
function useSpine(wrapRef, fillRef) {
  useEffect(() => {
    const wrap = wrapRef.current, fill = fillRef.current;
    if (!wrap || !fill) return;
    const still = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    let target = 0, value = 0, raf = 0;
    const measure = () => {
      const r = wrap.getBoundingClientRect();
      target = Math.min(Math.max((window.innerHeight * 0.6 - r.top) / r.height, 0), 1);
    };
    const tick = () => {
      value += (target - value) * (still ? 1 : 0.1);
      fill.style.transform = `scaleY(${value})`;
      raf = Math.abs(target - value) > 0.0005 ? requestAnimationFrame(tick) : 0;
    };
    const onScroll = () => { measure(); if (!raf) raf = requestAnimationFrame(tick); };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); cancelAnimationFrame(raf); };
  }, [wrapRef, fillRef]);
}

const ICONS = {
  gamepad: <><rect x="2" y="6" width="20" height="12" rx="4" /><path d="M6 12h4M8 10v4M15 11h.01M17 13h.01" /></>,
  music: <><path d="M9 18V5l12-2v13" /><circle cx="6" cy="18" r="3" /><circle cx="18" cy="16" r="3" /></>,
  utensils: <path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2M7 2v20M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7" />,
  heart: <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />,
  camera: <><path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3Z" /><circle cx="12" cy="13" r="3" /></>,
  sparkles: <path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3L12 3Z" />,
};

function Icon({ name, className = "h-5 w-5" }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      {ICONS[name] ?? ICONS.sparkles}
    </svg>
  );
}

/**
 * One stop on the timeline: diamond node, connector, and a flat panel.
 * Hover is read from a stationary wrapper (`group`) while the article inside
 * moves, so the hit area never shifts under the cursor and can't flicker.
 */
function Stop({ room, index }) {
  const left = index % 2 === 0; // desktop: even stops sit left of the spine
  const [ref, lit] = useInView(0.5, "0px 0px -25% 0px");
  return (
    <li ref={ref} className="relative pb-10 last:pb-0">
      <span
        aria-hidden="true"
        className={`absolute left-4 top-[1.15rem] z-10 h-3 w-3 -translate-x-1/2 rotate-45 border transition-[transform,background-color,border-color,box-shadow] duration-700 ${EASE} motion-reduce:transition-none md:left-1/2 ${lit ? "scale-125 border-red-300 bg-red-500 shadow-[0_0_18px_rgba(239,68,68,.9)]" : "border-red-900 bg-black"
          }`}
      />
      <span
        aria-hidden="true"
        className={`absolute left-4 top-6 h-px w-10 bg-red-500/60 transition-transform delay-150 duration-700 ${EASE} motion-reduce:transition-none md:left-1/2 md:w-14 ${left ? "origin-left md:-translate-x-full md:origin-right" : "origin-left"
          } ${lit ? "scale-x-100" : "scale-x-0"}`}
      />
      <Reveal
        from={left ? "left" : "right"}
        className={`ml-14 md:ml-0 md:w-1/2 ${left ? "md:pr-[4.5rem]" : "md:ml-[50%] md:pl-[4.5rem]"}`}
      >
        <div className="group">
          <article
            tabIndex={0}
            className={`relative flex gap-4 bg-gradient-to-r from-red-950/40 to-transparent p-5 outline-none transition-transform duration-500 ${EASE} will-change-transform group-hover:translate-x-1 focus-visible:translate-x-1 focus-visible:ring-1 focus-visible:ring-red-400 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0 motion-reduce:focus-visible:translate-x-0 ${left ? "md:flex-row-reverse md:bg-gradient-to-l md:text-right md:group-hover:-translate-x-1 md:focus-visible:-translate-x-1" : ""
              }`}
          >
            {/* edge accent: a base line plus a bright one that fades in (opacity only) */}
            <span aria-hidden="true" className={`absolute inset-y-0 w-0.5 bg-red-700/70 ${left ? "left-0 md:left-auto md:right-0" : "left-0"}`} />
            <span aria-hidden="true" className={`absolute inset-y-0 w-0.5 bg-red-400 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-within:opacity-100 ${left ? "left-0 md:left-auto md:right-0" : "left-0"}`} />
            <Icon name={room.icon} className="mt-0.5 h-6 w-6 shrink-0 text-red-400" />
            <div>
              <p className="text-xs font-medium text-red-400/80">{room.tag}</p>
              <h3 className="mt-1 text-lg font-semibold text-zinc-100">{room.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">{room.description}</p>
            </div>
          </article>
        </div>
      </Reveal>
    </li>
  );
}

/* ------------------------------ page ------------------------------ */

export default function Experience({ onNavigate }) {
  const [active, setActive] = useState(0);
  const current = STATUS[active];
  const timelineRef = useRef(null);
  const fillRef = useRef(null);
  const [dressRef, dressVisible] = useInView(0.35);
  useSpine(timelineRef, fillRef);

  const handleInvite = (e) => {
    if (onNavigate) { e.preventDefault(); onNavigate("/contact"); }
  };

  return (
    <div className="relative z-10 text-zinc-200">
      <style>{`
        @import url("https://fonts.googleapis.com/css2?family=Rubik+Wet+Paint&display=swap");
        @keyframes expWord { from { transform: translateY(105%); } to { transform: translateY(0); } }
        @keyframes expFade { from { opacity: 0; transform: translateY(14px); } to { opacity: 1; transform: none; } }
        @keyframes expBob { 0%,100% { transform: translateY(0); } 50% { transform: translateY(8px); } }
        @keyframes expSwap { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: none; } }
        @keyframes expShine { from { transform: translateX(-150%) skewX(-20deg); } to { transform: translateX(500%) skewX(-20deg); } }
        .exp-word { display: inline-block; transform: translateY(105%); animation: expWord 1.1s cubic-bezier(.22,1,.36,1) forwards; animation-delay: calc(var(--i) * 120ms + 100ms); }
        .exp-fade { opacity: 0; animation: expFade 1s cubic-bezier(.22,1,.36,1) forwards; }
        .exp-bob { animation: expBob 2s ease-in-out infinite; }
        .exp-swap { animation: expSwap .5s cubic-bezier(.22,1,.36,1) both; }
        .exp-cta::after { content: ""; position: absolute; inset: 0 auto 0 0; width: 20%; background: linear-gradient(90deg, transparent, rgba(255,255,255,.35), transparent); transform: translateX(-150%) skewX(-20deg); pointer-events: none; }
        .exp-cta:hover::after { animation: expShine .9s ease-out; }
        @media (prefers-reduced-motion: reduce) {
          .exp-word { transform: none; animation: none; }
          .exp-fade { opacity: 1; animation: none; }
          .exp-bob, .exp-swap, .exp-cta:hover::after { animation: none; }
        }
      `}</style>

      {/* Static ambient glow: no blur filters, so scrolling stays smooth */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{ background: "radial-gradient(60% 40% at 15% 8%, rgba(185,28,28,.22), transparent 70%), radial-gradient(50% 35% at 90% 60%, rgba(127,29,29,.2), transparent 70%)" }}
      />

      <div className="mx-auto max-w-5xl px-4 pb-32 sm:px-6">
        {/* ---------------- Hero ---------------- */}
        <section aria-labelledby="exp-title" className="relative flex min-h-[72vh] flex-col items-center justify-center text-center">
          <p className="exp-fade text-sm font-medium text-red-400" style={{ animationDelay: "50ms" }}>Beyond the door</p>
          <h1 id="exp-title" className="mt-4 text-5xl leading-[1.15] tracking-wide text-[#ef6a73] drop-shadow-[0_0_30px_rgba(220,38,38,.4)] sm:text-6xl md:text-8xl" style={HEAD}>
            {["What", "awaits", "you"].map((w, i) => (
              <span key={w} className="mr-[0.25em] inline-block overflow-hidden pb-[0.12em] align-bottom last:mr-0">
                <span className="exp-word" style={{ "--i": i }}>{w}</span>
              </span>
            ))}
          </h1>
          <p className="exp-fade mt-6 max-w-md text-base leading-relaxed text-zinc-400" style={{ animationDelay: "800ms" }}>
            Six rooms, one pulse. Follow the line from the first door to the last.
          </p>
          <span aria-hidden="true" className="exp-fade absolute bottom-6" style={{ animationDelay: "1.2s" }}>
            <span className="exp-bob block h-10 w-px bg-gradient-to-b from-red-500 to-transparent" />
          </span>
        </section>

        {/* ---------------- Rooms timeline ---------------- */}
        <section aria-labelledby="rooms-title" className="mt-8">
          <Reveal className="mb-12 md:text-center">
            <h2 id="rooms-title" className="text-3xl text-zinc-100 sm:text-4xl" style={HEAD}>The rooms</h2>
            <p className="mt-3 text-zinc-400">Each one has its own mood. Wander in order or skip ahead.</p>
          </Reveal>

          <div ref={timelineRef} className="relative">
            <div aria-hidden="true" className="absolute bottom-0 left-4 top-0 w-px -translate-x-1/2 bg-white/10 md:left-1/2">
              <div ref={fillRef} className="h-full origin-top bg-gradient-to-b from-red-400 to-red-700 will-change-transform" style={{ transform: "scaleY(0)" }} />
            </div>
            <ol>
              {ROOMS.map((room, i) => <Stop key={room.title} room={room} index={i} />)}
            </ol>
          </div>
        </section>

        {/* ---------------- Status colors ---------------- */}
        <section aria-labelledby="status-title" className="mt-32">
          <Reveal className="md:text-center">
            <h2 id="status-title" className="text-3xl text-zinc-100 sm:text-4xl" style={HEAD}>Pick your signal</h2>
            <p className="mt-3 max-w-md text-zinc-400 md:mx-auto">Everyone gets a wristband color. Tap one to try it on.</p>
          </Reveal>

          <Reveal delay={120} className="mt-10">
            {/* three wristbands; the chosen one is lit, the others recede */}
            <div role="radiogroup" aria-label="Relationship status" className="mx-auto flex max-w-xl flex-col gap-3">
              {STATUS.map((s, i) => {
                const on = active === i;
                return (
                  <button
                    key={s.label}
                    type="button"
                    role="radio"
                    aria-checked={on}
                    onClick={() => setActive(i)}
                    className={`relative h-16 w-full outline-none transition-[transform,opacity] duration-500 ${EASE} focus-visible:opacity-100 focus-visible:ring-2 focus-visible:ring-white/60 motion-reduce:transition-none ${on ? "scale-100 opacity-100" : "scale-[0.96] opacity-35 hover:opacity-70"
                      }`}
                  >
                    <span aria-hidden="true" className="absolute inset-0" style={{ backgroundColor: s.hex, clipPath: BAND }} />
                    <span aria-hidden="true" className="absolute inset-0 opacity-25" style={{ backgroundImage: STRIPES, clipPath: BAND }} />
                    <span
                      aria-hidden="true"
                      className={`absolute left-8 top-1/2 h-2.5 w-2.5 -translate-y-1/2 rotate-45 bg-black/75 transition-[transform,opacity] duration-500 ${EASE} motion-reduce:transition-none ${on ? "scale-100 opacity-100" : "scale-0 opacity-0"}`}
                    />
                    <span className="relative flex h-full items-center justify-between pl-14 pr-10 text-black/80">
                      <span className="text-base font-bold">{s.label}</span>
                      <span className="text-sm font-bold">{s.color}</span>
                    </span>
                  </button>
                );
              })}
            </div>

            <div key={active} className="exp-swap mx-auto mt-8 max-w-xl text-center" aria-live="polite">
              <p className="text-sm font-semibold" style={{ color: current.hex }}>{current.badge}</p>
              <p className="mt-1 text-zinc-400">{current.description}</p>
            </div>
          </Reveal>
        </section>

        {/* ---------------- Dress code ---------------- */}
        <section aria-labelledby="dress-title" className="mt-32">
          <Reveal className="md:text-center">
            <h2 id="dress-title" className="text-3xl text-[#f08389] sm:text-4xl" style={HEAD}>Black and red dress code</h2>
            <p className="mt-3 text-zinc-400">Dress like you're the lead, not the extra. Build the look in three steps.</p>
          </Reveal>

          <div ref={dressRef} className="relative mt-14">
            <div aria-hidden="true" className="absolute inset-x-0 top-0 hidden h-px bg-white/10 sm:block">
              <div className={`h-full origin-left bg-gradient-to-r from-red-700 via-red-400 to-red-700 transition-transform duration-[1800ms] ${EASE} motion-reduce:transition-none`} style={{ transform: dressVisible ? "scaleX(1)" : "scaleX(0)" }} />
            </div>
            <ol className="grid grid-cols-1 divide-y divide-white/10 border-x border-b border-white/10 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
              {DRESS.map((d, i) => (
                <li key={d.title} className="relative bg-gradient-to-b from-red-950/30 to-transparent px-6 pb-8 pt-10 transition-colors duration-500 hover:from-red-950/60">
                  <span
                    aria-hidden="true"
                    className={`absolute left-6 top-0 hidden h-3 w-3 -translate-y-1/2 rotate-45 border border-red-300 bg-red-500 shadow-[0_0_14px_rgba(239,68,68,.8)] transition-[transform,opacity] duration-700 ${EASE} motion-reduce:transition-none sm:block ${dressVisible ? "scale-100 opacity-100" : "scale-0 opacity-0"}`}
                    style={{ transitionDelay: dressVisible ? `${i * 500 + 200}ms` : "0ms" }}
                  />
                  <p className="text-xs font-medium text-red-400/80">Step {i + 1}</p>
                  <h3 className="mt-2 text-lg font-semibold text-zinc-100">{d.title}</h3>
                  <p className="mt-1 text-sm text-red-300/80">{d.subtitle}</p>
                  <p className="mt-4 text-sm leading-relaxed text-zinc-400">{d.description}</p>
                </li>
              ))}
            </ol>
          </div>

          <Reveal className="mt-20 flex justify-center">
            <a
              href="/contact"
              onClick={handleInvite}
              style={{ clipPath: "polygon(14px 0, 100% 0, 100% calc(100% - 14px), calc(100% - 14px) 100%, 0 100%, 0 14px)" }}
              className={`exp-cta group relative inline-flex items-center gap-2.5 overflow-hidden bg-gradient-to-r from-[#8b1122] via-[#c8192f] to-[#a11224] px-10 py-4 text-sm font-semibold text-white outline-none transition-[transform,filter] duration-500 ${EASE} hover:-translate-y-0.5 hover:brightness-125 focus-visible:brightness-125 active:scale-[0.97] motion-reduce:transition-none`}
            >
              <Icon name="sparkles" className="h-4 w-4 transition-transform duration-700 group-hover:rotate-180" />
              Answer the invitation
            </a>
          </Reveal>
        </section>
      </div>
    </div>
  );
}