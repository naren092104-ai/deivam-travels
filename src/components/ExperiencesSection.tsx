import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { TRAVEL_EXPERIENCES, buildWhatsAppUrl } from '../data/travelData';

export function ExperiencesSection() {
  const [activeId, setActiveId] = useState<string>(TRAVEL_EXPERIENCES[0].id);
  const activeExp =
    TRAVEL_EXPERIENCES.find((e) => e.id === activeId) ?? TRAVEL_EXPERIENCES[0];

  return (
    <section
      id="experiences"
      className="relative bg-[#F5F1EA] py-24 text-[#1A1714] sm:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Heading */}
        <div className="mb-14 flex flex-col justify-between gap-6 border-b border-[#1A1714]/15 pb-9 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="mb-3 flex items-center gap-3">
              <span className="h-[1px] w-8 bg-[#9E7F47]" aria-hidden="true" />
              <p className="font-tamil text-xs font-semibold tracking-wide text-[#9E7F47]">
                பயண அனுபவங்கள் · Curated Journeys
              </p>
            </div>
            <h2 className="font-display text-4xl font-semibold leading-[1.03] text-[#1A1714] sm:text-5xl lg:text-6xl">
              Every occasion deserves its own rhythm.
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-[#5C544B]">
            From sacred dawn temple runs to grand wedding guest convoys and executive retreats, we tailor every vehicle cleanly around your itinerary.
          </p>
        </div>

        <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Sticky Cinematic Preview Image (Desktop) */}
          <div className="hidden lg:col-span-5 lg:block">
            <div className="sticky top-28">
              <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#1A1816]">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={activeExp.id}
                    src={activeExp.image}
                    alt={activeExp.imageAlt}
                    initial={{ opacity: 0, scale: 1.05 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.99 }}
                    transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                    className="h-full w-full object-cover"
                  />
                </AnimatePresence>
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0A0908]/85 via-[#0A0908]/15 to-transparent"
                />
                <div className="absolute inset-x-0 bottom-0 p-7 text-[#F5F1EA]">
                  <p className="font-mono-nums text-[10px] tracking-[0.22em] uppercase text-[#D4B47A]">
                    {activeExp.index} · {activeExp.recommendedFleet}
                  </p>
                  <p className="mt-1.5 font-display text-3xl font-medium">
                    {activeExp.title}
                  </p>
                  <p className="font-tamil mt-1 text-xs text-[#DFD7C8]">
                    {activeExp.tamilTitle}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Interactive Experience Ledger */}
          <div className="border-t border-[#1A1714]/18 lg:col-span-7">
            {TRAVEL_EXPERIENCES.map((exp) => {
              const isOpen = activeId === exp.id;
              return (
                <div
                  key={exp.id}
                  onMouseEnter={() => {
                    if (window.matchMedia('(hover: hover)').matches) {
                      setActiveId(exp.id);
                    }
                  }}
                  className={`border-b transition-colors duration-300 ${
                    isOpen ? 'border-[#9E7F47]' : 'border-[#1A1714]/15'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setActiveId(exp.id)}
                    aria-expanded={isOpen}
                    className="group flex w-full items-center justify-between gap-5 py-6 text-left cursor-pointer"
                  >
                    <div className="flex items-baseline gap-5 sm:gap-7">
                      <span
                        className={`font-mono-nums text-xs transition-colors ${
                          isOpen
                            ? 'text-[#9E7F47]'
                            : 'text-[#847A6D] group-hover:text-[#9E7F47]'
                        }`}
                      >
                        {exp.index}
                      </span>
                      <div>
                        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                          <h3
                            className={`font-display text-2xl font-semibold transition-colors sm:text-4xl ${
                              isOpen
                                ? 'text-[#1A1714]'
                                : 'text-[#4E463D] group-hover:text-[#1A1714]'
                            }`}
                          >
                            {exp.title}
                          </h3>
                          <span className="font-tamil text-[11px] text-[#9E7F47]">
                            {exp.tamilTitle}
                          </span>
                        </div>
                        <p className="mt-1 text-xs text-[#5C544B] sm:text-sm">
                          {exp.subtitle}
                        </p>
                      </div>
                    </div>

                    <ArrowUpRight
                      className={`h-5 w-5 shrink-0 transition-transform duration-300 ${
                        isOpen
                          ? 'rotate-45 text-[#9E7F47]'
                          : 'text-[#8A8073] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#9E7F47]'
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="pb-7 pl-9 pr-2 sm:pl-12">
                          {/* Inline Photo for Mobile & Tablet */}
                          <div className="mb-5 aspect-[16/10] w-full overflow-hidden bg-[#1A1816] lg:hidden">
                            <img
                              src={exp.image}
                              alt={exp.imageAlt}
                              loading="lazy"
                              className="h-full w-full object-cover"
                            />
                          </div>

                          <p className="max-w-xl text-sm leading-relaxed text-[#463F37]">
                            {exp.description}
                          </p>

                          <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-[#1A1714]/12 pt-4">
                            <p className="text-[11px] text-[#5C544B]">
                              Recommended:{' '}
                              <span className="font-semibold text-[#1A1714]">
                                {exp.recommendedFleet}
                              </span>
                            </p>
                            <a
                              href={buildWhatsAppUrl(exp.whatsappMessage)}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 border-b border-[#9E7F47] pb-0.5 text-[11px] font-semibold tracking-[0.12em] uppercase text-[#1A1714] transition-colors hover:text-[#9E7F47] whitespace-nowrap"
                            >
                              Enquire {exp.title}
                              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                            </a>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
