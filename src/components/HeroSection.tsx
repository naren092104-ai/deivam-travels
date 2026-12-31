import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown, ArrowUpRight, MessageCircle } from 'lucide-react';
import { BUSINESS, buildWhatsAppUrl } from '../data/travelData';
import { AmbientGoldCanvas } from './AmbientGoldCanvas';

gsap.registerPlugin(ScrollTrigger);

interface HeroSectionProps {
  onOpenEnquiry: () => void;
}

export function HeroSection({ onOpenEnquiry }: HeroSectionProps) {
  const heroRef = useRef<HTMLElement>(null);
  const imgWrapRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const copyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const heroEl = heroRef.current;
    const imgEl = imgRef.current;
    const copyEl = copyRef.current;
    if (!heroEl || !imgEl || !copyEl) return;

    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      // Subtle cinematic arrival scale settle
      gsap.fromTo(
        imgEl,
        { scale: 1.09 },
        { scale: 1.01, duration: 1.8, ease: 'power3.out' }
      );

      // Scroll-triggered parallax depth
      gsap.to(imgWrapRef.current, {
        yPercent: 14,
        scale: 1.06,
        ease: 'none',
        scrollTrigger: {
          trigger: heroEl,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });

      gsap.to(copyEl, {
        yPercent: -18,
        opacity: 0.15,
        ease: 'none',
        scrollTrigger: {
          trigger: heroEl,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
    });

    return () => mm.revert();
  }, []);

  const heroWhatsAppUrl = buildWhatsAppUrl(
    'Hello Sri Deivam Travels, I visited your website and would like to enquire about booking a luxury vehicle or tourist bus in Tamil Nadu.'
  );

  return (
    <section
      ref={heroRef}
      id="hero"
      className="relative flex min-h-[100svh] w-full items-end overflow-hidden bg-[#0A0908]"
    >
      {/* Full-bleed luxury coach & Tamil Nadu temple gopuram photograph */}
      <div
        ref={imgWrapRef}
        className="absolute inset-0 h-full w-full will-change-transform"
      >
        <img
          ref={imgRef}
          src={BUSINESS.heroImage}
          alt="Luxury champagne-gold and obsidian tourist coach travelling along a misty Tamil Nadu mountain highway with a temple gopuram glowing in sunrise light"
          className="h-full w-full object-cover object-[58%_46%] will-change-transform"
          fetchPriority="high"
        />
      </div>

      {/* Cinematic obsidian atmospheric vignettes (keeps coach crisp & sunlit) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0A0908] via-[#0A0908]/42 to-[#0A0908]/28"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0A0908]/85 via-[#0A0908]/32 to-transparent"
      />
      <div
        aria-hidden="true"
        className="grain-overlay pointer-events-none absolute inset-0 opacity-60"
      />

      {/* Subtle Three.js 3D champagne atmosphere & meridian arc */}
      <AmbientGoldCanvas className="absolute inset-0 z-[2] h-full w-full" density={85} />

      {/* Main Editorial Hero Composition */}
      <div
        ref={copyRef}
        className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-col justify-between gap-10 px-5 pb-12 pt-36 will-change-transform sm:px-8 sm:pb-16 lg:flex-row lg:items-end lg:px-12 lg:pb-20"
      >
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="mb-5 flex flex-wrap items-center gap-3"
          >
            <span className="h-[1px] w-10 bg-[#D4B47A]" aria-hidden="true" />
            <span className="text-[11px] font-medium tracking-[0.26em] uppercase text-[#D4B47A]">
              Vennathur · Rasipuram · Tamil Nadu
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="font-display text-[clamp(3.2rem,8.4vw,7rem)] font-medium leading-[0.9] tracking-[0.01em] text-[#F5F1EA]"
          >
            Sri Deivam
            <span className="block italic text-[#E8D2A6]">Travels</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="mt-5 font-display text-2xl font-normal italic tracking-[0.01em] text-[#F5F1EA]/95 sm:text-3xl"
          >
            “{BUSINESS.tagline}”
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="font-tamil mt-2 text-xs tracking-wide text-[#C9B99C] sm:text-sm"
          >
            {BUSINESS.nameTamil} · {BUSINESS.taglineTamil}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.38, ease: [0.16, 1, 0.3, 1] }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <a
              href={heroWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center justify-center gap-2.5 bg-[#D4B47A] px-7 py-4 text-[11px] font-semibold tracking-[0.16em] uppercase text-[#0A0908] transition-all duration-300 hover:bg-[#F5F1EA] whitespace-nowrap"
            >
              <MessageCircle className="h-4 w-4 transition-transform group-hover:scale-110" aria-hidden="true" />
              WhatsApp Enquiry
            </a>

            <a
              href="#fleet"
              className="group inline-flex items-center justify-center gap-2.5 border border-[#F5F1EA]/35 bg-[#0A0908]/45 px-7 py-4 text-[11px] font-semibold tracking-[0.16em] uppercase text-[#F5F1EA] backdrop-blur-sm transition-all duration-300 hover:border-[#D4B47A] hover:text-[#D4B47A] whitespace-nowrap"
            >
              Explore Our Fleet
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={onOpenEnquiry}
              className="hidden border-b border-[#D4B47A]/50 pb-1 text-[11px] font-medium tracking-[0.14em] uppercase text-[#D4B47A] transition-colors hover:border-[#F5F1EA] hover:text-[#F5F1EA] sm:inline-block cursor-pointer"
            >
              Plan a Trip →
            </button>
          </motion.div>
        </div>

        {/* Right Side Minimalist Editorial Metadata & Scroll Cue */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.9, delay: 0.55 }}
          className="flex items-end justify-between gap-8 border-t border-[#D4B47A]/20 pt-5 lg:flex-col lg:items-end lg:border-t-0 lg:pt-0"
        >
          <div className="lg:text-right">
            <p className="font-mono-nums text-[10px] tracking-[0.2em] uppercase text-[#D4B47A]/90">
              {BUSINESS.coordinates}
            </p>
            <p className="mt-1 text-xs text-[#C7BFAF]">
              Managed by {BUSINESS.owner}
            </p>
          </div>

          <a
            href="#routes"
            className="group inline-flex items-center gap-2.5 text-[10px] font-semibold tracking-[0.24em] uppercase text-[#E4DDD0] transition-colors hover:text-[#D4B47A]"
          >
            Scroll
            <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[#D4B47A]/40 transition-transform duration-300 group-hover:translate-y-1 group-hover:border-[#D4B47A]">
              <ArrowDown className="h-3.5 w-3.5 text-[#D4B47A]" aria-hidden="true" />
            </span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
