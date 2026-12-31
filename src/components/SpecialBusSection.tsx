import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, type PanInfo } from 'framer-motion';
import {
  Camera,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  MessageCircle,
  Pause,
  Play,
  RotateCcw,
  Upload,
  X,
} from 'lucide-react';
import {
  BUS_GALLERY_ITEMS,
  SHOWCASE_HIGHLIGHTS,
  buildWhatsAppUrl,
} from '../data/travelData';

const AUTO_SLIDE_MS = 4800;

export function SpecialBusSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [paused, setPaused] = useState(false);
  const [customPhotos, setCustomPhotos] = useState<Record<string, string>>({});
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);
  const uploadTargetRef = useRef<string | null>(null);

  const activeItem = BUS_GALLERY_ITEMS[activeIndex];
  const activeImage = customPhotos[activeItem.id] ?? activeItem.image;

  // Clean up object URLs on unmount
  useEffect(() => {
    return () => {
      Object.values(customPhotos).forEach((url) => URL.revokeObjectURL(url));
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Auto-sliding carousel timer (pauses on hover, lightbox, or reduced motion)
  useEffect(() => {
    if (paused || lightboxOpen) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const timer = window.setInterval(() => {
      setDirection(1);
      setActiveIndex((i) => (i + 1) % BUS_GALLERY_ITEMS.length);
    }, AUTO_SLIDE_MS);

    return () => window.clearInterval(timer);
  }, [paused, lightboxOpen, activeIndex]);

  // Keyboard navigation when lightbox is open
  useEffect(() => {
    if (!lightboxOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxOpen(false);
      if (e.key === 'ArrowRight') goTo((activeIndex + 1) % BUS_GALLERY_ITEMS.length, 1);
      if (e.key === 'ArrowLeft')
        goTo(
          (activeIndex - 1 + BUS_GALLERY_ITEMS.length) % BUS_GALLERY_ITEMS.length,
          -1
        );
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lightboxOpen, activeIndex]);

  const goTo = (index: number, dir?: number) => {
    setDirection(dir ?? (index >= activeIndex ? 1 : -1));
    setActiveIndex(index);
  };

  const goPrev = () => {
    goTo(
      (activeIndex - 1 + BUS_GALLERY_ITEMS.length) % BUS_GALLERY_ITEMS.length,
      -1
    );
  };

  const goNext = () => {
    goTo((activeIndex + 1) % BUS_GALLERY_ITEMS.length, 1);
  };

  const handleDragEnd = (
    _event: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo
  ) => {
    if (info.offset.x < -55 || info.velocity.x < -300) {
      goNext();
    } else if (info.offset.x > 55 || info.velocity.x > 300) {
      goPrev();
    }
  };

  const triggerUpload = (slotId: string) => {
    uploadTargetRef.current = slotId;
    fileRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    const slotId = uploadTargetRef.current;
    if (!file || !slotId) return;

    setCustomPhotos((prev) => {
      if (prev[slotId]) URL.revokeObjectURL(prev[slotId]);
      return { ...prev, [slotId]: URL.createObjectURL(file) };
    });
    e.target.value = '';
  };

  const resetSlot = (slotId: string) => {
    setCustomPhotos((prev) => {
      const next = { ...prev };
      if (next[slotId]) {
        URL.revokeObjectURL(next[slotId]);
        delete next[slotId];
      }
      return next;
    });
  };

  const slideVariants = {
    enter: (dir: number) => ({
      x: dir > 0 ? '100%' : '-100%',
      opacity: 0.35,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (dir: number) => ({
      x: dir > 0 ? '-100%' : '100%',
      opacity: 0.35,
    }),
  };

  return (
    <section
      id="showcase"
      className="relative bg-[#141210] py-24 text-[#F5F1EA] sm:py-32"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="champagne-rule absolute inset-x-0 top-0" aria-hidden="true" />

      <input
        ref={fileRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={handleFileChange}
      />

      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Heading */}
        <div className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="mb-3 flex items-center gap-3">
              <span className="h-[1px] w-8 bg-[#D4B47A]" aria-hidden="true" />
              <p className="font-tamil text-xs font-medium tracking-wide text-[#D4B47A]">
                சிறப்பு சுற்றுலாப் பேருந்து · Flagship Gallery
              </p>
            </div>
            <h2 className="font-display text-4xl font-medium leading-[1.03] text-[#F5F1EA] sm:text-5xl lg:text-6xl">
              Every angle of our touring coach.
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              className="inline-flex items-center gap-2 border border-[#D4B47A]/30 bg-[#1A1816] px-3.5 py-2.5 text-[11px] font-medium tracking-[0.1em] uppercase text-[#C7BFAF] transition-colors hover:border-[#D4B47A] hover:text-[#D4B47A] cursor-pointer"
              aria-label={paused ? 'Resume auto slide' : 'Pause auto slide'}
            >
              {paused ? (
                <>
                  <Play className="h-3.5 w-3.5 text-[#D4B47A]" aria-hidden="true" />
                  Play
                </>
              ) : (
                <>
                  <Pause className="h-3.5 w-3.5 text-[#D4B47A]" aria-hidden="true" />
                  Auto Slide
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => triggerUpload(activeItem.id)}
              className="inline-flex items-center gap-2 border border-[#D4B47A]/40 bg-[#1A1816] px-4 py-2.5 text-[11px] font-semibold tracking-[0.12em] uppercase text-[#F5F1EA] transition-colors hover:border-[#D4B47A] hover:text-[#D4B47A] cursor-pointer whitespace-nowrap"
            >
              <Upload className="h-3.5 w-3.5 text-[#D4B47A]" aria-hidden="true" />
              {customPhotos[activeItem.id]
                ? `Replace ${activeItem.label}`
                : `Upload Photo`}
            </button>

            {customPhotos[activeItem.id] && (
              <button
                type="button"
                onClick={() => resetSlot(activeItem.id)}
                className="inline-flex items-center gap-1.5 border border-[#D4B47A]/25 px-3 py-2.5 text-[11px] text-[#B9B0A2] transition-colors hover:border-[#D4B47A] hover:text-[#F5F1EA] cursor-pointer"
                aria-label={`Reset ${activeItem.label} photo`}
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                Reset
              </button>
            )}
          </div>
        </div>

        {/* Angle Quick Tabs */}
        <div
          role="tablist"
          aria-label="Luxury Bus Gallery Angles"
          className="no-scrollbar mb-6 flex items-center gap-2 overflow-x-auto border-b border-[#D4B47A]/20 pb-4 sm:gap-3"
        >
          {BUS_GALLERY_ITEMS.map((item, idx) => {
            const active = idx === activeIndex;
            const hasUploaded = Boolean(customPhotos[item.id]);
            return (
              <button
                key={item.id}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => goTo(idx)}
                className={`inline-flex shrink-0 items-center gap-2.5 border px-4 py-2.5 text-[11px] font-semibold tracking-[0.12em] uppercase transition-all cursor-pointer whitespace-nowrap ${
                  active
                    ? 'border-[#D4B47A] bg-[#D4B47A] text-[#0A0908]'
                    : 'border-[#D4B47A]/20 bg-[#1A1816]/60 text-[#C7BFAF] hover:border-[#D4B47A]/55 hover:text-[#F5F1EA]'
                }`}
              >
                <span className="font-mono-nums opacity-75">{item.index}</span>
                <span>{item.label}</span>
                {hasUploaded && (
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      active ? 'bg-[#0A0908]' : 'bg-[#D4B47A]'
                    }`}
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Main Swipeable Horizontal Slider Stage */}
        <div className="grid gap-8 lg:grid-cols-12 lg:items-stretch">
          <div className="relative overflow-hidden border border-[#D4B47A]/25 bg-[#0A0908] lg:col-span-8">
            <div className="relative aspect-[16/9] w-full overflow-hidden">
              <AnimatePresence initial={false} custom={direction} mode="popLayout">
                <motion.div
                  key={`${activeItem.id}-${customPhotos[activeItem.id] ? 'custom' : 'default'}`}
                  custom={direction}
                  variants={slideVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{
                    x: { type: 'spring', stiffness: 260, damping: 32 },
                    opacity: { duration: 0.35 },
                  }}
                  drag="x"
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.2}
                  onDragEnd={handleDragEnd}
                  className="absolute inset-0 h-full w-full cursor-grab active:cursor-grabbing"
                >
                  {activeImage ? (
                    <>
                      <img
                        src={activeImage}
                        alt={activeItem.imageAlt}
                        draggable={false}
                        className="h-full w-full select-none object-cover object-center"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0A0908]/70 via-transparent to-transparent"
                      />
                      <button
                        type="button"
                        onClick={() => setLightboxOpen(true)}
                        className="absolute right-4 top-4 z-10 inline-flex h-10 w-10 items-center justify-center border border-[#D4B47A]/45 bg-[#0A0908]/75 text-[#F5F1EA] backdrop-blur-sm transition-colors hover:bg-[#D4B47A] hover:text-[#0A0908] cursor-pointer"
                        aria-label="Expand image fullscreen"
                      >
                        <Maximize2 className="h-4 w-4" aria-hidden="true" />
                      </button>
                      {customPhotos[activeItem.id] && (
                        <span className="absolute left-4 top-4 border border-[#D4B47A]/60 bg-[#0A0908]/85 px-3 py-1 text-[10px] font-semibold tracking-[0.14em] uppercase text-[#D4B47A]">
                          Actual Uploaded Preview
                        </span>
                      )}
                    </>
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center bg-[radial-gradient(circle_at_center,rgba(212,180,122,0.09),transparent_70%)] p-6 text-center sm:p-10">
                      <div className="flex h-14 w-14 items-center justify-center rounded-full border border-[#D4B47A]/40 bg-[#1A1816]">
                        <Camera className="h-6 w-6 text-[#D4B47A]" aria-hidden="true" />
                      </div>
                      <p className="mt-4 font-mono-nums text-[10px] tracking-[0.22em] uppercase text-[#D4B47A]">
                        {activeItem.index} · {activeItem.label}
                      </p>
                      <h3 className="mt-1.5 font-display text-2xl font-medium text-[#F5F1EA] sm:text-4xl">
                        Genuine Photos Upon Request
                      </h3>
                      <p className="mt-2.5 max-w-md text-xs leading-relaxed text-[#B9B0A2] sm:text-sm">
                        {activeItem.honestyNote}
                      </p>

                      <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                        <button
                          type="button"
                          onClick={() => triggerUpload(activeItem.id)}
                          className="inline-flex items-center gap-2 bg-[#D4B47A] px-5 py-2.5 text-[11px] font-semibold tracking-[0.14em] uppercase text-[#0A0908] transition-colors hover:bg-[#F5F1EA] cursor-pointer whitespace-nowrap"
                        >
                          <Upload className="h-3.5 w-3.5" aria-hidden="true" />
                          Preview Actual Photo
                        </button>
                        <a
                          href={buildWhatsAppUrl(
                            `Hello Sri Deivam Travels, please share recent actual photographs of the ${activeItem.label.toLowerCase()} of your luxury tourist bus.`
                          )}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 border border-[#D4B47A]/45 px-5 py-2.5 text-[11px] font-semibold tracking-[0.14em] uppercase text-[#F5F1EA] transition-colors hover:border-[#D4B47A] hover:text-[#D4B47A] whitespace-nowrap"
                        >
                          <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                          Request via WhatsApp
                        </a>
                      </div>
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Bottom Controls Bar: Dots + Slide Counter + Arrows */}
            <div className="flex items-center justify-between border-t border-[#D4B47A]/20 bg-[#0A0908]/95 px-4 py-3 sm:px-5">
              <div className="flex items-center gap-2.5">
                {BUS_GALLERY_ITEMS.map((item, idx) => {
                  const active = idx === activeIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => goTo(idx)}
                      aria-label={`Slide ${idx + 1}: ${item.label}`}
                      className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                        active
                          ? 'w-8 bg-[#D4B47A]'
                          : 'w-2 bg-[#D4B47A]/30 hover:bg-[#D4B47A]/60'
                      }`}
                    />
                  );
                })}
                <span className="font-mono-nums ml-2 text-[11px] text-[#9F9689]">
                  {activeItem.index} / 0{BUS_GALLERY_ITEMS.length}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={goPrev}
                  className="inline-flex h-9 w-9 items-center justify-center border border-[#D4B47A]/35 bg-[#1A1816] text-[#F5F1EA] transition-colors hover:bg-[#D4B47A] hover:text-[#0A0908] cursor-pointer"
                  aria-label="Previous slide"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  className="inline-flex h-9 w-9 items-center justify-center border border-[#D4B47A]/35 bg-[#1A1816] text-[#F5F1EA] transition-colors hover:bg-[#D4B47A] hover:text-[#0A0908] cursor-pointer"
                  aria-label="Next slide"
                >
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Subtle Auto-Slide Progress Bar */}
            {!paused && !lightboxOpen && (
              <motion.div
                key={`progress-${activeIndex}`}
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: AUTO_SLIDE_MS / 1000, ease: 'linear' }}
                className="h-[2px] w-full origin-left bg-[#D4B47A]"
              />
            )}
          </div>

          {/* Right Panel: Selected Slide Details & Specs */}
          <div className="flex flex-col justify-between border border-[#D4B47A]/20 bg-[#1A1816]/65 p-7 sm:p-9 lg:col-span-4">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeItem.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.3 }}
              >
                <p className="font-mono-nums text-[11px] tracking-[0.2em] uppercase text-[#D4B47A]">
                  {activeItem.index} / 0{BUS_GALLERY_ITEMS.length} · {activeItem.label}
                </p>
                <h3 className="mt-3 font-display text-3xl font-medium leading-[1.1] text-[#F5F1EA] sm:text-4xl">
                  {activeItem.title}
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-[#C7BFAF]">
                  {activeItem.caption}
                </p>

                <div className="mt-7 border-t border-[#D4B47A]/20 pt-6">
                  <p className="mb-3 text-[10px] font-semibold tracking-[0.2em] uppercase text-[#9F9689]">
                    Key Highlights
                  </p>
                  <ul className="space-y-2.5">
                    {activeItem.specs.map((spec) => (
                      <li
                        key={spec}
                        className="flex items-center gap-3 text-xs text-[#E8E2D7]"
                      >
                        <span
                          className="h-1 w-1 rounded-full bg-[#D4B47A]"
                          aria-hidden="true"
                        />
                        {spec}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            </AnimatePresence>

            <a
              href={buildWhatsAppUrl(
                `Hello Sri Deivam Travels, please share booking details and real photos for your Luxury Tourist Bus (${activeItem.label}).`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex w-full items-center justify-center gap-2 bg-[#D4B47A] px-6 py-3.5 text-[11px] font-semibold tracking-[0.14em] uppercase text-[#0A0908] transition-colors hover:bg-[#F5F1EA] whitespace-nowrap"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Request Full Photo Set
            </a>
          </div>
        </div>

        {/* 4-Column Highlights Strip */}
        <div className="mt-14 grid gap-8 border-t border-[#D4B47A]/20 pt-9 sm:grid-cols-2 lg:grid-cols-4">
          {SHOWCASE_HIGHLIGHTS.map((item) => (
            <div key={item.label} className="border-l border-[#D4B47A]/35 pl-5">
              <p className="text-[10px] font-semibold tracking-[0.2em] uppercase text-[#D4B47A]">
                {item.label}
              </p>
              <p className="mt-1.5 font-display text-2xl font-medium text-[#F5F1EA]">
                {item.value}
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-[#B9B0A2]">
                {item.note}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Fullscreen Lightbox Viewer */}
      <AnimatePresence>
        {lightboxOpen && activeImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setLightboxOpen(false)}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-[#0A0908]/96 p-4 backdrop-blur-lg sm:p-10"
            role="dialog"
            aria-modal="true"
            aria-label={`${activeItem.label} fullscreen view`}
          >
            <button
              type="button"
              onClick={() => setLightboxOpen(false)}
              className="absolute right-5 top-5 inline-flex h-11 w-11 items-center justify-center border border-[#D4B47A]/40 bg-[#1A1816] text-[#F5F1EA] transition-colors hover:border-[#D4B47A] hover:text-[#D4B47A] cursor-pointer"
              aria-label="Close fullscreen gallery"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>

            <div
              className="relative max-h-[85vh] w-full max-w-6xl"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={activeImage}
                alt={activeItem.imageAlt}
                className="max-h-[78vh] w-full object-contain"
              />
              <div className="mt-4 flex items-center justify-between gap-4 text-xs text-[#C7BFAF]">
                <span>
                  <strong className="text-[#D4B47A]">{activeItem.index}</strong> ·{' '}
                  {activeItem.label} — {activeItem.title}
                </span>
                <span className="font-mono-nums text-[#8F877B]">
                  Use ← / → or Esc
                </span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
