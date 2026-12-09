import { useState } from "react";

const FAQS = [
  {
    question: "What is LAST WARNING?",
    answer:
      "LAST WARNING is Lucifer Events' signature black-and-red themed experience—featuring Bollytech & hip-hop sets, interactive haunted games, phantom photo sets, and endless bites & mocktails.",
  },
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

function SendIcon({ className = "h-4 w-4" }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="m22 2-7 20-4-9-9-4Z" />
      <path d="M22 2 11 13" />
    </svg>
  );
}

export default function Contact() {
  const [openIndex, setOpenIndex] = useState(null);
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) return;
    setSent(true);
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <div className="relative z-10 mx-auto max-w-6xl px-4 pb-24 pt-12 sm:px-6">
      {/* Header */}
      <div className="text-center">
        <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-red-900/60 bg-red-950/30 px-4 py-1 text-[10px] font-semibold uppercase tracking-[0.26em] text-red-400">
          <span className="h-1.5 w-1.5 rotate-45 bg-red-500" aria-hidden="true" />
          <span>SEND A SIGNAL</span>
        </div>

        <h1
          className="text-4xl uppercase tracking-wide text-[#e85d66] drop-shadow-[0_0_24px_rgba(220,38,38,0.3)] sm:text-5xl md:text-6xl"
          style={{ fontFamily: "'Rubik Wet Paint', cursive" }}
        >
          SPEAK WITH THE LIVING
        </h1>

        <p className="mx-auto mt-3 max-w-lg text-sm text-zinc-400">
          Questions from beyond? The living are here to help.
        </p>
      </div>

      {/* Main 2-column grid */}
      <div className="mt-12 grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
        {/* Left: Social/Email cards + Message form */}
        <div className="space-y-5 lg:col-span-6">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)]">
            {/* Instagram */}
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-3.5 rounded-2xl border border-red-950/60 bg-[#0d0607]/85 p-4 backdrop-blur-sm transition-colors hover:border-red-800/70"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-tr from-amber-500 via-pink-600 to-purple-600 text-white shadow-md">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5" aria-hidden="true">
                  <rect x="2" y="2" width="20" height="20" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                </svg>
              </div>
              <div className="min-w-0">
                <p className="text-[11px] text-zinc-400">Follow us</p>
                <p className="truncate text-xs font-semibold text-zinc-100">@lucifer.events</p>
              </div>
            </a>

            {/* Email */}
            <a
              href="mailto:luciferevents1@gmail.com"
              className="flex items-center gap-3.5 rounded-2xl border border-red-950/60 bg-[#0d0607]/85 p-4 backdrop-blur-sm transition-colors hover:border-red-800/70"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-red-800/60 bg-red-950/70 text-red-400">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5" aria-hidden="true">
                  <rect x="2" y="4" width="20" height="16" rx="2" />
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                </svg>
              </div>
              <div className="min-w-0">
                <p className="text-[11px] text-zinc-400">Email us</p>
                <p className="whitespace-nowrap text-xs font-semibold text-zinc-100">luciferevents1@gmail.com</p>
              </div>
            </a>
          </div>

          {/* Send a Message Card */}
          <form
            onSubmit={handleSubmit}
            className="rounded-2xl border border-red-950/60 bg-[#0d0607]/85 p-6 backdrop-blur-sm"
          >
            <h2 className="flex items-center gap-2.5 text-base font-bold text-zinc-100">
              <SendIcon className="h-4 w-4 text-red-500" />
              <span>Send a Message</span>
            </h2>

            <div className="mt-5 space-y-3.5">
              <input
                type="text"
                required
                placeholder="Your Name"
                value={form.name}
                onChange={(e) => {
                  setSent(false);
                  setForm({ ...form, name: e.target.value });
                }}
                className="w-full rounded-xl border border-red-950/70 bg-black/60 px-4 py-3 text-xs text-zinc-100 placeholder:text-zinc-500 outline-none transition-colors focus:border-red-700"
              />
              <input
                type="email"
                required
                placeholder="Your Email"
                value={form.email}
                onChange={(e) => {
                  setSent(false);
                  setForm({ ...form, email: e.target.value });
                }}
                className="w-full rounded-xl border border-red-950/70 bg-black/60 px-4 py-3 text-xs text-zinc-100 placeholder:text-zinc-500 outline-none transition-colors focus:border-red-700"
              />
              <textarea
                rows={4}
                required
                placeholder="Your Message"
                value={form.message}
                onChange={(e) => {
                  setSent(false);
                  setForm({ ...form, message: e.target.value });
                }}
                className="w-full resize-y rounded-xl border border-red-950/70 bg-black/60 px-4 py-3 text-xs text-zinc-100 placeholder:text-zinc-500 outline-none transition-colors focus:border-red-700"
              />
            </div>

            {sent && (
              <p className="mt-3 text-xs font-medium text-emerald-400">
                Signal received. The living will get back to you soon.
              </p>
            )}

            <button
              type="submit"
              className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#8b1122] via-[#c8192f] to-[#a11224] px-6 py-3.5 text-xs font-bold uppercase tracking-[0.2em] text-white shadow-[0_0_24px_-4px_rgba(220,38,38,0.6)] transition-all duration-200 hover:brightness-115 active:scale-[0.99]"
            >
              <SendIcon className="h-3.5 w-3.5" />
              <span>SEND MESSAGE</span>
            </button>
          </form>
        </div>

        {/* Right: Frequently Asked */}
        <div className="lg:col-span-6">
          <h2 className="mb-5 text-xl font-bold tracking-tight text-zinc-100 sm:text-2xl">
            <span className="text-red-500">Frequently</span> Asked
          </h2>

          <div className="space-y-3.5">
            {FAQS.map((faq, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div
                  key={faq.question}
                  className="rounded-xl border border-red-950/60 bg-[#0d0607]/80 backdrop-blur-sm transition-colors hover:border-red-900/70"
                >
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between px-5 py-4 text-left text-xs font-semibold text-zinc-100 sm:text-sm"
                  >
                    <span>{faq.question}</span>
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      className={`h-4 w-4 shrink-0 text-zinc-400 transition-transform duration-300 ease-out ${
                        isOpen ? "rotate-180 text-red-400" : ""
                      }`}
                      aria-hidden="true"
                    >
                      <path d="m6 9 6 6 6-6" />
                    </svg>
                  </button>
                  <div
                    className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                      isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div className="border-t border-red-950/40 px-5 pb-4 pt-3 text-xs leading-relaxed text-zinc-400">
                        {faq.answer}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
