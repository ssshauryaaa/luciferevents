const FEATURES = [
  "GRAND AMUSEMENTS",
  "DJ AFTER DARK",
  "UNLIMITED BITES",
  "KISS CAM",
  "PHANTOM PHOTO BOOTH",
  "CRIMSON GLOW STICKS",
];

const EVENT_DETAILS = [
  {
    label: "THE DATE",
    value: "APRIL 2027",
    icon: "calendar",
  },
  {
    label: "THE WITCHING HOURS",
    value: "12:00 PM – 5:00 PM",
    icon: "clock",
  },
  {
    label: "THE HOUSE",
    value: "Balondoor Kitchen & Bar",
    icon: "pin",
  },
];

function DetailIcon({ type }) {
  const cls = "h-4 w-4 shrink-0 text-red-600/90";
  if (type === "calendar") {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" className={cls} aria-hidden="true">
        <rect x="3" y="4" width="18" height="18" rx="2" />
        <path d="M16 2v4M8 2v4M3 10h18" />
      </svg>
    );
  }
  if (type === "clock") {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" className={cls} aria-hidden="true">
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" className={cls} aria-hidden="true">
      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 1 1 16 0Z" />
      <circle cx="12" cy="10" r="2.5" />
    </svg>
  );
}

function TicketIcon({ className = "h-4 w-4" }) {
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

export default function Hero({ onNavigate }) {
  const handleNav = (e, href) => {
    if (onNavigate && href.startsWith("/")) {
      e.preventDefault();
      onNavigate(href);
    }
  };

  return (
    <section className="relative flex min-h-[calc(100dvh-5rem)] w-full flex-col items-center justify-center overflow-hidden px-5 pb-20 pt-4 text-center sm:min-h-[calc(100vh-6rem)] sm:px-6 sm:pb-16 sm:pt-6">

      {/* Subtle antique gold & crimson side light streaks */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-[18%] top-[12%] hidden h-[64%] w-px -rotate-[3deg] bg-gradient-to-b from-transparent via-[#c99b49]/35 to-transparent blur-[1px] lg:block"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[18%] top-[12%] hidden h-[64%] w-px rotate-[4deg] bg-gradient-to-b from-transparent via-[#d4af37]/25 to-transparent blur-[1px] lg:block"
      />
      {/* Faint gilded frame lines echoing the poster trim */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-6 left-2.5 w-px bg-gradient-to-b from-transparent via-[#c99b49]/20 to-transparent sm:inset-y-10 sm:left-6"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-6 right-2.5 w-px bg-gradient-to-b from-transparent via-[#c99b49]/20 to-transparent sm:inset-y-10 sm:right-6"
      />

      {/* Ghostly echoed title behind hero text */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[34%] -translate-x-1/2 -translate-y-1/2 select-none opacity-[0.06] blur-[2px]"
        style={{ fontFamily: "'Cinzel', Georgia, serif" }}
      >
        <div className="translate-x-6 translate-y-8 text-5xl font-normal uppercase leading-[0.95] tracking-[0.14em] text-red-700 sm:translate-x-16 sm:translate-y-10 sm:text-8xl sm:tracking-[0.18em] md:text-[9.5rem]">
          LUCIFER
          <br />
          EVENTS
        </div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 mx-auto flex w-full max-w-4xl flex-col items-center">
        {/* Eyebrow */}
        <p className="mb-2.5 text-[10px] font-semibold uppercase tracking-[0.3em] text-[#d9b878]/85 sm:mb-3 sm:text-xs sm:tracking-[0.42em]">
          HYDERABAD PRESENTS
        </p>

        {/* Display Title */}
        <h1
          className="select-none font-normal uppercase leading-[0.95] text-[#e11d2e] drop-shadow-[0_0_32px_rgba(220,38,38,0.38)]"
          style={{ fontFamily: "'Cinzel', Georgia, serif" }}
        >
          <span className="block text-[2.5rem] tracking-[0.12em] sm:text-6xl sm:tracking-[0.16em] md:text-7xl lg:text-[6.25rem]">
            <span className="text-[1.15em]">L</span>UCIFER
          </span>
          <span className="mt-1.5 block text-xl tracking-[0.34em] sm:mt-2 sm:text-3xl sm:tracking-[0.46em] md:text-4xl lg:text-[2.75rem]">
            EVENTS
          </span>
        </h1>

        {/* Ornate antique gold divider with star medallion */}
        <div className="mt-4 flex w-full max-w-[14rem] items-center justify-center gap-3 sm:mt-5 sm:max-w-sm" aria-hidden="true">
          <span className="h-px flex-1 bg-gradient-to-r from-transparent via-[#c99b49]/55 to-[#d4af37]/80" />
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.35"
            className="h-3.5 w-3.5 shrink-0 text-[#d9b878]/90 drop-shadow-[0_0_8px_rgba(212,175,55,0.4)] sm:h-4 sm:w-4"
          >
            <circle cx="12" cy="12" r="9.5" />
            <path d="M12 2.5 14.9 19.7 4.2 8.9h15.6L9.1 19.7 12 2.5Z" />
          </svg>
          <span className="h-px flex-1 bg-gradient-to-l from-transparent via-[#c99b49]/55 to-[#d4af37]/80" />
        </div>

        {/* Tagline */}
        <p
          className="mt-4 text-[11px] font-normal uppercase tracking-[0.2em] text-[#f3ead8]/95 drop-shadow-[0_2px_12px_rgba(0,0,0,0.8)] sm:mt-5 sm:text-xs sm:tracking-[0.28em]"
          style={{ fontFamily: "'Cinzel', Georgia, serif" }}
        >
          THE DEVIL DOESN&apos;T KNOCK TWICE.
        </p>

        {/* CTA Buttons */}
        <div className="mt-7 flex w-full max-w-xs flex-col items-stretch justify-center gap-3 sm:mt-8 sm:max-w-none sm:flex-row sm:items-center sm:gap-3.5">
          <span
            aria-disabled="true"
            className="group relative inline-flex w-full cursor-default items-center justify-center gap-2.5 overflow-hidden bg-gradient-to-r from-[#8b1122] via-[#b8172b] to-[#7a0e1b] bg-[length:160%_100%] bg-left px-6 py-3.5 text-[11px] font-bold uppercase tracking-[0.18em] text-white/95 shadow-[0_0_28px_-4px_rgba(220,38,38,0.55)] ring-1 ring-[#d4af37]/35 transition-all duration-300 hover:-translate-y-0.5 hover:bg-right hover:brightness-110 hover:ring-[#d4af37]/80 hover:shadow-[0_10px_34px_-4px_rgba(220,38,38,0.7),0_0_20px_-4px_rgba(212,175,55,0.45)] active:translate-y-0 active:scale-[0.98] active:brightness-110 motion-reduce:transition-none sm:w-auto sm:px-7 sm:text-xs sm:tracking-[0.2em]"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 -left-full w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-[#f3d999]/25 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-[350%] motion-reduce:hidden"
            />
            <TicketIcon className="relative h-4 w-4 shrink-0 text-[#f3d999] transition-transform duration-300 group-hover:-rotate-12 group-hover:scale-110 motion-reduce:transition-none" />
            <span className="relative">PASSES COMING SOON</span>
          </span>

          <a
            href="/experience"
            onClick={(e) => handleNav(e, "/experience")}
            className="inline-flex w-full items-center justify-center border border-[#c99b49]/35 bg-black/50 px-6 py-3.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-zinc-200 backdrop-blur-sm transition-all duration-200 hover:border-[#d4af37]/75 hover:bg-red-950/20 hover:text-[#f5e6c8] active:scale-[0.98] sm:w-auto sm:px-7 sm:text-xs sm:tracking-[0.2em]"
          >
            EXPLORE THE HAUNTING
          </a>
        </div>

        {/* Subtitle */}
        <p className="mt-7 max-w-xl text-[11px] font-medium uppercase leading-relaxed tracking-[0.12em] text-zinc-400 sm:mt-8 sm:text-[13px] sm:tracking-[0.18em]">
          THE MUSIC IS LOUD. THE HALLS ARE LISTENING.
          <br className="hidden sm:inline" />{" "}
          DRESS IN BLACK AND RED—AND WHATEVER YOU DO,
          <br className="hidden sm:inline" />{" "}
          DON&apos;T LOOK BEHIND YOU.
        </p>

        {/* Feature Tags */}
        {/* <ul className="mt-8 flex max-w-2xl flex-wrap items-center justify-center gap-x-5 gap-y-2 text-[10px] font-medium uppercase tracking-[0.22em] text-zinc-400 sm:text-[11px]">
          {FEATURES.map((feat) => (
            <li key={feat} className="inline-flex items-center gap-2">
              <span className="h-1.5 w-1.5 rotate-45 bg-red-600/80" aria-hidden="true" />
              <span>{feat}</span>
            </li>
          ))}
        </ul> */}

        {/* Bottom Event Details Bar */}
        {/* <div className="mt-10 grid w-full max-w-3xl grid-cols-1 divide-y divide-red-950/60 border border-red-950/70 bg-black/55 text-left backdrop-blur-sm sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {EVENT_DETAILS.map((item) => (
            <div key={item.label} className="flex items-center gap-3.5 px-5 py-4">
              <DetailIcon type={item.icon} />
              <div>
                <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-zinc-500">
                  {item.label}
                </p>
                <p className="mt-0.5 text-xs font-medium text-zinc-200 sm:text-[13px]">
                  {item.value}
                </p>
              </div>
            </div>
          ))}
        </div> */}
      </div>
    </section>
  );
}
