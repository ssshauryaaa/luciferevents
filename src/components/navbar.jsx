import { useEffect, useLayoutEffect, useRef, useState } from "react";

/**
 * REDRUM Navbar — React + Tailwind, no extra dependencies.
 *
 * Plain React / Vite:
 *   <Navbar />
 *
 * Next.js (App Router):
 *   "use client";
 *   import Link from "next/link";
 *   import { usePathname } from "next/navigation";
 *   <Navbar Link={Link} pathname={usePathname()} />
 *
 * React Router:
 *   <Navbar
 *     pathname={useLocation().pathname}
 *     Link={({ href, ...p }) => <RouterLink to={href} {...p} />}
 *   />
 *
 * Logo: plain text set in "Racing Sans One" (loaded from Google Fonts below).
 */

const LINKS = [
    { href: "/", label: "The Door" },
    { href: "/experience", label: "Hauntings" },
    { href: "/passes", label: "Passes" },
    { href: "/contact", label: "Contact" },
];

// Small blood drips hanging off the bottom hairline (left %, height px, timing)
const DRIPS = [
    { left: "6.5%", h: 7, delay: "0s", dur: "6s" },
    { left: "21%", h: 6, delay: "2s", dur: "7s" },
    { left: "63%", h: 8, delay: "1s", dur: "6.5s" },
    { left: "88%", h: 6, delay: "3s", dur: "5.5s" },
];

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

export default function Navbar({
    links = LINKS,
    Link = "a",
    pathname,
    ctaHref = "/passes",
    ctaLabel = "Claim a Pass",
}) {
    const [path, setPath] = useState(pathname ?? "/");
    const [open, setOpen] = useState(false);
    const [pill, setPill] = useState({ left: 0, width: 0, ready: false });
    const itemRefs = useRef({});

    // Keep the active route in sync
    useEffect(() => {
        setPath(pathname ?? window.location.pathname);
    }, [pathname]);

    const isActive = (href) =>
        href === "/" ? path === "/" : path === href || path.startsWith(href + "/");
    const activeHref = links.find((l) => isActive(l.href))?.href;

    // Slide the highlight under the active link
    const measure = () => {
        const el = activeHref && itemRefs.current[activeHref];
        if (!el) return setPill((p) => ({ ...p, ready: false }));
        setPill({ left: el.offsetLeft, width: el.offsetWidth, ready: true });
    };
    useLayoutEffect(measure, [activeHref]);
    useEffect(() => {
        window.addEventListener("resize", measure);
        document.fonts?.ready.then(measure);
        return () => window.removeEventListener("resize", measure);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [activeHref]);

    useEffect(() => {
        const onKey = (e) => e.key === "Escape" && setOpen(false);
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, []);

    return (
        <>
            <style>{`
        @import url("https://fonts.googleapis.com/css2?family=Racing+Sans+One&display=swap");
        @keyframes rd-drip {
          0%, 100% { transform: scaleY(.4); opacity: .6; }
          55%      { transform: scaleY(1);  opacity: 1; }
        }
        .rd-drip { transform-origin: top; animation: rd-drip var(--dur) ease-in-out var(--delay) infinite; }
        @media (prefers-reduced-motion: reduce) { .rd-drip { animation: none; } }
      `}</style>

            <header className="fixed inset-x-0 top-0 z-50 border-b border-red-950 bg-black/85 backdrop-blur-md">
                {/* drips on the bottom hairline */}
                <div className="pointer-events-none absolute inset-x-0 top-full" aria-hidden="true">
                    {DRIPS.map((d, i) => (
                        <span
                            key={i}
                            className="rd-drip absolute block w-2 bg-red-800"
                            style={{
                                left: d.left,
                                height: d.h,
                                marginTop: -1,
                                clipPath: "polygon(0 0, 100% 0, 50% 100%)",
                                "--dur": d.dur,
                                "--delay": d.delay,
                            }}
                        />
                    ))}
                </div>

                {/* 3-column grid keeps the links truly centered */}
                <div className="mx-auto grid h-16 max-w-[1200px] grid-cols-[1fr_auto_1fr] items-center px-5">
                    {/* Logo */}
                    <div className="justify-self-start">
                        <Link
                            href="/"
                            aria-label="REDRUM home"
                            className="block rounded-sm outline-none focus-visible:ring-2 focus-visible:ring-red-600"
                        >
                            <span
                                className="block select-none text-[28px] leading-none tracking-tight text-zinc-100 transition-[letter-spacing,text-shadow] duration-200 hover:tracking-normal"
                                style={{
                                    fontFamily: "'Racing Sans One', 'Arial Black', Impact, sans-serif",
                                    textShadow: "2px 2px 0 rgba(153,27,27,0.9), 0 0 16px rgba(220,38,38,0.3)",
                                }}
                            >
                                redrum
                            </span>
                        </Link>
                    </div>

                    {/* Desktop links */}
                    <nav className="hidden md:block" aria-label="Primary">
                        <ul className="relative flex items-center gap-1">
                            <span
                                aria-hidden="true"
                                className={[
                                    "absolute inset-y-0 rounded bg-red-950/70",
                                    pill.ready ? "transition-[left,width,opacity] duration-300 ease-out" : "",
                                ].join(" ")}
                                style={{ left: pill.left, width: pill.width, opacity: pill.ready ? 1 : 0 }}
                            />
                            {links.map((l) => {
                                const active = isActive(l.href);
                                return (
                                    <li key={l.href} ref={(el) => (itemRefs.current[l.href] = el)} className="relative">
                                        <Link
                                            href={l.href}
                                            aria-current={active ? "page" : undefined}
                                            className={[
                                                "block rounded px-4 py-2 text-[15px] font-semibold tracking-wide outline-none transition-colors duration-200",
                                                "focus-visible:ring-2 focus-visible:ring-red-600",
                                                active ? "text-red-500" : "text-zinc-400 hover:text-zinc-100",
                                            ].join(" ")}
                                        >
                                            {l.label}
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
                                "group hidden items-center gap-2 rounded-full px-5 py-2.5 sm:inline-flex",
                                "text-[15px] font-bold text-zinc-100 outline-none",
                                "bg-gradient-to-r from-red-950 via-red-800 to-red-700",
                                "ring-1 ring-red-900/70 shadow-[0_4px_20px_-6px_rgba(220,38,38,0.6)]",
                                "transition-all duration-200 hover:brightness-125 hover:shadow-[0_6px_26px_-4px_rgba(239,68,68,0.75)]",
                                "focus-visible:ring-2 focus-visible:ring-red-400 active:scale-[0.97]",
                            ].join(" ")}
                        >
                            <TicketIcon className="h-4 w-4 transition-transform duration-200 group-hover:-rotate-12" />
                            {ctaLabel}
                        </Link>

                        <button
                            type="button"
                            onClick={() => setOpen((o) => !o)}
                            aria-expanded={open}
                            aria-controls="rd-mobile-menu"
                            aria-label={open ? "Close menu" : "Open menu"}
                            className="inline-flex h-10 w-10 items-center justify-center rounded text-zinc-300 outline-none ring-1 ring-red-950 transition-colors hover:text-white focus-visible:ring-2 focus-visible:ring-red-600 md:hidden"
                        >
                            <span className="relative block h-3.5 w-5" aria-hidden="true">
                                <span className={`absolute left-0 top-0 h-0.5 w-5 bg-current transition-transform duration-200 ${open ? "translate-y-[6px] rotate-45" : ""}`} />
                                <span className={`absolute left-0 top-[6px] h-0.5 w-5 bg-current transition-opacity duration-150 ${open ? "opacity-0" : ""}`} />
                                <span className={`absolute left-0 top-3 h-0.5 w-5 bg-current transition-transform duration-200 ${open ? "-translate-y-[6px] -rotate-45" : ""}`} />
                            </span>
                        </button>
                    </div>
                </div>

                {/* Mobile panel */}
                <div
                    id="rd-mobile-menu"
                    className={[
                        "grid overflow-hidden transition-[grid-template-rows] duration-300 ease-out md:hidden",
                        open ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
                    ].join(" ")}
                >
                    <div className="min-h-0">
                        <ul className="space-y-1 px-5 pb-5 pt-2">
                            {links.map((l) => {
                                const active = isActive(l.href);
                                return (
                                    <li key={l.href}>
                                        <Link
                                            href={l.href}
                                            onClick={() => setOpen(false)}
                                            className={[
                                                "block rounded px-4 py-3 text-base font-semibold transition-colors",
                                                active ? "bg-red-950/70 text-red-500" : "text-zinc-400 hover:bg-zinc-900 hover:text-zinc-100",
                                            ].join(" ")}
                                        >
                                            {l.label}
                                        </Link>
                                    </li>
                                );
                            })}
                            <li className="pt-2">
                                <Link
                                    href={ctaHref}
                                    onClick={() => setOpen(false)}
                                    className="flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-red-950 via-red-800 to-red-700 px-4 py-3 font-bold text-zinc-100 ring-1 ring-red-900/70"
                                >
                                    <TicketIcon className="h-4 w-4" />
                                    {ctaLabel}
                                </Link>
                            </li>
                        </ul>
                    </div>
                </div>
            </header>
        </>
    );
}