import React, { useRef } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';

/**
 * 21st.dev-inspired ScrollProgressBar:
 * Crisp hairline progress indicator at the very top of the viewport.
 */
export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <motion.div
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 z-50 h-[3px] origin-left bg-gradient-to-r from-[#A62C2B] to-[#D9822B]"
    />
  );
}

/**
 * 21st.dev-inspired AnimatedTabs:
 * Segmented control with Framer Motion shared layoutId pill transition.
 */
export function AnimatedTabs({ tabs, activeTab, onChange, layoutId = 'serviceTabPill' }) {
  return (
    <div
      role="tablist"
      aria-label="Service categories"
      className="inline-flex flex-wrap items-center gap-1 rounded-full border border-[#26211D]/10 bg-[#F3EDE2] p-1.5"
    >
      {tabs.map((tab) => {
        const isActive = activeTab === tab.id;
        return (
          <button
            key={tab.id}
            role="tab"
            aria-selected={isActive}
            onClick={() => onChange(tab.id)}
            className={`relative rounded-full px-4 py-2 text-xs sm:text-sm font-medium transition-colors duration-200 cursor-pointer ${
              isActive ? 'text-white' : 'text-[#655D56] hover:text-[#26211D]'
            }`}
          >
            {isActive && (
              <motion.span
                layoutId={layoutId}
                transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                className="absolute inset-0 rounded-full bg-[#A62C2B]"
              />
            )}
            <span className="relative z-10">{tab.label}</span>
          </button>
        );
      })}
    </div>
  );
}

/**
 * 21st.dev-inspired BorderBeamCard:
 * Clean featured card with a subtle animated copper-gold border sheen.
 */
export function BorderBeamCard({ children, className = '' }) {
  return (
    <div className={`relative rounded-3xl p-[1.5px] overflow-hidden bg-[#26211D]/10 ${className}`}>
      <motion.div
        aria-hidden="true"
        animate={{ rotate: 360 }}
        transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
        className="pointer-events-none absolute -inset-[100%] bg-[conic-gradient(from_90deg_at_50%_50%,transparent_0%,transparent_65%,#EF4444_82%,#F59E0B_92%,transparent_100%)] opacity-85"
      />
      <div className="relative z-10 h-full rounded-[22px] bg-[#1E1B1A] text-white">
        {children}
      </div>
    </div>
  );
}

/**
 * 21st.dev-inspired MarqueeStrip:
 * Smooth, infinite horizontal partner/certification strip that pauses on hover.
 */
export function MarqueeStrip({ items }) {
  return (
    <div className="group relative flex overflow-hidden border-y border-[#26211D]/8 bg-[#F3EDE2]/80 py-4 select-none">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 sm:w-28 bg-gradient-to-r from-[#FBF8F3] to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 sm:w-28 bg-gradient-to-l from-[#FBF8F3] to-transparent" />

      <div className="flex shrink-0 animate-marquee animate-marquee-pause items-center gap-8 sm:gap-14 pr-8 sm:pr-14">
        {[...items, ...items].map((item, idx) => (
          <div key={`${item}-${idx}`} className="flex items-center gap-3 whitespace-nowrap">
            <span className="h-1.5 w-1.5 rounded-full bg-[#D46A3A]" />
            <span className="font-mono text-xs sm:text-sm uppercase tracking-wider text-[#655D56]">
              {item}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

/**
 * ScrollParallaxImage:
 * Framer Motion scroll-linked vertical parallax & subtle scale for workshop imagery.
 */
export function ScrollParallaxImage({ src, alt, className = '', imgClassName = '' }) {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], [-22, 22]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [1.06, 1.0, 1.04]);

  return (
    <div ref={containerRef} className={`relative overflow-hidden ${className}`}>
      <motion.img
        src={src}
        alt={alt}
        style={{ y, scale }}
        loading="lazy"
        className={`h-full w-full object-cover will-change-transform ${imgClassName}`}
      />
    </div>
  );
}

/**
 * ScrollReveal:
 * Clean reusable Framer Motion scroll entrance wrapper.
 */
export function ScrollReveal({ children, className = '', delay = 0, y = 24 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
