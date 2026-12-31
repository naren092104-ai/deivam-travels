import { motion } from 'framer-motion';
import { Phone } from 'lucide-react';
import { ABOUT_PILLARS, BUSINESS } from '../data/travelData';

export function AboutSection() {
  return (
    <section
      id="about"
      className="relative bg-[#0A0908] py-24 text-[#F5F1EA] sm:py-32"
    >
      <div className="champagne-rule absolute inset-x-0 top-0" aria-hidden="true" />

      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left Narrative + Emblem Plaque */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <div className="mb-3 flex items-center gap-3">
              <span className="h-[1px] w-8 bg-[#D4B47A]" aria-hidden="true" />
              <p className="font-tamil text-xs font-medium tracking-wide text-[#D4B47A]">
                எங்களை பற்றி · About Us
              </p>
            </div>

            <h2 className="font-display text-4xl font-medium leading-[1.03] text-[#F5F1EA] sm:text-5xl lg:text-6xl">
              Built on engineering care &amp; Tamil warmth.
            </h2>

            <p className="mt-6 font-display text-xl italic leading-relaxed text-[#E8D2A6] sm:text-2xl">
              “Every journey deserves calm hands, a spotless cabin, and genuine hospitality from doorstep to destination.”
            </p>

            <p className="mt-5 text-sm leading-relaxed text-[#B9B0A2]">
              Managed directly by{' '}
              <strong className="font-semibold text-[#F5F1EA]">
                {BUSINESS.owner}
              </strong>{' '}
              in {BUSINESS.location},{' '}
              <strong className="font-semibold text-[#F5F1EA]">
                {BUSINESS.name}
              </strong>{' '}
              combines disciplined mechanical maintenance with trusted local familiarity. Whether accompanying elders to Madurai, climbing the 70 bends of Kolli Hills, or coordinating wedding guests, you speak directly with the owner.
            </p>

            {/* Official Sri Deivam Travels Obsidian & Gold Emblem */}
            <div className="mt-10 flex items-center gap-6 border border-[#D4B47A]/25 bg-[#12110F] p-5 sm:p-6">
              <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-sm bg-[#0A0908] p-1.5 ring-1 ring-[#D4B47A]/35">
                <img
                  src={BUSINESS.logo}
                  alt="Official Sri Deivam Travels emblem"
                  loading="lazy"
                  className="h-full w-full object-contain mix-blend-screen"
                />
              </div>
              <div>
                <p className="text-[10px] font-semibold tracking-[0.2em] uppercase text-[#D4B47A]">
                  Managed By
                </p>
                <p className="mt-1 font-display text-2xl font-medium text-[#F5F1EA]">
                  {BUSINESS.owner}
                </p>
                <p className="font-tamil mt-0.5 text-xs text-[#B9B0A2]">
                  {BUSINESS.locationTamil}
                </p>
                <a
                  href={`tel:+${BUSINESS.whatsappNumber}`}
                  className="mt-2 inline-flex items-center gap-1.5 font-mono-nums text-xs text-[#D4B47A] transition-colors hover:text-[#F5F1EA]"
                >
                  <Phone className="h-3 w-3" aria-hidden="true" />
                  {BUSINESS.phoneDisplay}
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right 2x2 Architectural Pillars */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-center lg:col-span-7"
          >
            <div className="grid border-t border-[#D4B47A]/25 sm:grid-cols-2">
              {ABOUT_PILLARS.map((pillar, idx) => (
                <div
                  key={pillar.index}
                  className={`border-b border-[#D4B47A]/20 py-9 ${
                    idx % 2 === 0 ? 'sm:border-r sm:pr-9' : 'sm:pl-9'
                  }`}
                >
                  <p className="font-mono-nums text-xs font-medium tracking-[0.18em] text-[#D4B47A]">
                    {pillar.index}
                  </p>
                  <h3 className="mt-3 font-display text-3xl font-medium text-[#F5F1EA]">
                    {pillar.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#B9B0A2]">
                    {pillar.detail}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-10 flex flex-wrap items-center justify-between gap-6 border-l-2 border-[#D4B47A] pl-6">
              <div>
                <p className="text-[10px] font-semibold tracking-[0.22em] uppercase text-[#D4B47A]">
                  Operating Base
                </p>
                <p className="mt-1 font-display text-2xl text-[#F5F1EA]">
                  {BUSINESS.location}
                </p>
              </div>
              <div>
                <p className="text-[10px] font-semibold tracking-[0.22em] uppercase text-[#D4B47A]">
                  Service Coverage
                </p>
                <p className="mt-1 text-sm text-[#C7BFAF]">
                  Tamil Nadu · Kerala · Karnataka · Andhra Pradesh
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
