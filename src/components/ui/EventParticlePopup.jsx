
import { useEffect } from "react";

export default function EventParticlePopup({
  event,
  onClose,
  type = "event",
}) {
  const isAchievement = type === "achievement";

  const config = {
    event: {
      category: "EVENT PARTICIPATION",
      organization: "ROBOTICS SOCIETY",
      footer: "CAPTURED MOMENT / 01",
      accent: "red",
    },
    achievement: {
      category: "ACHIEVEMENT UNLOCKED",
      organization: "RECOGNITION & MILESTONES",
      footer: "MILESTONE / 01",
      accent: "amber",
    },
  };

  const current = config[type] || config.event;

  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === "Escape") onClose();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    window.addEventListener("keydown", handleKey);

    return () => {
      window.removeEventListener("keydown", handleKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [onClose]);

  const accent = isAchievement
    ? "amber"
    : "red";

  const accentText = isAchievement
    ? "text-amber-400"
    : "text-red-500";

  const accentBorder = isAchievement
    ? "border-amber-500"
    : "border-red-500";

  const accentGlow = isAchievement
    ? "rgba(245,158,11,0.15)"
    : "rgba(220,20,40,0.15)";

  return (
    <div
      className="fixed inset-0 z-[9999] overflow-y-auto overscroll-contain bg-[#030303]/95 px-3 py-5 backdrop-blur-sm sm:px-6 sm:py-8 animate-[fadeIn_.25s_ease-out]"
      onClick={onClose}
    >
      {/* Background glow */}
      <div
        className={`pointer-events-none fixed left-1/2 top-1/2 h-[70vw] w-[70vw] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[100px] ${
          isAchievement ? "bg-amber-500/10" : "bg-red-600/10"
        } animate-pulse`}
      />

      {/* Rotating rings */}
      <div className={`pointer-events-none fixed left-1/2 top-1/2 h-[min(85vw,650px)] w-[min(85vw,650px)] -translate-x-1/2 -translate-y-1/2 rounded-full border ${accentBorder}/20 animate-[spin_18s_linear_infinite]`} />

      <div className="pointer-events-none fixed left-1/2 top-1/2 h-[min(70vw,500px)] w-[min(70vw,500px)] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-white/10 animate-[spin_12s_linear_infinite_reverse]" />

      {/* Main popup */}
      <div
        className="relative z-10 mx-auto my-auto w-full max-w-5xl animate-[popupEnter_.65s_cubic-bezier(.16,1,.3,1)]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="mb-4 flex items-center justify-between">
          <span className={`font-mono-cyber text-[10px] font-medium uppercase tracking-[0.45em] ${accentText}`}>
            {current.organization}
          </span>

          <button
            onClick={onClose}
            aria-label="Close popup"
            className={`group flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/20 bg-white/5 text-white transition-all duration-300 hover:rotate-90 ${accentBorder} hover:bg-white/10`}
          >
            ✕
          </button>
        </div>

        {/* Image frame */}
        <div
          className="group relative overflow-hidden rounded-xl border border-white/10 bg-black shadow-[0_0_60px_var(--popup-glow)]"
          style={{ "--popup-glow": accentGlow }}
        >
          {/* Red / Amber sweep */}
          <div className="pointer-events-none absolute inset-0 z-20 overflow-hidden">
            <div
              className={`absolute -left-1/2 top-0 h-full w-1/3 -skew-x-12 bg-gradient-to-r from-transparent ${
                isAchievement ? "via-amber-400/25" : "via-red-500/25"
              } to-transparent animate-[sweep_1.3s_ease-out_.15s_forwards]`}
            />
          </div>

          {/* Main image */}
          <img
            src={event.image}
            alt={event.title}
            className="relative z-10 mx-auto block max-h-[65vh] min-h-[180px] w-full object-contain animate-[imageReveal_.8s_cubic-bezier(.16,1,.3,1)_both]"
          />

          {/* Scanlines */}
          <div
            className="pointer-events-none absolute inset-0 z-20 opacity-[0.08]"
            style={{
              backgroundImage:
                "repeating-linear-gradient(0deg, transparent 0px, transparent 3px, #fff 4px)",
            }}
          />

          {/* Corner accents */}
          <div className={`pointer-events-none absolute left-3 top-3 z-30 h-7 w-7 border-l-2 border-t-2 ${accentBorder}`} />
          <div className={`pointer-events-none absolute right-3 top-3 z-30 h-7 w-7 border-r-2 border-t-2 ${accentBorder}`} />
          <div className={`pointer-events-none absolute bottom-3 left-3 z-30 h-7 w-7 border-b-2 border-l-2 ${accentBorder}`} />
          <div className={`pointer-events-none absolute bottom-3 right-3 z-30 h-7 w-7 border-b-2 border-r-2 ${accentBorder}`} />
        </div>

        {/* Information */}
        <div className="mt-6 flex flex-col gap-5 pb-6 animate-[textUp_.7s_ease-out_.2s_both]">
          <div>
            <p className={`font-mono-cyber text-[10px] font-medium uppercase tracking-[0.45em] ${accentText}`}>
              {current.category}
            </p>

            <h2 className="mt-2 font-mono-cyber text-2xl font-black uppercase tracking-tight text-white sm:text-4xl md:text-5xl">
              {event.title}
            </h2>
          </div>

          {/* Description */}
          <div className={`max-w-3xl border-l-2 ${accentBorder}/70 py-1 pl-4 sm:pl-5`}>
            <p className="mb-2 font-mono-cyber text-[9px] font-bold tracking-[0.3em] text-white/40 sm:text-[10px]">
              {isAchievement ? "ABOUT THIS ACHIEVEMENT" : "ABOUT THIS EVENT"}
            </p>

            <p className="whitespace-pre-line text-sm leading-7 text-white/65 sm:text-base sm:leading-8">
              {event.description ||
                "No description available."}
            </p>
          </div>

          {/* Footer */}
          <div className="flex items-center justify-between gap-3 border-t border-white/10 pt-4">
            <span className="text-xs text-white/65 sm:text-sm">
              {current.organization}
            </span>

            <span className="text-right text-xs text-white/65 sm:text-sm">
              {current.footer}
            </span>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        @keyframes popupEnter {
          from {
            opacity: 0;
            transform: scale(.96) translateY(20px);
          }
          to {
            opacity: 1;
            transform: scale(1) translateY(0);
          }
        }

        @keyframes imageReveal {
          0% {
            opacity: 0;
            transform: scale(1.12);
            filter: blur(12px) brightness(2);
          }
          60% {
            opacity: 1;
            filter: blur(0) brightness(1.5);
          }
          100% {
            opacity: 1;
            transform: scale(1);
            filter: blur(0) brightness(1);
          }
        }

        @keyframes sweep {
          0% { left: -50%; opacity: 0; }
          20% { opacity: 1; }
          100% { left: 130%; opacity: 0; }
        }

        @keyframes textUp {
          from {
            opacity: 0;
            transform: translateY(15px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          *, *::before, *::after {
            animation-duration: .01ms !important;
            animation-iteration-count: 1 !important;
          }
        }
      `}</style>
    </div>
  );
}
