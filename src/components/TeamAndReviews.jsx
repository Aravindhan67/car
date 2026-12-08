import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, Plus, Minus } from 'lucide-react';
import { MECHANICS, TESTIMONIALS, FAQS } from '../data/servicesData';
import { ScrollReveal } from './animations/TwentyFirstDev';
import { SpotlightCard } from './animations/ReactBits';

export default function TeamAndReviews() {
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <>
      {/* Team Section */}
      <section id="team" className="border-t border-[#26211D]/8 bg-[#F3EDE2]/55 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal className="max-w-2xl">
            <span className="font-mono text-xs uppercase tracking-widest text-[#D46A3A]">
              The People Behind Your Car
            </span>
            <h2 className="mt-2 font-serif-display text-3xl font-semibold tracking-tight text-[#26211D] sm:text-4xl">
              Salaried engineers, never commission salespeople.
            </h2>
            <p className="mt-3 text-base text-[#655D56]">
              Our mechanics earn the exact same whether your car needs a ₹450 wiper blade or a
              clutch replacement—so their advice is always on your side.
            </p>
          </ScrollReveal>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {MECHANICS.map((person, idx) => (
              <ScrollReveal key={person.name} delay={idx * 0.08}>
                <div className="group overflow-hidden rounded-3xl border border-[#26211D]/10 bg-white transition-shadow duration-300 hover:shadow-md">
                  <div className="aspect-[4/3] overflow-hidden bg-[#F3EDE2]">
                    <img
                      src={person.image}
                      alt={person.name}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-6">
                    <span className="font-mono text-[11px] uppercase tracking-wider text-[#A62C2B]">
                      {person.specialty}
                    </span>
                    <h3 className="mt-1 font-display text-xl font-bold text-[#26211D]">
                      {person.name}
                    </h3>
                    <p className="text-xs text-[#655D56]">{person.role}</p>
                    <p className="mt-4 border-t border-[#26211D]/8 pt-4 text-sm italic leading-relaxed text-[#26211D]/85">
                      {person.quote}
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="font-mono text-xs uppercase tracking-widest text-[#D46A3A]">
                Owner Stories
              </span>
              <h2 className="mt-2 font-serif-display text-3xl font-semibold tracking-tight text-[#26211D] sm:text-4xl">
                Loved by neighborhood drivers.
              </h2>
            </div>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#26211D]/10 bg-white px-4 py-2 text-sm font-medium text-[#26211D]">
              <div className="flex text-[#D46A3A]">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <span>4.9 average across 840+ reviews</span>
            </div>
          </ScrollReveal>

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
            {TESTIMONIALS.map((review, idx) => (
              <ScrollReveal key={review.name} delay={idx * 0.08}>
                <SpotlightCard className="h-full p-6 sm:p-7 flex flex-col justify-between">
                  <div>
                    <div className="flex gap-1 text-[#D46A3A]">
                      {[...Array(review.rating)].map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-current" />
                      ))}
                    </div>
                    <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#26211D]">
                      “{review.text}”
                    </p>
                  </div>
                  <div className="mt-6 border-t border-[#26211D]/8 pt-4">
                    <p className="font-display text-sm font-bold text-[#26211D]">{review.name}</p>
                    <p className="font-mono text-xs text-[#655D56]">{review.car}</p>
                  </div>
                </SpotlightCard>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Centered Editorial FAQ */}
      <section id="faq" className="border-t border-[#26211D]/8 bg-[#F3EDE2]/55 py-16 sm:py-24">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal className="text-center">
            <span className="font-mono text-xs uppercase tracking-widest text-[#D46A3A]">
              Common Questions
            </span>
            <h2 className="mt-2 font-serif-display text-3xl font-semibold tracking-tight text-[#26211D] sm:text-4xl">
              Clear answers before you visit
            </h2>
          </ScrollReveal>

          <div className="mt-10 space-y-3">
            {FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={item.q}
                  className="overflow-hidden rounded-3xl border border-[#26211D]/10 bg-white"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 p-5 sm:p-6 text-left cursor-pointer"
                  >
                    <span className="font-display text-base sm:text-lg font-semibold text-[#26211D]">
                      {item.q}
                    </span>
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#F3EDE2] text-[#26211D]">
                      {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                      >
                        <div className="border-t border-[#26211D]/8 px-5 pb-5 pt-3 sm:px-6 sm:pb-6 text-sm sm:text-base leading-relaxed text-[#655D56]">
                          {item.a}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
