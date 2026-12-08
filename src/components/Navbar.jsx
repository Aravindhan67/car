import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Wrench, ArrowUpRight, Sparkles } from 'lucide-react';
import { MagnetButton } from './animations/ReactBits';

const NAV_LINKS = [
  { label: 'Services', href: '#services' },
  { label: 'Our Process', href: '#process' },
  { label: 'Plans (₹)', href: '#packages' },
  { label: 'Mechanics', href: '#team' },
  { label: 'FAQ', href: '#faq' },
];

export default function Navbar({ onOpenBooking }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      {/* Top Warm Announcement Strip */}
      <div className="bg-[#1E1B1A] text-[#FBF8F3] px-4 py-2 text-center text-xs sm:text-[13px] font-medium">
        <span className="inline-flex items-center gap-1.5">
          <Sparkles className="h-3.5 w-3.5 text-[#FBBF24]" />
          <span>Same-day service bays open · Upfront ₹ estimates via WhatsApp video</span>
        </span>
      </div>

      <header
        className={`sticky top-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'border-b border-[#26211D]/10 bg-[#FBF8F3]/92 backdrop-blur-md shadow-[0_6px_24px_-12px_rgba(38,33,29,0.1)]'
            : 'border-b border-[#26211D]/6 bg-[#FBF8F3]/85 backdrop-blur-sm'
        }`}
      >
        <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* Brand */}
          <a href="#" className="flex items-center gap-3 group">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#A62C2B] text-[#FBF8F3] transition-transform duration-200 group-hover:scale-105">
              <Wrench className="h-4.5 w-4.5" />
            </span>
            <div className="flex flex-col">
              <span className="font-serif-display text-xl font-semibold tracking-tight text-[#26211D] leading-none">
                Neev Garage
              </span>
              <span className="font-mono text-[10px] uppercase tracking-widest text-[#655D56] mt-1">
                Honest Car & EV Care
              </span>
            </div>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8" aria-label="Primary">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-[#655D56] transition-colors hover:text-[#26211D] relative after:absolute after:bottom-[-4px] after:left-0 after:h-[1.5px] after:w-0 after:bg-[#D46A3A] after:transition-all after:duration-200 hover:after:w-full"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Desktop Action */}
          <div className="hidden md:flex items-center gap-3">
            <MagnetButton
              onClick={() => onOpenBooking()}
              className="inline-flex items-center gap-2 rounded-full bg-[#A62C2B] px-5.5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#8A2322] cursor-pointer"
            >
              <span>Book a Bay</span>
              <ArrowUpRight className="h-4 w-4" />
            </MagnetButton>
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="flex md:hidden h-10 w-10 items-center justify-center rounded-full border border-[#26211D]/12 bg-white text-[#26211D] cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden border-t border-[#26211D]/10 bg-[#FBF8F3] md:hidden"
            >
              <div className="flex flex-col gap-1 px-4 py-5">
                {NAV_LINKS.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="rounded-2xl px-4 py-3 text-base font-medium text-[#26211D] hover:bg-[#F3EDE2]"
                  >
                    {link.label}
                  </a>
                ))}
                <div className="mt-3 pt-3 border-t border-[#26211D]/10">
                  <button
                    type="button"
                    onClick={() => {
                      setMobileOpen(false);
                      onOpenBooking();
                    }}
                    className="w-full rounded-full bg-[#A62C2B] py-3.5 text-sm font-semibold text-white cursor-pointer"
                  >
                    Book Your Appointment
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
