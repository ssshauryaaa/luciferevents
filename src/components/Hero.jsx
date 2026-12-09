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
    <section className="relative flex min-h-[calc(100vh-6rem)] w-full flex-col items-center justify-center overflow-hidden px-4 pb-16 pt-6 text-center">

      {/* Subtle side light streaks */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-[18%] top-[12%] hidden h-[64%] w-px -rotate-[3deg] bg-gradient-to-b from-transparent via-red-500/20 to-transparent blur-[1px] lg:block"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[18%] top-[12%] hidden h-[64%] w-px rotate-[4deg] bg-gradient-to-b from-transparent via-zinc-300/20 to-transparent blur-[1px] lg:block"
      />

      {/* Ghostly echoed title behind hero text */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[34%] -translate-x-1/2 -translate-y-1/2 select-none opacity-[0.06] blur-[2px]"
        style={{ fontFamily: "'Rubik Wet Paint', cursive" }}
      >
        <div className="translate-x-16 translate-y-10 text-7xl uppercase leading-[0.88] tracking-wider text-red-700 sm:text-8xl md:text-[10rem]">
          LUCIFER
          <br />
          EVENTS
        </div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center">
        {/* Top Tag Pill */}
        <div className="mb-6 inline-flex items-center gap-2 border border-red-950/80 bg-zinc-950/70 px-4 py-1.5 text-[10px] font-medium uppercase tracking-[0.28em] text-zinc-300 backdrop-blur-sm">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.75"
            className="h-3 w-3 text-red-500"
            aria-hidden="true"
          >
            <circle cx="12" cy="11" r="6" />
            <path d="M9 17v3h6v-3M10 11h.01M14 11h.01" />
          </svg>
          <span>the devil doesnt knock twice</span>
        </div>

        {/* Eyebrow */}
        <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.42em] text-zinc-300/90 sm:text-xs">
          HYDERABAD PRESENTS
        </p>

        {/* Display Title */}
        <h1
          className="select-none text-6xl uppercase leading-[0.9] tracking-wide text-[#e11d2e] drop-shadow-[0_0_32px_rgba(220,38,38,0.38)] sm:text-7xl md:text-8xl lg:text-[7.25rem]"
          style={{ fontFamily: "'Rubik Wet Paint', cursive" }}
        >
          <span className="block">LUCIFER</span>
          <span className="block">EVENTS</span>
        </h1>

        {/* Subtitle */}
        <p className="mt-7 max-w-xl text-xs font-medium uppercase leading-relaxed tracking-[0.18em] text-zinc-400 sm:text-[13px]">
          THE MUSIC IS LOUD. THE HALLS ARE LISTENING.
          <br />
          DRESS IN BLACK AND RED—AND WHATEVER YOU DO,
          <br />
          DON&apos;T LOOK BEHIND YOU.
        </p>

        {/* CTA Buttons */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
          <span
            aria-disabled="true"
            className="group inline-flex cursor-default items-center justify-center gap-2.5 bg-gradient-to-r from-[#8b1122] via-[#b8172b] to-[#7a0e1b] px-7 py-3.5 text-xs font-bold uppercase tracking-[0.2em] text-white/95 shadow-[0_0_28px_-4px_rgba(220,38,38,0.55)] ring-1 ring-red-500/40"
          >
            <TicketIcon className="h-4 w-4" />
            <span>PASSES COMING SOON</span>
          </span>

          <a
            href="/experience"
            onClick={(e) => handleNav(e, "/experience")}
            className="inline-flex items-center justify-center border border-red-950/90 bg-black/50 px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-zinc-200 backdrop-blur-sm transition-all duration-200 hover:border-red-700/70 hover:bg-red-950/20 hover:text-white active:scale-[0.98]"
          >
            EXPLORE THE HAUNTING
          </a>
        </div>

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
