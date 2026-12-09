import { useState } from "react";

/**
 * Contact page: message form + FAQ.
 *
 *   <Contact onSubmit={async ({ name, email, message }) => { ... }} />
 *
 * onSubmit is optional. Without it, the form opens the visitor's email app
 * with the message prefilled, so it works with no backend.
 * Needs Tailwind. Styled to match the Experience page.
 */

const EMAIL = "luciferevents1@gmail.com";
const INSTAGRAM = { handle: "@lucifer.events", href: "https://instagram.com" };

const FAQS = [
  {
    question: "Is alcohol allowed?",
    answer:
      "No. This is a strictly non-alcoholic event. Zero tolerance for alcohol or drugs, with ID and security checks at entry.",
  },
  {
    question: "Is VIP worth it?",
    answer:
      "VIP passes include priority entry, exclusive lounge access, and special perks on the night. Details will drop with pass releases soon.",
  },
  {
    question: "What is the dress code?",
    answer:
      "Black and red fits only. Think black base silhouettes with bold red accents—come camera-ready.",
  },
  {
    question: "What should I wear?",
    answer:
      "Cargos, denim, dresses, jackets, boots, or sharp streetwear in black, paired with red tops, accessories, shades, or accents.",
  },
  {
    question: "Can I get a refund?",
    answer:
      "All pass sales are final once confirmed. If you have an urgent issue with your booking, reach out to us via email or Instagram.",
  },
];

const HEAD = { fontFamily: "'Cinzel', Georgia, serif" };
const EASE = "ease-[cubic-bezier(.22,1,.36,1)]";
const FIELD =
  "w-full border-0 border-b border-[#c99b49]/30 bg-transparent px-0 py-3 text-base text-zinc-100 placeholder:text-zinc-600 outline-none transition-colors duration-300 hover:border-[#c99b49]/60 focus:border-[#d4af37] sm:text-sm";

function Icon({ children, className = "h-5 w-5" }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      {children}
    </svg>
  );
}

function Channel({ href, icon, label, value, external }) {
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
      className="group inline-flex items-center gap-3 outline-none transition-colors duration-300 hover:text-[#f3ead8] focus-visible:text-[#f3d999]"
    >
      <span className="text-[#d4af37] transition-transform duration-300 group-hover:scale-110">{icon}</span>
      <span className="text-left">
        <span className="block text-[9px] font-semibold uppercase tracking-[0.26em] text-[#d9b878]/70">{label}</span>
        <span className="block text-sm font-medium text-zinc-200 transition-colors duration-300 group-hover:text-[#f3ead8]">{value}</span>
      </span>
    </a>
  );
}

export default function Contact({ onSubmit }) {
  const [openIndex, setOpenIndex] = useState(0);
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error

  const update = (key) => (e) => {
    if (status !== "idle") setStatus("idle");
    setForm((f) => ({ ...f, [key]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) return;
    setStatus("sending");
    try {
      if (onSubmit) {
        await onSubmit({ ...form });
      } else {
        const subject = encodeURIComponent(`Message from ${form.name.trim()}`);
        const body = encodeURIComponent(`${form.message.trim()}\n\n${form.name.trim()}\n${form.email.trim()}`);
        window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
      }
      setStatus("sent");
      setForm({ name: "", email: "", message: "" });
    } catch {
      setStatus("error");
    }
  };

  return (
    <div className="relative z-10 text-zinc-200">
      <style>{`
        @keyframes ctFade { from { opacity: 0; transform: translateY(14px); } to { opacity: 1; transform: none; } }
        .ct-fade { opacity: 0; animation: ctFade 1s cubic-bezier(.22,1,.36,1) forwards; }
        @media (prefers-reduced-motion: reduce) { .ct-fade { opacity: 1; animation: none; } }
      `}</style>

      {/* Static ambient glow + faint gilded side frame lines */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{ background: "radial-gradient(60% 40% at 15% 8%, rgba(185,28,28,.2), transparent 70%), radial-gradient(50% 35% at 90% 70%, rgba(201,155,73,.1), transparent 70%)" }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-6 left-2.5 w-px bg-gradient-to-b from-transparent via-[#c99b49]/20 to-transparent sm:inset-y-10 sm:left-6"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-6 right-2.5 w-px bg-gradient-to-b from-transparent via-[#c99b49]/20 to-transparent sm:inset-y-10 sm:right-6"
      />

      <div className="mx-auto max-w-5xl px-5 pb-20 pt-10 sm:px-6 sm:pb-28 sm:pt-16">
        {/* Header */}
        <header className="text-center">
          <p className="ct-fade text-[10px] font-semibold uppercase tracking-[0.3em] text-[#d9b878]/85 sm:text-xs sm:tracking-[0.42em]">
            Get in touch
          </p>
          <h1
            className="ct-fade mt-3.5 text-[1.75rem] font-normal uppercase leading-[1.12] tracking-[0.1em] text-[#e11d2e] drop-shadow-[0_0_30px_rgba(220,38,38,.4)] sm:mt-4 sm:text-5xl sm:tracking-[0.12em] md:text-6xl"
            style={{ ...HEAD, animationDelay: "100ms" }}
          >
            Speak with the living
          </h1>

          {/* Ornate antique gold divider with star medallion */}
          <div className="ct-fade mx-auto mt-4 flex w-full max-w-[14rem] items-center justify-center gap-3 sm:mt-5 sm:max-w-sm" style={{ animationDelay: "180ms" }} aria-hidden="true">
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

          <p className="ct-fade mx-auto mt-4 max-w-md text-[13px] leading-relaxed text-zinc-400 sm:mt-5 sm:text-base" style={{ animationDelay: "250ms" }}>
            Questions about passes, the night or your booking? Send us a message and we&apos;ll get back to you.
          </p>
        </header>

        {/* Inline Direct Contact Channels */}
        <div className="ct-fade mt-8 flex flex-col items-center justify-center gap-4 sm:mt-10 sm:flex-row sm:flex-wrap sm:gap-x-8" style={{ animationDelay: "320ms" }}>
          <Channel
            href={`mailto:${EMAIL}`}
            label="Email"
            value={EMAIL}
            icon={<Icon className="h-4 w-4"><rect x="2" y="4" width="20" height="16" rx="2" /><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" /></Icon>}
          />
          <span className="hidden h-6 w-px bg-gradient-to-b from-transparent via-[#c99b49]/45 to-transparent sm:block" aria-hidden="true" />
          <Channel
            href={INSTAGRAM.href}
            external
            label="Instagram"
            value={INSTAGRAM.handle}
            icon={<Icon className="h-4 w-4"><rect x="2" y="2" width="20" height="20" rx="5" /><circle cx="12" cy="12" r="4" /><path d="M17.5 6.5h.01" /></Icon>}
          />
        </div>

        {/* Open 2-Column Editorial Layout: Form + FAQ (no boxes) */}
        <div className="ct-fade mt-12 grid grid-cols-1 items-start gap-12 sm:mt-16 sm:gap-14 lg:grid-cols-12 lg:gap-16" style={{ animationDelay: "420ms" }}>
          {/* Left: Send a message */}
          <section aria-labelledby="msg-title" className="lg:col-span-6">
            <div className="mb-7 border-b border-[#c99b49]/25 pb-4">
              <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#d9b878]/75">Direct dispatch</p>
              <h2 id="msg-title" className="mt-1 text-xl font-normal uppercase tracking-[0.12em] text-[#f3ead8] sm:text-2xl" style={HEAD}>Send a message</h2>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div>
                  <label htmlFor="ct-name" className="block text-[10px] font-semibold uppercase tracking-[0.22em] text-[#d9b878]/80">Name</label>
                  <input id="ct-name" type="text" required autoComplete="name" placeholder="Your name" value={form.name} onChange={update("name")} className={FIELD} />
                </div>
                <div>
                  <label htmlFor="ct-email" className="block text-[10px] font-semibold uppercase tracking-[0.22em] text-[#d9b878]/80">Email</label>
                  <input id="ct-email" type="email" required autoComplete="email" placeholder="you@example.com" value={form.email} onChange={update("email")} className={FIELD} />
                </div>
              </div>
              <div>
                <label htmlFor="ct-message" className="block text-[10px] font-semibold uppercase tracking-[0.22em] text-[#d9b878]/80">Message</label>
                <textarea id="ct-message" rows={4} required placeholder="How can we help?" value={form.message} onChange={update("message")} className={`${FIELD} resize-none`} />
              </div>

              {(status === "sent" || status === "error") && (
                <div aria-live="polite">
                  {status === "sent" && <p className="text-sm text-emerald-400">Signal received. The living will get back to you soon.</p>}
                  {status === "error" && <p className="text-sm text-red-400">That didn&apos;t go through. Please try again, or email us directly.</p>}
                </div>
              )}

              <div className="pt-2 transition-all duration-300 ease-out hover:drop-shadow-[0_0_24px_rgba(220,38,38,0.65)]">
                <button
                  type="submit"
                  disabled={status === "sending"}
                  style={{ clipPath: "polygon(14px 0, 100% 0, 100% calc(100% - 14px), calc(100% - 14px) 100%, 0 100%, 0 14px)" }}
                  className={`group relative inline-flex w-full cursor-pointer items-center justify-center gap-2.5 overflow-hidden bg-gradient-to-r from-[#8b1122] via-[#c8192f] to-[#a11224] px-8 py-4 text-xs font-bold uppercase tracking-[0.2em] text-white ring-1 ring-[#d4af37]/35 outline-none transition-transform duration-300 ${EASE} active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60 motion-reduce:transition-none sm:w-auto sm:min-w-[220px]`}
                >
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-0 bg-gradient-to-r from-[#b4172d] via-[#e3223b] to-[#c4172d] opacity-0 transition-opacity duration-500 ${EASE} group-hover:opacity-100 group-focus-visible:opacity-100`}
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 -translate-x-full skew-x-[-20deg] bg-gradient-to-r from-transparent via-[#f3d999]/25 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full motion-reduce:hidden"
                  />
                  <Icon className={`relative z-10 h-4 w-4 text-[#f3d999] transition-transform duration-300 ${EASE} group-hover:translate-x-1 group-hover:-translate-y-0.5`}>
                    <path d="m22 2-7 20-4-9-9-4Z" />
                    <path d="M22 2 11 13" />
                  </Icon>
                  <span className="relative z-10 tracking-[0.18em] transition-all duration-300 group-hover:tracking-[0.22em]">
                    {status === "sending" ? "Sending..." : "Send message"}
                  </span>
                </button>
              </div>
            </form>
          </section>

          {/* Right: FAQ */}
          <section aria-labelledby="faq-title" className="lg:col-span-6">
            <div className="mb-4 border-b border-[#c99b49]/25 pb-4">
              <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#d9b878]/75">House answers</p>
              <h2 id="faq-title" className="mt-1 text-xl font-normal uppercase tracking-[0.12em] text-[#f3ead8] sm:text-2xl" style={HEAD}>Frequently asked</h2>
            </div>

            <div className="divide-y divide-[#c99b49]/15">
              {FAQS.map((faq, idx) => {
                const open = openIndex === idx;
                return (
                  <div key={faq.question} className={`transition-colors duration-500 ${open ? "bg-gradient-to-r from-red-950/30 to-transparent" : ""}`}>
                    <h3>
                      <button
                        type="button"
                        id={`faq-btn-${idx}`}
                        aria-expanded={open}
                        aria-controls={`faq-panel-${idx}`}
                        onClick={() => setOpenIndex(open ? null : idx)}
                        className="group flex w-full items-center gap-3.5 px-2 py-4 text-left outline-none focus-visible:ring-1 focus-visible:ring-inset focus-visible:ring-[#d4af37] sm:gap-4 sm:px-4"
                      >
                        <span
                          aria-hidden="true"
                          className={`h-2 w-2 shrink-0 rotate-45 transition-[transform,background-color,box-shadow] duration-500 ${EASE} motion-reduce:transition-none ${open ? "scale-125 bg-[#d4af37] shadow-[0_0_12px_rgba(212,175,55,.85)]" : "bg-[#8a6a2e]/70 group-hover:bg-[#d4af37]"
                            }`}
                        />
                        <span className={`text-sm font-semibold transition-colors duration-300 ${open ? "text-[#f3ead8]" : "text-zinc-300 group-hover:text-zinc-100"}`}>{faq.question}</span>
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={`ml-auto h-4 w-4 shrink-0 text-zinc-500 transition-transform duration-500 ${EASE} motion-reduce:transition-none ${open ? "rotate-180 text-[#d4af37]" : ""}`} aria-hidden="true">
                          <path d="m6 9 6 6 6-6" />
                        </svg>
                      </button>
                    </h3>
                    <div
                      id={`faq-panel-${idx}`}
                      role="region"
                      aria-labelledby={`faq-btn-${idx}`}
                      className={`grid transition-[grid-template-rows,opacity] duration-500 ${EASE} motion-reduce:transition-none ${open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
                    >
                      <div className="overflow-hidden">
                        <p className="pb-5 pl-7 pr-2 text-sm leading-relaxed text-zinc-400 sm:pl-10 sm:pr-4">{faq.answer}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}