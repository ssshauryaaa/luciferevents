const RULES = [
  {
    numeral: "I",
    title: "COME AS THE LEAD",
    description:
      "Black and red fits only. Bring presence, confidence, and your best people.",
    icon: "users",
  },
  {
    numeral: "II",
    title: "FOLLOW THE PULSE",
    description:
      "Bollytech and hip-hop, heavy bass, eerie lights, and no dead dance floor.",
    icon: "music",
  },
  {
    numeral: "III",
    title: "RESPECT THE CIRCLE",
    description:
      "ID and security at entry. Zero tolerance for alcohol, drugs, or harassment.",
    icon: "shield",
  },
];

function RuleIcon({ name }) {
  const cls = "h-4 w-4 text-red-500/90";
  if (name === "users") {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" className={cls} aria-hidden="true">
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    );
  }
  if (name === "music") {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" className={cls} aria-hidden="true">
        <path d="M9 18V5l12-2v13" />
        <circle cx="6" cy="18" r="3" />
        <circle cx="18" cy="16" r="3" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" className={cls} aria-hidden="true">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  );
}

export default function HouseRules() {
  return (
    <section className="relative z-10 mx-auto max-w-5xl px-4 pb-24 pt-14 text-left sm:px-6">
      <p className="text-[10px] font-semibold uppercase tracking-[0.34em] text-zinc-400">
        READ THE INSCRIPTION
      </p>

      <h2
        className="mt-2 text-3xl uppercase tracking-wide text-zinc-100 sm:text-4xl md:text-5xl"
        style={{ fontFamily: "'Rubik Wet Paint', cursive" }}
      >
        THE HOUSE RULES
      </h2>

      <p className="mt-4 max-w-xl text-xs leading-relaxed text-zinc-400 sm:text-sm">
        Come camera-ready, stay respectful, and leave the bad spirits outside.
        <br className="hidden sm:inline" /> The only thing haunting this night should be the memories.
      </p>

      <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
        {RULES.map((rule) => (
          <article
            key={rule.numeral}
            className="group relative flex flex-col justify-between border border-red-950/65 bg-[#0b0405]/80 p-7 backdrop-blur-sm transition-colors duration-200 hover:border-red-800/70 hover:bg-[#120608]/90"
          >
            <div className="flex items-start justify-between">
              <RuleIcon name={rule.icon} />
              <span
                aria-hidden="true"
                className="select-none font-serif text-3xl font-bold leading-none text-red-950/85 transition-colors group-hover:text-red-900/80"
              >
                {rule.numeral}
              </span>
            </div>

            <div className="mt-10">
              <h3 className="text-sm font-bold uppercase tracking-[0.14em] text-zinc-100">
                {rule.title}
              </h3>
              <p className="mt-2.5 text-xs leading-relaxed text-zinc-400">
                {rule.description}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
