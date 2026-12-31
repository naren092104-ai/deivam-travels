import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { MessageCircle, Phone, Send, X } from 'lucide-react';
import { BUSINESS, buildWhatsAppUrl } from '../data/travelData';

interface FloatingWhatsAppProps {
  onOpenEnquiry: () => void;
}

export function FloatingWhatsApp({ onOpenEnquiry }: FloatingWhatsAppProps) {
  const [visible, setVisible] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 360);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const quickChatUrl = buildWhatsAppUrl(
    'Hello Sri Deivam Travels, I would like to enquire about vehicle availability and pricing.'
  );

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.92 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.92 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3 sm:bottom-7 sm:right-7"
        >
          <AnimatePresence>
            {menuOpen && (
              <motion.div
                initial={{ opacity: 0, y: 10, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 8, scale: 0.96 }}
                transition={{ duration: 0.2 }}
                className="w-64 border border-[#D4B47A]/35 bg-[#0A0908]/95 p-4 text-[#F5F1EA] shadow-[0_18px_50px_rgba(0,0,0,0.65)] backdrop-blur-md"
              >
                <p className="text-[10px] font-semibold tracking-[0.2em] uppercase text-[#D4B47A]">
                  Sri Deivam Concierge
                </p>
                <p className="mt-1 text-xs text-[#C7BFAF]">
                  Direct response from {BUSINESS.owner}
                </p>
                <div className="mt-4 flex flex-col gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setMenuOpen(false);
                      onOpenEnquiry();
                    }}
                    className="flex w-full items-center justify-center gap-2 bg-[#D4B47A] px-4 py-2.5 text-[11px] font-semibold tracking-[0.12em] uppercase text-[#0A0908] transition-colors hover:bg-[#F5F1EA] cursor-pointer"
                  >
                    <Send className="h-3.5 w-3.5" aria-hidden="true" />
                    Trip Enquiry Form
                  </button>
                  <a
                    href={quickChatUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex w-full items-center justify-center gap-2 border border-[#D4B47A]/35 px-4 py-2.5 text-[11px] font-medium tracking-[0.1em] uppercase text-[#F5F1EA] transition-colors hover:border-[#D4B47A] hover:text-[#D4B47A]"
                  >
                    <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                    Direct WhatsApp Chat
                  </a>
                  <a
                    href={`tel:+${BUSINESS.whatsappNumber}`}
                    className="flex w-full items-center justify-center gap-2 px-4 py-2 font-mono-nums text-[11px] text-[#B9B0A2] transition-colors hover:text-[#D4B47A]"
                  >
                    <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                    {BUSINESS.phoneDisplay}
                  </a>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label={menuOpen ? 'Close WhatsApp quick menu' : 'Open WhatsApp enquiry menu'}
            aria-expanded={menuOpen}
            className="group inline-flex h-13 items-center gap-2.5 rounded-full border border-[#D4B47A]/70 bg-[#0A0908]/92 px-5 text-[11px] font-semibold tracking-[0.14em] uppercase text-[#D4B47A] shadow-[0_12px_36px_rgba(0,0,0,0.55)] backdrop-blur-md transition-all duration-300 hover:bg-[#D4B47A] hover:text-[#0A0908] cursor-pointer"
          >
            {menuOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
            )}
            <span className="hidden sm:inline">
              {menuOpen ? 'Close' : 'WhatsApp'}
            </span>
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
