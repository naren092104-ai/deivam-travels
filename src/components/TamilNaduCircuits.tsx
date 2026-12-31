import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import {
  REGIONAL_DISTANCES,
  TAMIL_NADU_HIGHLIGHTS,
  buildWhatsAppUrl,
} from '../data/travelData';
import { DepthCard } from './DepthCard';

gsap.registerPlugin(ScrollTrigger);

export function TamilNaduCircuits() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const imgs = el.querySelectorAll<HTMLImageElement>('.route-parallax-img');
      imgs.forEach((img) => {
        gsap.fromTo(
          img,
          { yPercent: -3, scale: 1.04 },
          {
            yPercent: 3,
            scale: 1.02,
            ease: 'none',
            scrollTrigger: {
              trigger: img.parentElement,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      });
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="routes"
      className="relative bg-[#F5F1EA] py-20 text-[#1A1714] sm:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Editorial Heading */}
        <div className="mb-12 flex flex-col justify-between gap-6 border-b border-[#1A1714]/15 pb-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="mb-3 flex items-center gap-3">
              <span className="h-[1px] w-8 bg-[#9E7F47]" aria-hidden="true" />
              <p className="font-tamil text-xs font-semibold tracking-wide text-[#9E7F47]">
                தமிழ்நாட்டின் பெருமை · Signature Corridors
              </p>
            </div>
            <h2 className="font-display text-4xl font-semibold leading-[1.03] text-[#1A1714] sm:text-5xl lg:text-6xl">
              From sacred kovils to misty ghats and golden shores.
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-[#5C544B]">
            Rooted in Vennathur, Rasipuram at the crossroads of Tamil Nadu, every departure balances serene timing, seasoned local driving, and effortless hospitality.
          </p>
        </div>

        {/* Balanced Full-Frame 3-Column Grid (Equal heights & full 4:3 photography) */}
        <div className="grid items-stretch gap-8 md:grid-cols-2 lg:grid-cols-3">
          {TAMIL_NADU_HIGHLIGHTS.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.65,
                delay: idx * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="flex h-full flex-col"
            >
              <DepthCard
                maxTilt={2.2}
                sheen={false}
                className="group flex h-full flex-col bg-[#FFFFFF] shadow-[0_10px_30px_rgba(26,23,20,0.06)]"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#E5DDD0]">
                  <img
                    src={item.image}
                    alt={item.imageAlt}
                    loading="lazy"
                    className="route-parallax-img h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                  />
                  <span className="font-mono-nums absolute left-4 top-4 bg-[#0A0908]/80 px-2.5 py-1 text-[10px] font-medium tracking-[0.18em] text-[#D4B47A] backdrop-blur-sm">
                    {item.index}
                  </span>
                </div>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <p className="font-tamil text-xs font-medium text-[#9E7F47]">
                      {item.tamilLabel}
                    </p>
                    <h3 className="mt-1.5 font-display text-3xl font-semibold text-[#1A1714]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-[11px] font-semibold tracking-[0.06em] uppercase text-[#5C544B]">
                      {item.places}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-[#4F473E]">
                      {item.description}
                    </p>
                  </div>

                  <a
                    href={buildWhatsAppUrl(item.whatsappMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 inline-flex w-fit items-center gap-1.5 border-b border-[#1A1714]/35 pb-1 text-[11px] font-semibold tracking-[0.14em] uppercase text-[#1A1714] transition-colors hover:border-[#9E7F47] hover:text-[#9E7F47] whitespace-nowrap"
                  >
                    Enquire Route
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </DepthCard>
            </motion.article>
          ))}
        </div>

        {/* Clean Distance Strip From Vennathur */}
        <div className="mt-14 border-t border-[#1A1714]/15 pt-8">
          <p className="mb-5 text-[10px] font-semibold tracking-[0.22em] uppercase text-[#9E7F47]">
            Road Distances From Vennathur Hub
          </p>
          <div className="grid grid-cols-2 gap-x-8 gap-y-4 sm:grid-cols-4 lg:grid-cols-8">
            {REGIONAL_DISTANCES.map((d) => (
              <div
                key={d.destination}
                className="flex flex-col border-l border-[#9E7F47]/40 pl-3"
              >
                <span className="text-xs font-medium text-[#5C544B]">
                  {d.destination}
                </span>
                <span className="font-mono-nums mt-0.5 text-sm font-semibold text-[#1A1714]">
                  {d.distance}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
