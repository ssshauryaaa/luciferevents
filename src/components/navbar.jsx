import { useEffect, useLayoutEffect, useRef, useState } from "react";

/**
 * LUCIFER EVENTS Navbar v2 — React + Tailwind, no extra dependencies.
 *
 * Plain React / Vite:   <Navbar />
 * Next.js (App Router): <Navbar Link={Link} pathname={usePathname()} />   ("use client" at top of your file)
 * React Router:         <Navbar pathname={useLocation().pathname} Link={({ href, ...p }) => <RouterLink to={href} {...p} />} />
 *
 * New in this version:
 *  - Highlight pill follows your hover, snaps back to the active page on leave
 *  - Blood-line underline grows from the center on hover
 *  - Glitchy logo hover (red/white split + jitter)
 *  - CTA with shine sweep, idle glow pulse, ticket wiggle
 *  - Bar condenses + glows when you scroll, entrance animation on load
 *  - Drips speed up and stretch when the bar is hovered
 *  - Mobile menu: staggered link entrance, animated burger, closes on route change
 */

const LINKS = [
    { href: "/", label: "The Door" },
    { href: "/experience", label: "Hauntings" },
    { href: "/passes", label: "Passes" },
    { href: "/contact", label: "Contact" },
];

// min/max = stem length at rest / fully stretched (px in a 16-unit-wide drawing)
const DRIPS = [
    { left: "5%", w: 16, min: 8, max: 20, delay: "0s", dur: "9s" },
    { left: "18%", w: 12, min: 7, max: 13, delay: "3s", dur: "11s" },
    { left: "34%", w: 14, min: 8, max: 26, delay: "6s", dur: "12s" },
    { left: "52%", w: 11, min: 7, max: 12, delay: "1.5s", dur: "8s" },
    { left: "67%", w: 18, min: 9, max: 30, delay: "4.5s", dur: "13s" },
    { left: "81%", w: 13, min: 7, max: 16, delay: "7s", dur: "10s" },
    { left: "93%", w: 15, min: 8, max: 22, delay: "2s", dur: "9.5s" },
];

const f = (n) => +n.toFixed(2);

// One continuous shape: curved flare -> stem -> teardrop end. h = stem length.
const dripPath = (h) =>
    `M0 0 C4.5 0 6.4 1.5 6.4 6 L6.4 ${f(h)} C6.4 ${f(h + 0.8)} 4.4 ${f(h + 0.8)} 4.4 ${f(h + 2.4)} ` +
    `A3.6 3.6 0 0 0 11.6 ${f(h + 2.4)} C11.6 ${f(h + 0.8)} 9.6 ${f(h + 0.8)} 9.6 ${f(h)} ` +
    `L9.6 6 C9.6 1.5 11.5 0 16 0 Z`;

const KEY_TIMES = "0;.55;.62;.8;1";
const KEY_SPLINES = ".45 0 .55 1;0 0 1 1;.5 0 .5 1;0 0 1 1";

// Wavy blood line that sits on the border
const BAND =
    "M0 0 H1200 V3 C1160 3 1150 7 1110 7 C1070 7 1060 3 1020 3 C960 3 950 5 900 5 C850 5 840 2 790 2 " +
    "C740 2 730 6 680 6 C620 6 610 3 560 3 C500 3 490 7 440 7 C390 7 380 3 330 3 C270 3 260 5 210 5 " +
    "C150 5 140 2 90 2 C50 2 40 4 0 4 Z";

// Drip grows and sags, a droplet pinches off and falls, the drip springs back.
function Drip({ left, w, min, max, delay, dur, still }) {
    const vh = max + 6.5;
    const hs = [min, max, max, min, min];
    return (
        <svg
            viewBox={`0 0 16 ${vh}`}
            width={w}
            height={(w * vh) / 16}
            className="absolute"
            style={{ left, top: -1, overflow: "visible" }}
            aria-hidden="true"
        >
            <path d={dripPath(still ? min + 2 : min)} fill="url(#rd-blood)">
                {!still && (
                    <animate
                        attributeName="d"
                        dur={dur}
                        begin={delay}
                        repeatCount="indefinite"
                        calcMode="spline"
                        keyTimes={KEY_TIMES}
                        keySplines={KEY_SPLINES}
                        values={hs.map(dripPath).join(";")}
                    />
                )}
            </path>
            {/* wet highlight that rides the bulb */}
            <ellipse cx="6.7" cy={min + 3.4} rx="0.9" ry="1.4" fill="#fff" opacity="0.35">
                {!still && (
                    <animate
                        attributeName="cy"
                        dur={dur}
                        begin={delay}
                        repeatCount="indefinite"
                        calcMode="spline"
                        keyTimes={KEY_TIMES}
                        keySplines={KEY_SPLINES}
                        values={hs.map((h) => f(h + 3.4)).join(";")}
                    />
                )}
            </ellipse>
            {/* falling droplet */}
            {!still && (
                <circle cx="8" cy={max + 3.4} r="1.9" fill="url(#rd-blood)" opacity="0">
                    <animate
                        attributeName="cy"
                        dur={dur}
                        begin={delay}
                        repeatCount="indefinite"
                        calcMode="spline"
                        keyTimes="0;.62;1"
                        keySplines="0 0 1 1;.55 0 1 1"
                        values={`${max + 3.4};${max + 3.4};${max + 3.4 + 38}`}
                    />
                    <animate
                        attributeName="opacity"
                        dur={dur}
                        begin={delay}
                        repeatCount="indefinite"
                        keyTimes="0;.6;.62;.93;1"
                        values="0;0;.95;.6;0"
                    />
                </circle>
            )}
        </svg>
    );
}

function TicketIcon({ className = "" }) {
    return (
        <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={className}
            aria-hidden="true"
        >
            <path d="M3 8a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v2a2 2 0 0 0 0 4v2a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-2a2 2 0 0 0 0-4V8Z" />
            <path d="M14 6v2M14 11v2M14 16v2" />
        </svg>
    );
}

const LOGO_FONT = "'Cinzel', Georgia, serif";

export default function Navbar({
    links = LINKS,
    Link = "a",
    pathname,
    ctaHref = "/passes",
    ctaLabel = "Passes Coming Soon",
}) {
    const [path, setPath] = useState(pathname ?? "/");
    const [open, setOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [hovered, setHovered] = useState(null);
    const [pill, setPill] = useState({ left: 0, width: 0, ready: false });
    const [reduceMotion, setReduceMotion] = useState(false);
    const itemRefs = useRef({});

    useEffect(() => {
        const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
        const update = () => setReduceMotion(mq.matches);
        update();
        mq.addEventListener("change", update);
        return () => mq.removeEventListener("change", update);
    }, []);

    useEffect(() => {
        setPath(pathname ?? window.location.pathname);
        setOpen(false);
    }, [pathname]);

    const isActive = (href) =>
        href === "/" ? path === "/" : path === href || path.startsWith(href + "/");
    const activeHref = links.find((l) => isActive(l.href))?.href;
    const targetHref = hovered ?? activeHref;

    // Pill follows hover, falls back to the active link
    const measure = () => {
        const el = targetHref && itemRefs.current[targetHref];
        if (!el) return setPill((p) => ({ ...p, ready: false }));
        setPill({ left: el.offsetLeft, width: el.offsetWidth, ready: true });
    };
    useLayoutEffect(measure, [targetHref]);
    useEffect(() => {
        window.addEventListener("resize", measure);
        document.fonts?.ready.then(measure);
        return () => window.removeEventListener("resize", measure);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [targetHref]);

    // Condense on scroll
    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 12);
        onScroll();
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    // Escape closes menu, lock body scroll while open
    useEffect(() => {
        const onKey = (e) => e.key === "Escape" && setOpen(false);
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, []);
    useEffect(() => {
        document.body.style.overflow = open ? "hidden" : "";
        return () => {
            document.body.style.overflow = "";
        };
    }, [open]);

    const hoveringOther = hovered && hovered !== activeHref;

    return (
        <>
            <style>{`
        @import url("https://fonts.googleapis.com/css2?family=Racing+Sans+One&display=swap");

        /* blood glow */
        .rd-blood { filter: drop-shadow(0 2px 3px rgba(0,0,0,.65)); transition: filter .4s ease; }
        .rd-header:hover .rd-blood { filter: drop-shadow(0 2px 3px rgba(0,0,0,.65)) drop-shadow(0 0 6px rgba(220,38,38,.55)); }

        /* entrance */
        @keyframes rd-drop { from { transform: translateY(-100%); opacity: 0; } to { transform: translateY(0); opacity: 1; } }
        .rd-header { animation: rd-drop .7s cubic-bezier(.2,.8,.2,1) both; }

        /* logo glitch */
        @keyframes rd-glitch-a {
          0%,100% { clip-path: inset(0 0 0 0); transform: translate(0,0); }
          15% { clip-path: inset(10% 0 55% 0); transform: translate(-3px,-1px); }
          35% { clip-path: inset(60% 0 8% 0); transform: translate(3px,1px); }
          55% { clip-path: inset(30% 0 35% 0); transform: translate(-2px,0); }
          75% { clip-path: inset(75% 0 0 0); transform: translate(2px,-1px); }
        }
        @keyframes rd-glitch-b {
          0%,100% { clip-path: inset(0 0 0 0); transform: translate(0,0); }
          20% { clip-path: inset(55% 0 15% 0); transform: translate(3px,1px); }
          45% { clip-path: inset(5% 0 70% 0); transform: translate(-3px,0); }
          65% { clip-path: inset(40% 0 30% 0); transform: translate(2px,-1px); }
          85% { clip-path: inset(80% 0 0 0); transform: translate(-2px,1px); }
        }
        .rd-logo-layer { opacity: 0; pointer-events: none; }
        .rd-logo:hover .rd-logo-layer, .rd-logo:focus-visible .rd-logo-layer { opacity: 1; }
        .rd-logo:hover .rd-la, .rd-logo:focus-visible .rd-la { animation: rd-glitch-a .45s steps(1) infinite; }
        .rd-logo:hover .rd-lb, .rd-logo:focus-visible .rd-lb { animation: rd-glitch-b .45s steps(1) infinite; }
        .rd-logo-main { transition: transform .25s cubic-bezier(.2,.8,.2,1), text-shadow .25s ease, color .25s ease; }
        .rd-logo:hover .rd-logo-main { transform: skewX(-4deg) scale(1.04); color: #fff;
          text-shadow: 2px 2px 0 rgba(185,28,28,1), 0 0 22px rgba(239,68,68,.6) !important; }

        /* CTA */
        @keyframes rd-pulse {
          0%,100% { box-shadow: 0 4px 20px -6px rgba(220,38,38,.55); }
          50%     { box-shadow: 0 4px 28px -2px rgba(239,68,68,.85); }
        }
        @keyframes rd-shine { from { transform: translateX(-130%) skewX(-20deg); } to { transform: translateX(330%) skewX(-20deg); } }
        .rd-cta { animation: rd-pulse 3.2s ease-in-out infinite; }
        .rd-cta:hover { animation: none; }
        .rd-cta::after {
          content: ""; position: absolute; inset: 0 auto 0 0; width: 35%;
          background: linear-gradient(90deg, transparent, rgba(255,255,255,.35), transparent);
          transform: translateX(-130%) skewX(-20deg); pointer-events: none;
        }
        .rd-cta:hover::after { animation: rd-shine .8s ease-out; }
        @keyframes rd-wiggle { 0%,100% { transform: rotate(0); } 25% { transform: rotate(-16deg); } 50% { transform: rotate(10deg); } 75% { transform: rotate(-8deg); } }
        .rd-cta:hover .rd-ticket { animation: rd-wiggle .6s ease-in-out; }

        /* mobile stagger */
        @keyframes rd-item-in { from { opacity: 0; transform: translateX(-14px); } to { opacity: 1; transform: translateX(0); } }
        .rd-mobile-open .rd-mi { animation: rd-item-in .4s cubic-bezier(.2,.8,.2,1) both; animation-delay: calc(var(--i) * 60ms + 80ms); }

        @media (prefers-reduced-motion: reduce) {
          .rd-stem, .rd-bulb, .rd-header, .rd-cta, .rd-la, .rd-lb, .rd-mi { animation: none !important; }
          .rd-cta::after { display: none; }
        }
      `}</style>

            <header
                className={[
                    "rd-header fixed inset-x-0 top-0 z-50 border-b backdrop-blur-md transition-[background-color,border-color,box-shadow] duration-300",
                    scrolled
                        ? "border-red-800/80 bg-black/95 shadow-[0_8px_30px_-12px_rgba(220,38,38,0.45)]"
                        : "border-red-900/60 bg-black/85",
                ].join(" ")}
            >
                {/* blood: shared gradient, wavy line on the border, drips */}
                <svg width="0" height="0" className="absolute" aria-hidden="true">
                    <defs>
                        <linearGradient id="rd-blood" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0" stopColor="#5f0d0d" />
                            <stop offset="0.55" stopColor="#b01818" />
                            <stop offset="1" stopColor="#e23a3a" />
                        </linearGradient>
                    </defs>
                </svg>
                <div className="rd-blood pointer-events-none absolute inset-x-0 top-full" aria-hidden="true">
                    <svg
                        viewBox="0 0 1200 8"
                        preserveAspectRatio="none"
                        className="absolute inset-x-0 w-full"
                        style={{ top: -1, height: 7 }}
                    >
                        <path d={BAND} fill="url(#rd-blood)" />
                    </svg>
                    {DRIPS.map((d, i) => (
                        <Drip key={i} {...d} still={reduceMotion} />
                    ))}
                </div>

                <div
                    className={[
                        "mx-auto flex max-w-[1200px] items-center justify-between px-4 transition-[height] duration-300 ease-out sm:px-5 md:grid md:grid-cols-[1fr_auto_1fr]",
                        scrolled ? "h-14" : "h-16",
                    ].join(" ")}
                >
                    {/* Logo */}
                    <div className="justify-self-start">
                        <Link
                            href="/"
                            aria-label="Lucifer Events home"
                            className="rd-logo relative block rounded-sm outline-none focus-visible:ring-2 focus-visible:ring-red-600"
                        >
                            <span
                                className="rd-logo-main relative block select-none whitespace-nowrap text-base font-semibold uppercase leading-none tracking-[0.12em] text-zinc-100 sm:text-[22px] sm:tracking-[0.14em]"
                                style={{
                                    fontFamily: LOGO_FONT,
                                    textShadow: "2px 2px 0 rgba(153,27,27,0.9), 0 0 16px rgba(220,38,38,0.3)",
                                }}
                            >
                                LUCIFER EVENTS
                            </span>
                            <span
                                aria-hidden="true"
                                className="rd-logo-layer rd-la absolute inset-0 block select-none whitespace-nowrap text-base font-semibold uppercase leading-none tracking-[0.12em] text-red-500 sm:text-[22px] sm:tracking-[0.14em]"
                                style={{ fontFamily: LOGO_FONT }}
                            >
                                LUCIFER EVENTS
                            </span>
                            <span
                                aria-hidden="true"
                                className="rd-logo-layer rd-lb absolute inset-0 block select-none whitespace-nowrap text-base font-semibold uppercase leading-none tracking-[0.12em] text-white/80 sm:text-[22px] sm:tracking-[0.14em]"
                                style={{ fontFamily: LOGO_FONT }}
                            >
                                LUCIFER EVENTS
                            </span>
                        </Link>
                    </div>

                    {/* Desktop links */}
                    <nav className="hidden md:block" aria-label="Primary">
                        <ul
                            className="relative flex items-center gap-1"
                            onMouseLeave={() => setHovered(null)}
                        >
                            <span
                                aria-hidden="true"
                                className={[
                                    "absolute inset-y-0 rounded",
                                    hoveringOther ? "bg-red-950/50" : "bg-red-950/70",
                                    pill.ready
                                        ? "transition-[left,width,opacity,background-color] duration-300 ease-[cubic-bezier(.2,.8,.2,1)]"
                                        : "",
                                ].join(" ")}
                                style={{ left: pill.left, width: pill.width, opacity: pill.ready ? 1 : 0 }}
                            />
                            {links.map((l) => {
                                const active = isActive(l.href);
                                return (
                                    <li
                                        key={l.href}
                                        ref={(el) => (itemRefs.current[l.href] = el)}
                                        className="relative"
                                        onMouseEnter={() => setHovered(l.href)}
                                        onFocus={() => setHovered(l.href)}
                                        onBlur={() => setHovered(null)}
                                    >
                                        <Link
                                            href={l.href}
                                            aria-current={active ? "page" : undefined}
                                            className={[
                                                "group relative block rounded px-4 py-2 text-[15px] font-semibold tracking-wide outline-none",
                                                "transition-[color,text-shadow,transform] duration-200 hover:-translate-y-px",
                                                "focus-visible:ring-2 focus-visible:ring-red-600",
                                                active
                                                    ? "text-red-500 [text-shadow:0_0_12px_rgba(239,68,68,0.55)]"
                                                    : "text-zinc-400 hover:text-zinc-50 hover:[text-shadow:0_0_14px_rgba(239,68,68,0.6)]",
                                            ].join(" ")}
                                        >
                                            {l.label}
                                            {/* blood-line underline */}
                                            <span
                                                aria-hidden="true"
                                                className={[
                                                    "absolute bottom-1 left-4 right-4 h-px origin-center rounded-full bg-gradient-to-r from-transparent via-red-500 to-transparent",
                                                    "transition-transform duration-300 ease-out",
                                                    active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100",
                                                ].join(" ")}
                                            />
                                        </Link>
                                    </li>
                                );
                            })}
                        </ul>
                    </nav>

                    {/* CTA + burger */}
                    <div className="flex items-center gap-3 justify-self-end md:col-start-3">
                        <Link
                            href={ctaHref}
                            className={[
                                "rd-cta group relative hidden items-center gap-2 overflow-hidden rounded-full px-5 py-2.5 sm:inline-flex",
                                "text-[15px] font-bold text-zinc-100 outline-none",
                                "bg-gradient-to-r from-red-950 via-red-800 to-red-700 bg-[length:160%_100%] bg-left",
                                "ring-1 ring-red-900/70",
                                "transition-[background-position,filter,transform,box-shadow] duration-500",
                                "hover:bg-right hover:brightness-125 hover:-translate-y-0.5 hover:shadow-[0_8px_28px_-4px_rgba(239,68,68,0.8)]",
                                "focus-visible:ring-2 focus-visible:ring-red-400 active:translate-y-0 active:scale-[0.96]",
                            ].join(" ")}
                        >
                            <TicketIcon className="rd-ticket h-4 w-4" />
                            <span className="relative">{ctaLabel}</span>
                        </Link>

                        <button
                            type="button"
                            onClick={() => setOpen((o) => !o)}
                            aria-expanded={open}
                            aria-controls="rd-mobile-menu"
                            aria-label={open ? "Close menu" : "Open menu"}
                            className={[
                                "inline-flex h-10 w-10 items-center justify-center rounded-full border outline-none transition-all duration-200 active:scale-95 md:hidden",
                                "hover:border-[#d4af37]/65 hover:bg-red-950/40 hover:text-[#f3d999] focus-visible:ring-2 focus-visible:ring-[#d4af37]",
                                open ? "border-[#d4af37]/75 bg-red-950/55 text-[#f3d999]" : "border-[#c99b49]/30 bg-black/40 text-zinc-200",
                            ].join(" ")}
                        >
                            <span className="relative block h-3.5 w-5" aria-hidden="true">
                                <span className={`absolute left-0 top-0 h-0.5 w-5 rounded bg-current transition-transform duration-300 ${open ? "translate-y-[6px] rotate-45" : ""}`} />
                                <span className={`absolute left-0 top-[6px] h-0.5 rounded bg-current transition-all duration-200 ${open ? "w-0 opacity-0" : "w-5"}`} />
                                <span className={`absolute left-0 top-3 h-0.5 w-5 rounded bg-current transition-transform duration-300 ${open ? "-translate-y-[6px] -rotate-45" : ""}`} />
                            </span>
                        </button>
                    </div>
                </div>

                {/* Mobile panel */}
                <div
                    id="rd-mobile-menu"
                    className={[
                        "grid overflow-hidden border-t bg-[#080304]/95 backdrop-blur-xl transition-[grid-template-rows,opacity,border-color] duration-300 ease-out md:hidden",
                        open ? "rd-mobile-open grid-rows-[1fr] border-[#c99b49]/20 opacity-100" : "grid-rows-[0fr] border-transparent opacity-0",
                    ].join(" ")}
                >
                    <div className="min-h-0">
                        <ul className="divide-y divide-[#c99b49]/15 px-5 pb-6 pt-2">
                            {links.map((l, i) => {
                                const active = isActive(l.href);
                                return (
                                    <li key={l.href} className="rd-mi" style={{ "--i": i }}>
                                        <Link
                                            href={l.href}
                                            onClick={() => setOpen(false)}
                                            aria-current={active ? "page" : undefined}
                                            style={{ fontFamily: LOGO_FONT }}
                                            className={[
                                                "flex items-center justify-between py-3.5 text-sm font-normal uppercase tracking-[0.22em] transition-colors duration-200 active:bg-red-950/20",
                                                active
                                                    ? "text-[#e11d2e]"
                                                    : "text-zinc-300 hover:text-[#f3ead8]",
                                            ].join(" ")}
                                        >
                                            <span>{l.label}</span>
                                            <span
                                                aria-hidden="true"
                                                className={[
                                                    "h-1.5 w-1.5 rotate-45 transition-all duration-200",
                                                    active ? "scale-110 bg-[#d4af37] shadow-[0_0_8px_rgba(212,175,55,0.85)]" : "bg-[#c99b49]/30",
                                                ].join(" ")}
                                            />
                                        </Link>
                                    </li>
                                );
                            })}
                            <li className="rd-mi pt-4" style={{ "--i": links.length }}>
                                <Link
                                    href={ctaHref}
                                    onClick={() => setOpen(false)}
                                    className="flex items-center justify-center gap-2.5 bg-gradient-to-r from-[#8b1122] via-[#b8172b] to-[#7a0e1b] px-5 py-3.5 text-xs font-bold uppercase tracking-[0.18em] text-white/95 shadow-[0_0_24px_-4px_rgba(220,38,38,0.55)] ring-1 ring-[#d4af37]/40 transition-all duration-200 hover:brightness-110 hover:ring-[#d4af37]/75 active:scale-[0.98]"
                                >
                                    <TicketIcon className="h-4 w-4 text-[#f3d999]" />
                                    <span>{ctaLabel}</span>
                                </Link>
                            </li>
                        </ul>
                    </div>
                </div>
            </header>
        </>
    );
}