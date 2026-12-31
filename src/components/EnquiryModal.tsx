import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Send, X } from 'lucide-react';
import {
  BUSINESS,
  FLEET_VEHICLES,
  TRAVEL_EXPERIENCES,
  buildWhatsAppUrl,
} from '../data/travelData';

interface EnquiryModalProps {
  open: boolean;
  initialVehicleName?: string;
  onClose: () => void;
}

export function EnquiryModal({
  open,
  initialVehicleName,
  onClose,
}: EnquiryModalProps) {
  const [vehicle, setVehicle] = useState(
    initialVehicleName ?? FLEET_VEHICLES[5].name
  );
  const [tripType, setTripType] = useState(TRAVEL_EXPERIENCES[0].title);
  const [pickup, setPickup] = useState('');
  const [destination, setDestination] = useState('');
  const [travelDate, setTravelDate] = useState('');
  const [passengers, setPassengers] = useState('');

  useEffect(() => {
    if (initialVehicleName) setVehicle(initialVehicleName);
  }, [initialVehicleName]);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  const message = useMemo(() => {
    const lines = [
      'Hello Sri Deivam Travels,',
      `I would like to enquire about a *${tripType}* using a *${vehicle}*.`,
    ];
    if (pickup.trim()) lines.push(`Pickup Location: ${pickup.trim()}`);
    if (destination.trim()) lines.push(`Destination: ${destination.trim()}`);
    if (travelDate.trim()) lines.push(`Travel Date: ${travelDate.trim()}`);
    if (passengers.trim()) lines.push(`Passengers: ${passengers.trim()}`);
    lines.push('Please share availability and quotation details.');
    return lines.join('\n');
  }, [tripType, vehicle, pickup, destination, travelDate, passengers]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
          className="fixed inset-0 z-[80] flex items-center justify-center bg-[#0A0908]/88 p-4 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-label="WhatsApp Enquiry Form"
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[92vh] w-full max-w-xl overflow-y-auto border border-[#D4B47A]/35 bg-[#12110F] p-6 text-[#F5F1EA] shadow-[0_30px_90px_rgba(0,0,0,0.65)] sm:p-8"
          >
            <button
              type="button"
              onClick={onClose}
              className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center border border-[#D4B47A]/25 text-[#C7BFAF] transition-colors hover:border-[#D4B47A] hover:text-[#F5F1EA] cursor-pointer"
              aria-label="Close enquiry modal"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>

            <p className="text-[10px] font-semibold tracking-[0.22em] uppercase text-[#D4B47A]">
              Direct Enquiry · {BUSINESS.phoneDisplay}
            </p>
            <h3 className="mt-1.5 font-display text-3xl font-medium text-[#F5F1EA] sm:text-4xl">
              Reserve Your Journey
            </h3>
            <p className="mt-1.5 text-xs text-[#9F9689]">
              Instant pre-filled WhatsApp enquiry sent directly to {BUSINESS.owner}.
            </p>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <label className="block">
                <span className="mb-1.5 block text-[10px] font-semibold tracking-[0.14em] uppercase text-[#D4B47A]">
                  Vehicle
                </span>
                <select
                  value={vehicle}
                  onChange={(e) => setVehicle(e.target.value)}
                  className="w-full border border-[#D4B47A]/25 bg-[#1B1917] px-3.5 py-2.5 text-sm text-[#F5F1EA] outline-none focus:border-[#D4B47A]"
                >
                  {FLEET_VEHICLES.map((v) => (
                    <option key={v.id} value={v.name} className="bg-[#1B1917]">
                      {v.name}
                    </option>
                  ))}
                </select>
              </label>

              <label className="block">
                <span className="mb-1.5 block text-[10px] font-semibold tracking-[0.14em] uppercase text-[#D4B47A]">
                  Category
                </span>
                <select
                  value={tripType}
                  onChange={(e) => setTripType(e.target.value)}
                  className="w-full border border-[#D4B47A]/25 bg-[#1B1917] px-3.5 py-2.5 text-sm text-[#F5F1EA] outline-none focus:border-[#D4B47A]"
                >
                  {TRAVEL_EXPERIENCES.map((exp) => (
                    <option key={exp.id} value={exp.title} className="bg-[#1B1917]">
                      {exp.title}
                    </option>
                  ))}
                </select>
              </label>

              <label className="block">
                <span className="mb-1.5 block text-[10px] font-semibold tracking-[0.14em] uppercase text-[#D4B47A]">
                  Pickup Location
                </span>
                <input
                  type="text"
                  value={pickup}
                  onChange={(e) => setPickup(e.target.value)}
                  placeholder="e.g., Rasipuram"
                  className="w-full border border-[#D4B47A]/25 bg-[#1B1917] px-3.5 py-2.5 text-sm text-[#F5F1EA] placeholder-[#6E675E] outline-none focus:border-[#D4B47A]"
                />
              </label>

              <label className="block">
                <span className="mb-1.5 block text-[10px] font-semibold tracking-[0.14em] uppercase text-[#D4B47A]">
                  Destination
                </span>
                <input
                  type="text"
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                  placeholder="e.g., Madurai / Kolli Hills"
                  className="w-full border border-[#D4B47A]/25 bg-[#1B1917] px-3.5 py-2.5 text-sm text-[#F5F1EA] placeholder-[#6E675E] outline-none focus:border-[#D4B47A]"
                />
              </label>

              <label className="block">
                <span className="mb-1.5 block text-[10px] font-semibold tracking-[0.14em] uppercase text-[#D4B47A]">
                  Travel Date
                </span>
                <input
                  type="date"
                  value={travelDate}
                  onChange={(e) => setTravelDate(e.target.value)}
                  className="w-full border border-[#D4B47A]/25 bg-[#1B1917] px-3.5 py-2.5 text-sm text-[#F5F1EA] outline-none focus:border-[#D4B47A] [color-scheme:dark]"
                />
              </label>

              <label className="block">
                <span className="mb-1.5 block text-[10px] font-semibold tracking-[0.14em] uppercase text-[#D4B47A]">
                  Passengers
                </span>
                <input
                  type="number"
                  min="1"
                  max="100"
                  value={passengers}
                  onChange={(e) => setPassengers(e.target.value)}
                  placeholder="e.g., 12"
                  className="w-full border border-[#D4B47A]/25 bg-[#1B1917] px-3.5 py-2.5 text-sm text-[#F5F1EA] placeholder-[#6E675E] outline-none focus:border-[#D4B47A]"
                />
              </label>
            </div>

            <div className="mt-5 border border-[#D4B47A]/18 bg-[#0A0908] p-3.5">
              <pre className="whitespace-pre-wrap font-sans text-[11px] leading-relaxed text-[#C7BFAF]">
                {message}
              </pre>
            </div>

            <a
              href={buildWhatsAppUrl(message)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={onClose}
              className="mt-5 flex w-full items-center justify-center gap-2 bg-[#D4B47A] px-6 py-3.5 text-[11px] font-semibold tracking-[0.14em] uppercase text-[#0A0908] transition-colors hover:bg-[#F5F1EA]"
            >
              <Send className="h-4 w-4" aria-hidden="true" />
              Continue to WhatsApp
            </a>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
