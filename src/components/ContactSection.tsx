import { useMemo, useState } from 'react';
import {
  Check,
  Copy,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import {
  BUSINESS,
  FLEET_VEHICLES,
  TRAVEL_EXPERIENCES,
  buildWhatsAppUrl,
} from '../data/travelData';

export function ContactSection() {
  const [selectedTrip, setSelectedTrip] = useState(TRAVEL_EXPERIENCES[0].title);
  const [selectedVehicle, setSelectedVehicle] = useState(FLEET_VEHICLES[5].name);
  const [pickupLocation, setPickupLocation] = useState('');
  const [destination, setDestination] = useState('');
  const [travelDate, setTravelDate] = useState('');
  const [passengers, setPassengers] = useState('');
  const [notes, setNotes] = useState('');
  const [copied, setCopied] = useState(false);

  const message = useMemo(() => {
    const lines = [
      'Hello Sri Deivam Travels,',
      `I would like to enquire about a *${selectedTrip}* using a *${selectedVehicle}*.`,
    ];
    if (pickupLocation.trim()) lines.push(`Pickup Location: ${pickupLocation.trim()}`);
    if (destination.trim()) lines.push(`Destination: ${destination.trim()}`);
    if (travelDate.trim()) lines.push(`Travel Date: ${travelDate.trim()}`);
    if (passengers.trim()) lines.push(`Passengers: ${passengers.trim()}`);
    if (notes.trim()) lines.push(`Additional Notes: ${notes.trim()}`);
    lines.push('Please share availability and booking details.');
    return lines.join('\n');
  }, [
    selectedTrip,
    selectedVehicle,
    pickupLocation,
    destination,
    travelDate,
    passengers,
    notes,
  ]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(BUSINESS.phoneDisplay);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="contact"
      className="relative bg-[#141210] py-24 text-[#F5F1EA] sm:py-32"
    >
      <div className="champagne-rule absolute inset-x-0 top-0" aria-hidden="true" />

      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Direct Contact Details + Google Map */}
          <div className="flex flex-col justify-between gap-10 lg:col-span-5">
            <div>
              <div className="mb-3 flex items-center gap-3">
                <span className="h-[1px] w-8 bg-[#D4B47A]" aria-hidden="true" />
                <p className="font-tamil text-xs font-medium tracking-wide text-[#D4B47A]">
                  தொடர்பு கொள்ள · Contact &amp; Booking
                </p>
              </div>
              <h2 className="font-display text-4xl font-medium leading-[1.03] text-[#F5F1EA] sm:text-5xl">
                Begin your journey with a direct message.
              </h2>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-[#B9B0A2]">
                No middlemen or rigid packages. Reach us directly on WhatsApp or phone to check vehicle availability for your travel dates.
              </p>

              <div className="mt-9 divide-y divide-[#D4B47A]/20 border-y border-[#D4B47A]/20">
                <div className="py-5">
                  <p className="text-[10px] font-semibold tracking-[0.2em] uppercase text-[#9F9689]">
                    Company &amp; Management
                  </p>
                  <p className="mt-1 font-display text-2xl font-medium text-[#F5F1EA]">
                    {BUSINESS.name}
                  </p>
                  <p className="mt-0.5 text-xs font-medium tracking-wide text-[#D4B47A]">
                    {BUSINESS.owner}
                  </p>
                </div>

                <div className="flex items-start justify-between gap-4 py-5">
                  <div>
                    <p className="flex items-center gap-2 text-[10px] font-semibold tracking-[0.2em] uppercase text-[#9F9689]">
                      <Phone className="h-3.5 w-3.5 text-[#D4B47A]" aria-hidden="true" />
                      Phone &amp; WhatsApp
                    </p>
                    <a
                      href={`tel:+${BUSINESS.whatsappNumber}`}
                      className="mt-1 block font-mono-nums text-lg font-medium text-[#F5F1EA] transition-colors hover:text-[#D4B47A]"
                    >
                      {BUSINESS.phoneDisplay}
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex shrink-0 items-center gap-1.5 border border-[#D4B47A]/35 bg-[#1A1816] px-3.5 py-2 text-[11px] font-medium text-[#F5F1EA] transition-colors hover:border-[#D4B47A] hover:text-[#D4B47A] cursor-pointer whitespace-nowrap"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#D4B47A]" aria-hidden="true" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        Copy
                      </>
                    )}
                  </button>
                </div>

                <div className="flex items-start justify-between gap-4 py-5">
                  <div>
                    <p className="flex items-center gap-2 text-[10px] font-semibold tracking-[0.2em] uppercase text-[#9F9689]">
                      <MapPin className="h-3.5 w-3.5 text-[#D4B47A]" aria-hidden="true" />
                      Business Location
                    </p>
                    <p className="mt-1 text-sm font-medium text-[#F5F1EA]">
                      {BUSINESS.location}
                    </p>
                    <p className="font-tamil mt-0.5 text-xs text-[#9F9689]">
                      {BUSINESS.locationTamil}
                    </p>
                  </div>
                  <a
                    href={BUSINESS.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="shrink-0 border border-[#D4B47A]/35 bg-[#1A1816] px-3.5 py-2 text-[11px] font-medium text-[#F5F1EA] transition-colors hover:border-[#D4B47A] hover:text-[#D4B47A] whitespace-nowrap"
                  >
                    Directions
                  </a>
                </div>
              </div>
            </div>

            {/* Embedded Interactive Google Maps Frame */}
            <div className="overflow-hidden border border-[#D4B47A]/25 bg-[#0A0908]">
              <div className="relative h-52 w-full">
                <iframe
                  title="Sri Deivam Travels Location Map — Vennathur, Rasipuram, Tamil Nadu"
                  src={BUSINESS.mapsEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-full w-full border-0 grayscale-[55%] contrast-[1.05] invert-[90%] hue-rotate-180"
                  allowFullScreen
                />
              </div>
              <div className="flex items-center justify-between border-t border-[#D4B47A]/20 bg-[#1A1816]/80 px-4 py-2.5 text-[11px]">
                <span className="text-[#C7BFAF]">{BUSINESS.shortLocation}</span>
                <a
                  href={BUSINESS.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold tracking-[0.08em] uppercase text-[#D4B47A] transition-colors hover:text-[#F5F1EA]"
                >
                  Open in Google Maps →
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Complete WhatsApp Enquiry Builder */}
          <div className="border border-[#D4B47A]/25 bg-[#0A0908] p-7 sm:p-10 lg:col-span-7">
            <h3 className="font-display text-3xl font-medium text-[#F5F1EA] sm:text-4xl">
              WhatsApp Enquiry Concierge
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-[#9F9689] sm:text-sm">
              Choose your preferred vehicle, travel category, and route details to send an instant pre-formatted WhatsApp enquiry directly to {BUSINESS.phoneDisplay}.
            </p>

            <div className="mt-8 grid gap-5 sm:grid-cols-2">
              <label className="block">
                <span className="mb-2 block text-[10px] font-semibold tracking-[0.16em] uppercase text-[#D4B47A]">
                  Vehicle Category
                </span>
                <select
                  value={selectedVehicle}
                  onChange={(e) => setSelectedVehicle(e.target.value)}
                  className="w-full border border-[#D4B47A]/25 bg-[#161412] px-4 py-3 text-sm text-[#F5F1EA] outline-none transition-colors focus:border-[#D4B47A]"
                >
                  {FLEET_VEHICLES.map((v) => (
                    <option key={v.id} value={v.name} className="bg-[#161412] text-[#F5F1EA]">
                      {v.name} ({v.seating})
                    </option>
                  ))}
                </select>
              </label>

              <label className="block">
                <span className="mb-2 block text-[10px] font-semibold tracking-[0.16em] uppercase text-[#D4B47A]">
                  Travel Category
                </span>
                <select
                  value={selectedTrip}
                  onChange={(e) => setSelectedTrip(e.target.value)}
                  className="w-full border border-[#D4B47A]/25 bg-[#161412] px-4 py-3 text-sm text-[#F5F1EA] outline-none transition-colors focus:border-[#D4B47A]"
                >
                  {TRAVEL_EXPERIENCES.map((exp) => (
                    <option key={exp.id} value={exp.title} className="bg-[#161412] text-[#F5F1EA]">
                      {exp.title}
                    </option>
                  ))}
                </select>
              </label>

              <label className="block">
                <span className="mb-2 block text-[10px] font-semibold tracking-[0.16em] uppercase text-[#D4B47A]">
                  Pickup Location
                </span>
                <input
                  type="text"
                  value={pickupLocation}
                  onChange={(e) => setPickupLocation(e.target.value)}
                  placeholder="e.g., Vennathur, Rasipuram"
                  className="w-full border border-[#D4B47A]/25 bg-[#161412] px-4 py-3 text-sm text-[#F5F1EA] placeholder-[#6E675E] outline-none transition-colors focus:border-[#D4B47A]"
                />
              </label>

              <label className="block">
                <span className="mb-2 block text-[10px] font-semibold tracking-[0.16em] uppercase text-[#D4B47A]">
                  Destination
                </span>
                <input
                  type="text"
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                  placeholder="e.g., Palani, Madurai, Rameswaram"
                  className="w-full border border-[#D4B47A]/25 bg-[#161412] px-4 py-3 text-sm text-[#F5F1EA] placeholder-[#6E675E] outline-none transition-colors focus:border-[#D4B47A]"
                />
              </label>

              <label className="block">
                <span className="mb-2 block text-[10px] font-semibold tracking-[0.16em] uppercase text-[#D4B47A]">
                  Travel Date
                </span>
                <input
                  type="date"
                  value={travelDate}
                  onChange={(e) => setTravelDate(e.target.value)}
                  className="w-full border border-[#D4B47A]/25 bg-[#161412] px-4 py-3 text-sm text-[#F5F1EA] outline-none transition-colors focus:border-[#D4B47A] [color-scheme:dark]"
                />
              </label>

              <label className="block">
                <span className="mb-2 block text-[10px] font-semibold tracking-[0.16em] uppercase text-[#D4B47A]">
                  Passenger Count
                </span>
                <input
                  type="number"
                  min="1"
                  max="100"
                  value={passengers}
                  onChange={(e) => setPassengers(e.target.value)}
                  placeholder="e.g., 16"
                  className="w-full border border-[#D4B47A]/25 bg-[#161412] px-4 py-3 text-sm text-[#F5F1EA] placeholder-[#6E675E] outline-none transition-colors focus:border-[#D4B47A]"
                />
              </label>

              <label className="block sm:col-span-2">
                <span className="mb-2 block text-[10px] font-semibold tracking-[0.16em] uppercase text-[#D4B47A]">
                  Special Notes (Optional)
                </span>
                <textarea
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="e.g., Early 4 AM temple departure, return next evening, elder-friendly stops"
                  className="w-full resize-none border border-[#D4B47A]/25 bg-[#161412] px-4 py-3 text-sm text-[#F5F1EA] placeholder-[#6E675E] outline-none transition-colors focus:border-[#D4B47A]"
                />
              </label>
            </div>

            {/* Live Formatted Message Preview */}
            <div className="mt-6 border border-[#D4B47A]/20 bg-[#141210] p-4">
              <div className="mb-2 flex items-center justify-between gap-3">
                <span className="text-[10px] font-semibold tracking-[0.16em] uppercase text-[#D4B47A]">
                  WhatsApp Message Preview
                </span>
                <span className="font-mono-nums text-[10px] text-[#8F877B]">
                  To {BUSINESS.phoneDisplay}
                </span>
              </div>
              <pre className="whitespace-pre-wrap font-sans text-xs leading-relaxed text-[#D8D0C2]">
                {message}
              </pre>
            </div>

            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              <a
                href={buildWhatsAppUrl(message)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 bg-[#D4B47A] px-6 py-4 text-[11px] font-semibold tracking-[0.14em] uppercase text-[#0A0908] transition-colors hover:bg-[#F5F1EA] whitespace-nowrap"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
                Send on WhatsApp
              </a>

              <a
                href={`tel:+${BUSINESS.whatsappNumber}`}
                className="flex items-center justify-center gap-2 border border-[#D4B47A]/35 px-6 py-4 text-[11px] font-semibold tracking-[0.14em] uppercase text-[#F5F1EA] transition-colors hover:border-[#D4B47A] hover:text-[#D4B47A] whitespace-nowrap"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                Call Directly
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-[#D4B47A]/20 bg-[#0A0908] pb-12 pt-16 text-[#F5F1EA]">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-12 border-b border-[#D4B47A]/15 pb-12 sm:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-5">
            <a href="#hero" className="inline-flex items-center gap-3.5">
              <span className="flex h-12 w-12 items-center justify-center rounded-full border border-[#D4B47A]/40 bg-[#0A0908] p-0.5">
                <img
                  src={BUSINESS.logo}
                  alt="Sri Deivam Travels emblem"
                  loading="lazy"
                  className="h-full w-full rounded-full object-cover mix-blend-screen"
                />
              </span>
              <div>
                <p className="font-display text-2xl font-medium text-[#F5F1EA]">
                  {BUSINESS.name}
                </p>
                <p className="font-tamil text-[11px] text-[#B9B0A2]">
                  {BUSINESS.nameTamil}
                </p>
              </div>
            </a>
            <p className="mt-4 max-w-sm font-display text-lg italic text-[#D4B47A]">
              “{BUSINESS.tagline}”
            </p>
            <p className="mt-2 max-w-sm text-xs leading-relaxed text-[#9F9689]">
              Managed by {BUSINESS.owner} in {BUSINESS.location}. Trusted coaches, MPVs, SUVs, and sedans across Tamil Nadu.
            </p>
          </div>

          {/* Navigation Links */}
          <div className="lg:col-span-2">
            <p className="mb-4 text-[10px] font-semibold tracking-[0.2em] uppercase text-[#D4B47A]">
              Explore
            </p>
            <ul className="space-y-2.5 text-xs text-[#C7BFAF]">
              <li><a href="#routes" className="transition-colors hover:text-[#D4B47A]">Tamil Nadu Routes</a></li>
              <li><a href="#fleet" className="transition-colors hover:text-[#D4B47A]">Vehicle Fleet</a></li>
              <li><a href="#showcase" className="transition-colors hover:text-[#D4B47A]">Flagship Bus</a></li>
              <li><a href="#experiences" className="transition-colors hover:text-[#D4B47A]">Experiences</a></li>
              <li><a href="#contact" className="transition-colors hover:text-[#D4B47A]">Enquiry</a></li>
            </ul>
          </div>

          {/* Fleet Links */}
          <div className="lg:col-span-2">
            <p className="mb-4 text-[10px] font-semibold tracking-[0.2em] uppercase text-[#D4B47A]">
              Fleet Classes
            </p>
            <ul className="space-y-2.5 text-xs text-[#C7BFAF]">
              {FLEET_VEHICLES.map((v) => (
                <li key={v.id}>
                  <a href="#fleet" className="transition-colors hover:text-[#D4B47A]">
                    {v.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct Contact */}
          <div className="lg:col-span-3">
            <p className="mb-4 text-[10px] font-semibold tracking-[0.2em] uppercase text-[#D4B47A]">
              Connect
            </p>
            <div className="space-y-3 text-xs text-[#C7BFAF]">
              <a
                href={`tel:+${BUSINESS.whatsappNumber}`}
                className="flex items-center gap-2 font-mono-nums text-sm font-medium text-[#F5F1EA] transition-colors hover:text-[#D4B47A]"
              >
                <Phone className="h-3.5 w-3.5 text-[#D4B47A]" aria-hidden="true" />
                {BUSINESS.phoneDisplay}
              </a>
              <p className="flex items-start gap-2 leading-relaxed">
                <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#D4B47A]" aria-hidden="true" />
                {BUSINESS.location}
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href={buildWhatsAppUrl(
                    'Hello Sri Deivam Travels, I would like to enquire about a journey.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 border border-[#D4B47A]/40 px-3.5 py-2 text-[10px] font-semibold tracking-[0.14em] uppercase text-[#D4B47A] transition-colors hover:bg-[#D4B47A] hover:text-[#0A0908]"
                >
                  <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                  WhatsApp
                </a>
                <a
                  href={BUSINESS.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 border border-[#D4B47A]/25 px-3.5 py-2 text-[10px] font-semibold tracking-[0.14em] uppercase text-[#C7BFAF] transition-colors hover:border-[#D4B47A] hover:text-[#F5F1EA]"
                >
                  Google Maps
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-4 pt-8 text-[11px] text-[#8F877B] sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {BUSINESS.name}. All rights reserved.
          </p>
          <p className="font-mono-nums">{BUSINESS.coordinates} · {BUSINESS.shortLocation}</p>
        </div>
      </div>
    </footer>
  );
}
