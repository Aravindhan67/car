import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { PROCESS_STEPS } from '../data/servicesData';
import { ScrollParallaxImage, ScrollReveal } from './animations/TwentyFirstDev';

export default function ProcessSection() {
  const timelineRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 75%', 'end 65%'],
  });

  const lineHeight = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);

  return (
    <section id="process" className="border-y border-[#26211D]/8 bg-[#F3EDE2]/60 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14 items-start">
          {/* Sticky Left Story + Photo */}
          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <ScrollReveal>
              <span className="font-mono text-xs uppercase tracking-widest text-[#D46A3A]">
                Our Process
              </span>
              <h2 className="mt-2 font-serif-display text-3xl font-semibold tracking-tight text-[#26211D] sm:text-4xl">
                Clarity at every step, zero workshop jargon.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#655D56]">
                We built Neev Garage so you never have to guess what is happening behind closed
                garage doors. Watch the inspection, approve the Rupee quote, and drive away happy.
              </p>
            </ScrollReveal>

            <div className="mt-8 rounded-3xl border border-[#26211D]/10 bg-white p-2.5 shadow-sm">
              <ScrollParallaxImage
                src="https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&w=1200&q=80"
                alt="Technician checking engine components with care"
                className="aspect-[16/10] rounded-2xl bg-[#F3EDE2]"
              />
            </div>
          </div>

          {/* Right Vertical Scroll-Linked Steps */}
          <div ref={timelineRef} className="relative lg:col-span-7 pl-6 sm:pl-10">
            <div className="absolute left-2 sm:left-3.5 top-2 bottom-2 w-[2px] bg-[#26211D]/10 rounded-full" />
            <motion.div
              style={{ height: lineHeight }}
              className="absolute left-2 sm:left-3.5 top-2 w-[2px] bg-[#A62C2B] rounded-full origin-top"
            />

            <div className="space-y-6">
              {PROCESS_STEPS.map((item, index) => (
                <motion.div
                  key={item.step}
                  initial={{ opacity: 0, x: 18 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.35 }}
                  transition={{
                    duration: 0.55,
                    delay: index * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="relative rounded-3xl border border-[#26211D]/10 bg-white p-6 sm:p-8 shadow-xs"
                >
                  <span className="absolute -left-[25px] sm:-left-[35px] top-8 flex h-4 w-4 items-center justify-center rounded-full border-2 border-[#A62C2B] bg-[#FBF8F3]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#D46A3A]" />
                  </span>

                  <span className="font-mono text-xs font-semibold text-[#A62C2B] bg-[#A62C2B]/10 px-2.5 py-1 rounded-md">
                    STEP {item.step}
                  </span>
                  <h3 className="mt-3 font-display text-xl sm:text-2xl font-bold text-[#26211D]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm sm:text-base leading-relaxed text-[#655D56]">
                    {item.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
