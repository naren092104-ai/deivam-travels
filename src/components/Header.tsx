import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { Menu, MessageCircle, Phone, X } from 'lucide-react';
import { BUSINESS, buildWhatsAppUrl } from '../data/travelData';

const NAV_LINKS = [
  { href: '#routes', label: 'Routes' },
  { href: '#fleet', label: 'Fleet' },
  { href: '#showcase', label: 'Flagship Bus' },
  { href: '#experiences', label: 'Experiences' },
];

interface HeaderProps {
  onOpenEnquiry: () => void;
}

export function Header({ onOpenEnquiry }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const directWhatsAppUrl = buildWhatsAppUrl(
    'Hello Sri Deivam Travels, I visited your website and would like to enquire about vehicle availability.'
  );

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'border-b border-[#D4B47A]/20 bg-[#0A0908]/92 backdrop-blur-md shadow-[0_12px_40px_rgba(0,0,0,0.45)]'
            : 'border-b border-transparent bg-gradient-to-b from-[#0A0908]/80 via-[#0A0908]/35 to-transparent'
        }`}
      >
        <div className="mx-auto flex h-[78px] max-w-[1440px] items-center justify-between gap-6 px-5 sm:px-8 lg:px-12">
          {/* Brand Emblem + Wordmark */}
          <a
            href="#hero"
            className="group flex shrink-0 items-center gap-3 whitespace-nowrap focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-[#D4B47A]"
          >
            <span className="flex h-11 w-11 items-center justify-center overflow-hidden rounded-full border border-[#D4B47A]/35 bg-[#0A0908] p-0.5 transition-colors duration-300 group-hover:border-[#D4B47A]/80">
              <img
                src={BUSINESS.logo}
                alt="Sri Deivam Travels emblem"
                className="h-full w-full rounded-full object-cover mix-blend-screen"
              />
            </span>
            <div className="flex flex-col leading-none">
              <span className="font-display text-[21px] font-semibold tracking-[0.06em] text-[#F5F1EA] transition-colors group-hover:text-[#E8D2A6]">
                {BUSINESS.nameShort}
              </span>
              <span className="mt-0.5 text-[9.5px] font-medium tracking-[0.26em] text-[#D4B47A]">
                TRAVELS
              </span>
            </div>
          </a>

          {/* Primary Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden items-center gap-8 lg:flex"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="group relative py-1 text-[12px] font-medium tracking-[0.12em] uppercase text-[#E4DDD0] transition-colors duration-200 hover:text-[#D4B47A] whitespace-nowrap"
              >
                {link.label}
                <span className="absolute inset-x-0 -bottom-0.5 h-[1px] origin-left scale-x-0 bg-[#D4B47A] transition-transform duration-300 group-hover:scale-x-100" />
              </a>
            ))}
            <a
              href="#contact"
              className="group relative py-1 text-[12px] font-medium tracking-[0.12em] uppercase text-[#E4DDD0] transition-colors duration-200 hover:text-[#D4B47A] whitespace-nowrap"
            >
              Contact
              <span className="absolute inset-x-0 -bottom-0.5 h-[1px] origin-left scale-x-0 bg-[#D4B47A] transition-transform duration-300 group-hover:scale-x-100" />
            </a>
          </nav>

          {/* Right CTA */}
          <div className="flex shrink-0 items-center gap-3">
            <button
              type="button"
              onClick={onOpenEnquiry}
              className="hidden items-center gap-2 border border-[#D4B47A]/55 bg-[#D4B47A]/10 px-5 py-2.5 text-[11px] font-semibold tracking-[0.14em] uppercase text-[#F5F1EA] transition-all duration-300 hover:bg-[#D4B47A] hover:text-[#0A0908] sm:inline-flex whitespace-nowrap cursor-pointer"
            >
              <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
              WhatsApp Enquiry
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              className="inline-flex h-11 w-11 items-center justify-center border border-[#D4B47A]/35 bg-[#0A0908]/75 text-[#F5F1EA] transition-colors hover:border-[#D4B47A] hover:text-[#D4B47A] lg:hidden cursor-pointer"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Scroll progress hairline */}
        <motion.div
          aria-hidden="true"
          style={{ scaleX }}
          className="h-[1.5px] w-full origin-left bg-[#D4B47A]/75"
        />
      </header>

      {/* Mobile Full-Height Obsidian Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 bg-[#0A0908]/98 pt-[86px] backdrop-blur-xl lg:hidden"
          >
            <div className="flex h-full flex-col justify-between px-6 pb-10 pt-6">
              <nav
                aria-label="Mobile Navigation"
                className="flex flex-col divide-y divide-[#D4B47A]/15"
              >
                {[...NAV_LINKS, { href: '#contact', label: 'Contact' }].map(
                  (link, i) => (
                    <motion.a
                      key={link.href}
                      href={link.href}
                      initial={{ opacity: 0, x: -16 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.05, duration: 0.35 }}
                      onClick={() => setMobileOpen(false)}
                      className="flex items-baseline justify-between py-5 font-display text-3xl font-medium text-[#F5F1EA] transition-colors hover:text-[#D4B47A]"
                    >
                      <span>{link.label}</span>
                      <span className="font-mono-nums text-xs text-[#D4B47A]/70">
                        0{i + 1}
                      </span>
                    </motion.a>
                  )
                )}
              </nav>

              <div className="space-y-4 border-t border-[#D4B47A]/20 pt-6">
                <div className="flex items-center justify-between text-xs text-[#B9B0A2]">
                  <span>{BUSINESS.shortLocation}</span>
                  <a
                    href={`tel:+${BUSINESS.whatsappNumber}`}
                    className="inline-flex items-center gap-1.5 font-mono-nums text-[#D4B47A]"
                  >
                    <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                    {BUSINESS.phoneDisplay}
                  </a>
                </div>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <button
                    type="button"
                    onClick={() => {
                      setMobileOpen(false);
                      onOpenEnquiry();
                    }}
                    className="flex w-full items-center justify-center gap-2 border border-[#D4B47A] bg-[#D4B47A] px-5 py-3.5 text-xs font-semibold tracking-[0.14em] uppercase text-[#0A0908] cursor-pointer"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    Plan Your Enquiry
                  </button>
                  <a
                    href={directWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex w-full items-center justify-center gap-2 border border-[#D4B47A]/40 px-5 py-3.5 text-xs font-semibold tracking-[0.14em] uppercase text-[#F5F1EA]"
                  >
                    Direct WhatsApp Chat
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
