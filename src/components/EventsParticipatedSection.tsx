"use client";
import { useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDownRight } from "lucide-react";
import EventParticlePopup from "./ui/EventParticlePopup"
export default function EventsParticipatedSection() {
  type Event = {
    image: string;
    title: string;
    number: string;
  };

  const eventParticipated = [
    { image: "/achievement-best-club.png",
      description:"Cool mist drifts lazily across the jagged mountain peaks as the first golden rays of sunlight pierce the horizon. The crisp air carries the earthy scent of damp pine needles and blooming wildflowers. Far below, a winding silver river reflects the pale morning sky like a ribbon of glass. Birds begin to stir in the dense canopy, filling the quiet valley with gentle, echoing songs. Everything feels still and untouched, offering a peaceful pause before the rest of the world wakes up.", 
      title: "Best Club Award", 
      number: "01" 
    },
    { image: "/achievement-eyantra-2025.png",
      description:"Cool mist drifts lazily across the jagged mountain peaks as the first golden rays of sunlight pierce the horizon. The crisp air carries the earthy scent of damp pine needles and blooming wildflowers. Far below, a winding silver river reflects the pale morning sky like a ribbon of glass. Birds begin to stir in the dense canopy, filling the quiet valley with gentle, echoing songs. Everything feels still and untouched, offering a peaceful pause before the rest of the world wakes up.", 
      title: "E-Yantra 2025", 
      number: "02" 
    },
    { image: "/achievement-roscon-2025.jpg",
      description:"Cool mist drifts lazily across the jagged mountain peaks as the first golden rays of sunlight pierce the horizon. The crisp air carries the earthy scent of damp pine needles and blooming wildflowers. Far below, a winding silver river reflects the pale morning sky like a ribbon of glass. Birds begin to stir in the dense canopy, filling the quiet valley with gentle, echoing songs. Everything feels still and untouched, offering a peaceful pause before the rest of the world wakes up.", 
      title: "ROSCon 2025",
      number: "03" 
    },
    { image: "/achievement-eyantra-air4.png",
      description:"Cool mist drifts lazily across the jagged mountain peaks as the first golden rays of sunlight pierce the horizon. The crisp air carries the earthy scent of damp pine needles and blooming wildflowers. Far below, a winding silver river reflects the pale morning sky like a ribbon of glass. Birds begin to stir in the dense canopy, filling the quiet valley with gentle, echoing songs. Everything feels still and untouched, offering a peaceful pause before the rest of the world wakes up.",
      title: "E-Yantra AIR 4",
      number: "04" 
    },
    { image: "/achievement-team.png",
      description:"Cool mist drifts lazily across the jagged mountain peaks as the first golden rays of sunlight pierce the horizon. The crisp air carries the earthy scent of damp pine needles and blooming wildflowers. Far below, a winding silver river reflects the pale morning sky like a ribbon of glass. Birds begin to stir in the dense canopy, filling the quiet valley with gentle, echoing songs. Everything feels still and untouched, offering a peaceful pause before the rest of the world wakes up.", 
      title: "ROSCon 2024",
      number: "05" 
    },
  ]
  const { scrollYProgress } = useScroll();
  const rotorRotation = useTransform(scrollYProgress, [0, 1], [0, 1440]);
  const [selectedEvent, setSelectedEvent] = useState<Event | null>(null);
  return (
    <main className="projects-page events-participated-page min-h-screen">
      <header className="projects-page-header">
        <a href="/" aria-label="Return to Robotics Society home"><img src="/navbar-logo.png" alt="Robotics Society" /></a>
        <a className="projects-home-link" href="/"><span aria-hidden="true">←</span> RETURN TO BASE</a>
      </header>
      <section className="projects-section relative overflow-hidden">
        <div aria-hidden="true" className="projects-grid absolute inset-0" />
        <div className="relative z-10 mx-auto w-full px-4 sm:px-5 lg:px-5">
          <div className="projects-hero relative flex min-h-[min(88svh,900px)] flex-col justify-center">
            <div className="mb-6 flex items-center gap-3 font-mono-cyber text-[10px] uppercase tracking-[0.38em] text-blue-300 sm:mb-8">
              <span className="projects-diamond" /><span>section_01 // field log</span>
            </div>
            <div className="projects-title-wrap relative">
              <motion.h1 className="projects-title events-participated-title" aria-label="Events Participated" initial={{ x: "-115vw", opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ type: "spring", stiffness: 100, damping: 18, mass: 0.75, delay: 0.1 }}>
                EVENTS PARTICIPATED
              </motion.h1>
            </div>
            <div className="mt-7 flex flex-col justify-between gap-5 border-t border-white/10 pt-5 sm:flex-row sm:items-end">
              <p className="max-w-xl font-body text-sm font-light leading-relaxed text-zinc-400 sm:text-base">From competition floors to collaborative builds, explore the events our team has taken part in.</p>
              <a href="#events-participated-archive" className="projects-scroll-cue"><span>SCROLL TO EXPLORE</span><ArrowDownRight aria-hidden="true" className="h-4 w-4" /></a>
            </div>
            <div className="scroll-motor" aria-hidden="true">
              <div className="scroll-motor-assembly"><motion.img className="scroll-motor-fan" src="/scroll-motor-fan.png" alt="" style={{ rotate: rotorRotation }} /></div>
              <span>SCROLL DRIVE</span>
            </div>
          </div>
          <div id="events-participated-archive" className="projects-archive events-participated-archive scroll-mt-8">
            <div className="mb-0 flex items-end justify-between gap-4 border-b border-white/10 pb-4">
              <div><p className="mb-2 font-mono-cyber text-[10px] uppercase tracking-[0.3em] text-cyan-300">// event log</p><h2 className="font-display text-2xl font-light uppercase tracking-wide text-white sm:text-4xl">Events Participated</h2></div>
              <span className="font-mono-cyber text-[9px] uppercase tracking-[0.2em] text-zinc-600">EVENT ARCHIVE</span>
            </div>
            <figure aria-label="Cybernetic arm artwork" className="events-participated-artwork -mx-4 mt-0 sm:-mx-5 lg:-mx-5">
              <img src="/cybernetic-arm-extended-blade.png" alt="Cybernetic arm with an extended blade" className="block h-auto w-full" />
            </figure>
          </div>
          
          <section
            aria-label="Event participation photos"
            className="relative isolate w-full overflow-hidden px-3 py-12 sm:px-6 sm:py-16 lg:px-8"
          >
            {/* Subtle background technical lines */}
            <div className="pointer-events-none absolute inset-0 -z-10 opacity-[0.12]">
              <div className="absolute left-[8%] top-0 h-full w-px bg-gradient-to-b from-transparent via-red-500/40 to-transparent" />
              <div className="absolute right-[8%] top-0 h-full w-px bg-gradient-to-b from-transparent via-red-500/40 to-transparent" />
            </div>

            {/* Gallery grid */}
            <div className="mx-auto grid max-w-[1450px] grid-cols-1 items-center gap-x-7 gap-y-10 sm:grid-cols-2 lg:grid-cols-6 lg:gap-x-8 lg:gap-y-12">

              {eventParticipated.map((event, index) => (
                <article
                  key={event.number}
                  tabIndex={0}
                  role="button"
                  aria-label={`${event.title}, click to view details`}
                  onClick={() => setSelectedEvent(event)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setSelectedEvent(event);
                    }
                  }}
                  className={`
                    group relative min-w-0 cursor-pointer outline-none
                    lg:col-span-2
                    ${index === 3 ? "lg:col-start-2" : ""}
                    ${index === 4 ? "lg:col-start-4" : ""}
                  `}
                >

                  {/* Outer technical frame */}
                  <div className="relative p-[5px]">

                    {/* Outer border */}
                    <div className="pointer-events-none absolute inset-0 rounded-lg border border-white/[0.12] transition-all duration-500 group-hover:border-red-500/50 group-hover:shadow-[0_0_25px_rgba(220,20,40,0.10)]" />

                    {/* Inner image container */}
                    <div className="relative overflow-hidden rounded-md border border-white/[0.06] bg-[#08090c]">

                      {/* Image - preserves original aspect ratio */}
                      <img
                        src={event.image}
                        alt={event.title}
                        loading="lazy"
                        decoding="async"
                        className="
                          relative z-0 block h-auto w-full
                          object-contain
                          transition-all duration-700 ease-out
                          group-hover:scale-[1.025]
                          group-hover:brightness-75
                        "
                      />

                      {/* Subtle hover overlay */}
                      <div className="pointer-events-none absolute inset-0 z-10 bg-red-950/0 transition-colors duration-500 group-hover:bg-red-950/10" />

                      {/* View event indicator */}
                      <div className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
                        <span className="font-mono-cyber border border-red-500/60 bg-black/70 px-5 py-3 text-[10px] tracking-[0.25em] text-white backdrop-blur-md">
                          VIEW EVENT ↗
                        </span>
                      </div>

                      {/* Corner brackets */}

                      <span className="pointer-events-none absolute left-0 top-0 z-30 h-7 w-7 border-l-2 border-t-2 border-red-500 transition-all duration-300 group-hover:h-10 group-hover:w-10" />

                      <span className="pointer-events-none absolute right-0 top-0 z-30 h-7 w-7 border-r-2 border-t-2 border-red-500 transition-all duration-300 group-hover:h-10 group-hover:w-10" />

                      <span className="pointer-events-none absolute bottom-0 left-0 z-30 h-7 w-7 border-b-2 border-l-2 border-red-500 transition-all duration-300 group-hover:h-10 group-hover:w-10" />

                      <span className="pointer-events-none absolute bottom-0 right-0 z-30 h-7 w-7 border-b-2 border-r-2 border-red-500 transition-all duration-300 group-hover:h-10 group-hover:w-10" />

                    </div>

                    {/* Technical index */}
                    <div className="pointer-events-none absolute -top-3 left-4 z-40 flex items-center gap-2 bg-[#030303] px-2 py-1">
                      <span className="h-1.5 w-1.5 rounded-full bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.8)]" />

                      <span className="font-mono-cyber text-[8px] tracking-[0.2em] text-white/40">
                        ARCHIVE / {String(index + 1).padStart(2, "0")}
                      </span>
                    </div>

                    {/* Bottom technical line */}
                    <div className="pointer-events-none absolute -bottom-2 right-4 z-40 flex items-center gap-1 bg-[#030303] px-2">
                      <span className="h-px w-5 bg-red-500/70" />
                      <span className="font-mono-cyber text-[8px] tracking-widest text-white/30">
                        RS-{String(index + 1).padStart(2, "0")}
                      </span>
                    </div>

                  </div>
                </article>
              ))}
            </div>

            {/* Bottom decorative line */}
            <div className="mx-auto mt-16 flex max-w-[1450px] items-center gap-4">
              <div className="flex gap-1">
                <span className="h-4 w-1 -skew-x-12 bg-red-600" />
                <span className="h-4 w-1 -skew-x-12 bg-red-600/60" />
                <span className="h-4 w-1 -skew-x-12 bg-red-600/30" />
              </div>

              <div className="h-px flex-1 bg-gradient-to-r from-white/20 via-white/10 to-transparent" />

              <span className="font-mono-cyber text-[9px] tracking-[0.25em] text-white/30">
                ROBOTICS SOCIETY / ARCHIVE
              </span>
            </div>
          </section>

          {/* Event popup */}
          {selectedEvent && (
            <EventParticlePopup
              event={selectedEvent}
              type="event"
              onClose={() => setSelectedEvent(null)}
            />
          )}

        </div>
      </section>
    </main>
  );
}
