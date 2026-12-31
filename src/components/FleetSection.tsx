import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Briefcase, MessageCircle, Users } from 'lucide-react';
import {
  FLEET_VEHICLES,
  type VehicleCategory,
  type VehicleCategoryId,
  buildWhatsAppUrl,
} from '../data/travelData';
import { DepthCard } from './DepthCard';

interface FleetSectionProps {
  onEnquireVehicle: (vehicle: VehicleCategory) => void;
}

export function FleetSection({ onEnquireVehicle }: FleetSectionProps) {
  const [filter, setFilter] = useState<VehicleCategoryId | 'all'>('all');

  const items =
    filter === 'all'
      ? FLEET_VEHICLES
      : FLEET_VEHICLES.filter((v) => v.id === filter);

  const featuredBus =
    filter === 'all'
      ? FLEET_VEHICLES.find((v) => v.id === 'tourist-bus')
      : null;

  const gridItems =
    filter === 'all'
      ? FLEET_VEHICLES.filter((v) => v.id !== 'tourist-bus')
      : items;

  return (
    <section
      id="fleet"
      className="relative bg-[#0A0908] py-24 text-[#F5F1EA] sm:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Heading & Filter Bar */}
        <div className="mb-14 flex flex-col justify-between gap-8 border-b border-[#D4B47A]/20 pb-9 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="mb-3 flex items-center gap-3">
              <span className="h-[1px] w-8 bg-[#D4B47A]" aria-hidden="true" />
              <p className="font-tamil text-xs font-medium tracking-wide text-[#D4B47A]">
                வாகன தொகுப்பு · The Fleet
              </p>
            </div>
            <h2 className="font-display text-4xl font-medium leading-[1.03] text-[#F5F1EA] sm:text-5xl lg:text-6xl">
              Six classes of curated comfort.
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter Vehicle Fleet"
            className="no-scrollbar flex items-center gap-6 overflow-x-auto pb-1"
          >
            {[
              { id: 'all' as const, label: 'All (6)' },
              ...FLEET_VEHICLES.map((v) => ({ id: v.id, label: v.categoryLabel })),
            ].map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => setFilter(tab.id)}
                  className={`relative pb-2.5 text-[11px] font-semibold tracking-[0.12em] uppercase transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'text-[#D4B47A]'
                      : 'text-[#9F9689] hover:text-[#F5F1EA]'
                  }`}
                >
                  {tab.label}
                  {active && (
                    <motion.span
                      layoutId="fleet-active-tab"
                      transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                      className="absolute inset-x-0 bottom-0 h-[1.5px] bg-[#D4B47A]"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={filter}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* Flagship Horizontal Showroom Spread */}
            {featuredBus && (
              <div className="mb-14">
                <DepthCard
                  maxTilt={1.6}
                  className="group grid items-stretch overflow-hidden border border-[#D4B47A]/25 bg-[#12110F] lg:grid-cols-12"
                >
                  <div className="relative aspect-[16/9] overflow-hidden bg-[#1A1816] lg:col-span-7 lg:aspect-auto lg:min-h-[430px]">
                    <img
                      src={featuredBus.image}
                      alt={featuredBus.imageAlt}
                      loading="lazy"
                      className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0A0908]/60 via-transparent to-transparent"
                    />
                    <span className="font-mono-nums absolute left-5 top-5 border border-[#D4B47A]/45 bg-[#0A0908]/80 px-3 py-1.5 text-[10px] tracking-[0.2em] uppercase text-[#D4B47A] backdrop-blur-sm">
                      {featuredBus.index} · Flagship Coach
                    </span>
                  </div>

                  <div className="flex flex-col justify-between p-8 sm:p-11 lg:col-span-5">
                    <div>
                      <p className="text-[11px] font-medium tracking-[0.18em] uppercase text-[#D4B47A]">
                        {featuredBus.modelSubtitle}
                      </p>
                      <h3 className="mt-2 font-display text-4xl font-medium text-[#F5F1EA] sm:text-5xl">
                        {featuredBus.name}
                      </h3>

                      <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 border-y border-[#D4B47A]/20 py-4 text-xs text-[#E4DDD0]">
                        <span className="inline-flex items-center gap-2 font-mono-nums">
                          <Users className="h-4 w-4 text-[#D4B47A]" aria-hidden="true" />
                          {featuredBus.seating}
                        </span>
                        <span className="inline-flex items-center gap-2 text-[#B9B0A2]">
                          <Briefcase className="h-3.5 w-3.5 text-[#D4B47A]" aria-hidden="true" />
                          {featuredBus.luggage}
                        </span>
                      </div>

                      <p className="mt-5 text-sm leading-relaxed text-[#C7BFAF]">
                        {featuredBus.description}
                      </p>

                      <div className="mt-5 flex flex-wrap gap-2">
                        {featuredBus.features.map((feat) => (
                          <span
                            key={feat}
                            className="border border-[#D4B47A]/20 bg-[#1A1816] px-3 py-1 text-[10px] tracking-[0.08em] uppercase text-[#D9D0C1]"
                          >
                            {feat}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="mt-8 flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        onClick={() => onEnquireVehicle(featuredBus)}
                        className="inline-flex items-center justify-center gap-2 bg-[#D4B47A] px-6 py-3.5 text-[11px] font-semibold tracking-[0.14em] uppercase text-[#0A0908] transition-colors hover:bg-[#F5F1EA] cursor-pointer whitespace-nowrap"
                      >
                        <MessageCircle className="h-4 w-4" aria-hidden="true" />
                        Enquire This Bus
                      </button>
                      <a
                        href={buildWhatsAppUrl(featuredBus.whatsappContext)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 border border-[#D4B47A]/35 px-5 py-3.5 text-[11px] font-medium tracking-[0.12em] uppercase text-[#E4DDD0] transition-colors hover:border-[#D4B47A] hover:text-[#D4B47A] whitespace-nowrap"
                      >
                        Direct Chat
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </DepthCard>
              </div>
            )}

            {/* Showroom Grid for Remaining Categories */}
            <div
              className={
                gridItems.length === 1
                  ? 'mx-auto max-w-4xl'
                  : 'grid gap-8 md:grid-cols-2 lg:grid-cols-3'
              }
            >
              {gridItems.map((vehicle, idx) => {
                const isWide = filter === 'all' && idx === 3;
                return (
                  <article
                    key={vehicle.id}
                    className={isWide ? 'md:col-span-2 lg:col-span-2' : ''}
                  >
                    <DepthCard
                      maxTilt={2.4}
                      className="group flex h-full flex-col overflow-hidden border border-[#D4B47A]/20 bg-[#12110F] transition-colors duration-300 hover:border-[#D4B47A]/45"
                    >
                      <div
                        className={`relative overflow-hidden bg-[#1A1816] ${
                          isWide ? 'aspect-[16/9]' : 'aspect-[4/3]'
                        }`}
                      >
                        <img
                          src={vehicle.image}
                          alt={vehicle.imageAlt}
                          loading="lazy"
                          className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                        />
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#12110F]/65 via-transparent to-transparent"
                        />
                        <span className="font-mono-nums absolute left-4 top-4 bg-[#0A0908]/80 px-2.5 py-1 text-[10px] tracking-[0.18em] text-[#D4B47A] backdrop-blur-sm">
                          {vehicle.index}
                        </span>
                      </div>

                      <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                        <div>
                          <div className="flex items-baseline justify-between gap-4">
                            <p className="text-[10px] font-medium tracking-[0.16em] uppercase text-[#D4B47A]">
                              {vehicle.modelSubtitle}
                            </p>
                            <p className="font-mono-nums text-[11px] font-medium text-[#E8D2A6] shrink-0">
                              {vehicle.seating}
                            </p>
                          </div>

                          <h3 className="mt-2 font-display text-3xl font-medium text-[#F5F1EA]">
                            {vehicle.name}
                          </h3>

                          <p className="mt-2.5 text-sm leading-relaxed text-[#B9B0A2]">
                            {vehicle.description}
                          </p>

                          <p className="mt-4 text-[11px] text-[#8F877B]">
                            {vehicle.idealFor}
                          </p>
                        </div>

                        <div className="mt-6 flex items-center justify-between gap-4 border-t border-[#D4B47A]/15 pt-4">
                          <button
                            type="button"
                            onClick={() => onEnquireVehicle(vehicle)}
                            className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.14em] uppercase text-[#D4B47A] transition-colors hover:text-[#F5F1EA] cursor-pointer whitespace-nowrap"
                          >
                            <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                            Enquire Now
                          </button>

                          <a
                            href={buildWhatsAppUrl(vehicle.whatsappContext)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-[11px] font-medium tracking-[0.08em] text-[#B9B0A2] transition-colors hover:text-[#D4B47A] whitespace-nowrap"
                          >
                            WhatsApp
                            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </a>
                        </div>
                      </div>
                    </DepthCard>
                  </article>
                );
              })}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
