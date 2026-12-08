import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Clock, Check, ArrowRight } from 'lucide-react';
import { SERVICE_CATEGORIES, SERVICES } from '../data/servicesData';
import { SpotlightCard } from './animations/ReactBits';
import { AnimatedTabs, ScrollReveal } from './animations/TwentyFirstDev';

export default function ServicesSection({ onSelectService }) {
  const [activeCategory, setActiveCategory] = useState('all');

  const filtered =
    activeCategory === 'all'
      ? SERVICES
      : SERVICES.filter((item) => item.category === activeCategory);

  return (
    <section id="services" className="py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="mx-auto max-w-2xl text-center">
          <span className="font-mono text-xs uppercase tracking-widest text-[#D46A3A]">
            Transparent Rupee Menu
          </span>
          <h2 className="mt-2 font-serif-display text-3xl font-semibold tracking-tight text-[#26211D] sm:text-4xl">
            Honest care, priced upfront in ₹.
          </h2>
          <p className="mt-3 text-base text-[#655D56]">
            Filter by what your car needs today. Every visit includes our 45-point digital check and
            a WhatsApp video walkthrough.
          </p>

          <div className="mt-7 flex justify-center">
            <AnimatedTabs
              tabs={SERVICE_CATEGORIES}
              activeTab={activeCategory}
              onChange={setActiveCategory}
            />
          </div>
        </ScrollReveal>

        {/* 3-Column Bento Grid */}
        <motion.div
          layout
          className="mt-11 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((service) => (
              <motion.div
                key={service.id}
                layout
                initial={{ opacity: 0, scale: 0.96, y: 14 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96, y: 10 }}
                transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
              >
                <SpotlightCard className="h-full p-6 sm:p-7 flex flex-col justify-between">
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div className="inline-flex items-center gap-1.5 rounded-full bg-[#F3EDE2] px-3 py-1 text-xs font-mono text-[#655D56]">
                        <Clock className="h-3.5 w-3.5 text-[#A62C2B]" />
                        <span>{service.duration}</span>
                      </div>
                      {service.badge && (
                        <span className="rounded-full bg-[#D46A3A]/12 px-3 py-1 text-xs font-semibold text-[#B55327]">
                          {service.badge}
                        </span>
                      )}
                    </div>

                    <h3 className="mt-5 font-display text-lg sm:text-xl font-bold text-[#26211D] leading-snug">
                      {service.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#655D56]">
                      {service.description}
                    </p>

                    <ul className="mt-5 space-y-2 border-t border-[#26211D]/8 pt-4">
                      {service.highlights.map((point) => (
                        <li key={point} className="flex items-center gap-2.5 text-sm text-[#26211D]">
                          <Check className="h-4 w-4 shrink-0 text-[#A62C2B]" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-[#26211D]/8 pt-4">
                    <div>
                      <span className="block text-[11px] font-mono uppercase tracking-wider text-[#655D56]">
                        Starting at
                      </span>
                      <span className="font-serif-display text-2xl font-semibold text-[#26211D]">
                        {service.price}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => onSelectService(`${service.title} (${service.price})`)}
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#26211D] px-4.5 py-2 text-xs sm:text-sm font-medium text-white transition-colors hover:bg-[#A62C2B] cursor-pointer"
                    >
                      <span>Book</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </SpotlightCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
