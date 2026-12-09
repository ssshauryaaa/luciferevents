export default function Footer({ onNavigate }) {
  const handleClick = (e, href) => {
    if (onNavigate && href.startsWith("/")) {
      e.preventDefault();
      onNavigate(href);
    }
  };

  return (
    <footer className="relative z-10 border-t border-red-950/55 bg-black/75 text-left backdrop-blur-md">
      <div className="mx-auto max-w-6xl px-6 py-12">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
          {/* Brand */}
          <div>
            <a
              href="/"
              onClick={(e) => handleClick(e, "/")}
              className="inline-block select-none rounded bg-black px-3 py-1.5 text-2xl tracking-tight text-zinc-100"
              style={{
                fontFamily: "'Racing Sans One', sans-serif",
                textShadow: "2px 2px 0 rgba(153,27,27,0.9), 0 0 16px rgba(220,38,38,0.3)",
              }}
            >
              lucifer events
            </a>
            <p className="mt-4 max-w-xs text-xs leading-relaxed text-zinc-400">
              A black-and-red ritual for the ones brave enough to answer the call.
            </p>
          </div>

          {/* Connect */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-200">
              Connect
            </h3>
            <ul className="mt-3 space-y-1.5 text-xs text-zinc-400">
              <li>
                Email:{" "}
                <a
                  href="mailto:luciferevents1@gmail.com"
                  className="text-red-500 transition-colors hover:text-red-400"
                >
                  luciferevents1@gmail.com
                </a>
              </li>
              <li>
                Instagram:{" "}
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noreferrer"
                  className="text-red-500 transition-colors hover:text-red-400"
                >
                  @lucifer.events
                </a>
              </li>
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-200">
              Quick Links
            </h3>
            <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-xs text-red-500">
              <li>
                <a
                  href="/passes"
                  onClick={(e) => handleClick(e, "/passes")}
                  className="transition-colors hover:text-red-400"
                >
                  Passes
                </a>
              </li>
              <li>
                <a
                  href="/experience"
                  onClick={(e) => handleClick(e, "/experience")}
                  className="transition-colors hover:text-red-400"
                >
                  Experience
                </a>
              </li>
              <li>
                <a
                  href="/tickets"
                  onClick={(e) => handleClick(e, "/tickets")}
                  className="transition-colors hover:text-red-400"
                >
                  My Tickets
                </a>
              </li>
              <li>
                <a
                  href="/contact"
                  onClick={(e) => handleClick(e, "/contact")}
                  className="transition-colors hover:text-red-400"
                >
                  Contact
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Powered By Bar */}
      <div className="border-t border-red-950/45 px-6 py-8">
        <div className="mx-auto max-w-6xl">
          <div className="inline-flex flex-col items-center rounded-2xl border border-red-950/60 bg-zinc-950/80 px-16 py-5 text-center shadow-lg">
            <span className="text-[10px] font-medium uppercase tracking-[0.28em] text-zinc-500">
              POWERED BY
            </span>
            <span className="mt-1.5 text-base font-bold tracking-[0.12em] text-rose-400">
              Gatewave
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
