import { useEffect, useRef, useState } from "react";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import HouseRules from "./components/HouseRules";
import Navbar from "./components/navbar";
import Contact from "./pages/Contact";
import Experience from "./pages/Experience";

function SoundIcon({ muted }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" className="h-3.5 w-3.5" aria-hidden="true">
      <path d="M11 5 6 9H2v6h4l5 4V5Z" />
      {muted ? (
        <path d="m22 9-6 6M16 9l6 6" />
      ) : (
        <>
          <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
          <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
        </>
      )}
    </svg>
  );
}

function App() {
  const [pathname, setPathname] = useState(() => window.location.pathname || "/");
  const [soundOn, setSoundOn] = useState(false);
  const videoRef = useRef(null);

  useEffect(() => {
    const onPopState = () => setPathname(window.location.pathname || "/");
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  const navigate = (href) => {
    if (href === pathname) return;
    window.history.pushState({}, "", href);
    setPathname(href);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const NavLink = ({ href, onClick, ...props }) => (
    <a
      href={href}
      onClick={(e) => {
        if (onClick) onClick(e);
        if (href?.startsWith("/")) {
          e.preventDefault();
          navigate(href);
        }
      }}
      {...props}
    />
  );

  const toggleSound = () => {
    const next = !soundOn;
    setSoundOn(next);
    if (videoRef.current) {
      videoRef.current.muted = !next;
      if (next && videoRef.current.paused) {
        videoRef.current.play().catch(() => { });
      }
    }
  };

  const isExperience = pathname.startsWith("/experience");
  const isContact = pathname.startsWith("/contact");

  return (
    <div className="relative min-h-screen bg-[#060203] text-zinc-100">
      {/* Persistent Full-Bleed Background Video */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
        <video
          ref={videoRef}
          src="/Video-91246.mp4"
          autoPlay
          loop
          muted={!soundOn}
          playsInline
          className="h-full w-full object-cover opacity-50"
        />
        <div className="absolute inset-0 bg-black/60" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_65%_50%_at_50%_38%,rgba(153,27,27,0.28),rgba(69,10,10,0.12)_55%,transparent_80%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_45%,rgba(0,0,0,0.9)_100%)]" />
      </div>

      <div className="relative z-10 flex min-h-screen flex-col">
        <Navbar pathname={pathname} Link={NavLink} />

        <main className="flex-1 pt-20 sm:pt-24">
          {isExperience ? (
            <Experience onNavigate={navigate} />
          ) : isContact ? (
            <Contact />
          ) : (
            <>
              <Hero onNavigate={navigate} />
              {/* <HouseRules /> */}
            </>
          )}
        </main>

        <Footer onNavigate={navigate} />
      </div>

      {/* Global Sound Toggle */}
      <button
        type="button"
        onClick={toggleSound}
        aria-pressed={soundOn}
        className="fixed bottom-5 right-5 z-30 inline-flex items-center gap-2 rounded-full border border-red-950/80 bg-zinc-950/85 px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-zinc-200 shadow-lg backdrop-blur-md transition-colors hover:border-red-700/70 hover:text-white"
      >
        <SoundIcon muted={!soundOn} />
        <span>{soundOn ? "SOUND ON" : "SOUND OFF"}</span>
      </button>
    </div>
  );
}

export default App;
