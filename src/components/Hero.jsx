import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Video, Star, ShieldCheck } from 'lucide-react';
import { SplitText, BlurText, CountUp, MagnetButton } from './animations/ReactBits';
import { ScrollParallaxImage } from './animations/TwentyFirstDev';

export default function Hero({ onOpenBooking }) {
  return (
    <section className="relative overflow-hidden pt-10 pb-16 sm:pt-14 sm:pb-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Editorial Column (7 cols) */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="inline-flex items-center gap-2 rounded-full border border-[#A62C2B]/20 bg-[#F3EDE2] px-4 py-1.5 text-xs font-medium text-[#A62C2B]"
            >
              <span className="h-2 w-2 rounded-full bg-[#D46A3A]" />
              <span>Neighborhood Car & EV Workshop · Open Mon–Sat</span>
            </motion.div>

            <h1 className="mt-6 font-serif-display text-4xl font-semibold tracking-tight text-[#26211D] sm:text-5xl lg:text-[3.75rem] lg:leading-[1.06]">
              <SplitText text="A neighborhood garage built on trust, not upsells." />
            </h1>

            <BlurText
              delay={0.2}
              className="mt-5 max-w-xl text-base leading-relaxed text-[#655D56] sm:text-lg"
            >
              We explain every repair in plain language, share a 2-minute WhatsApp video from under
              your car, and quote every Rupee upfront before turning a wrench.
            </BlurText>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.32 }}
              className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5"
            >
              <MagnetButton
                onClick={() => onOpenBooking()}
                className="inline-flex items-center justify-center gap-2.5 rounded-full bg-[#A62C2B] px-7 py-3.5 text-sm sm:text-base font-semibold text-white shadow-[0_12px_28px_-10px_rgba(166,44,43,0.45)] transition-colors hover:bg-[#8A2322] cursor-pointer"
              >
                <span>Schedule Service</span>
                <ArrowRight className="h-4 w-4" />
              </MagnetButton>

              <a
                href="#services"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[#26211D]/15 bg-white px-6 py-3.5 text-sm sm:text-base font-medium text-[#26211D] transition-colors hover:bg-[#F3EDE2]"
              >
                Explore ₹ Price Menu
              </a>
            </motion.div>

            {/* Warm CountUp Row */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.42 }}
              className="mt-10 grid grid-cols-3 gap-4 border-t border-[#26211D]/10 pt-7 sm:gap-8"
            >
              <div>
                <div className="font-serif-display text-2xl sm:text-3xl font-semibold text-[#26211D]">
                  <CountUp to={18500} suffix="+" />
                </div>
                <p className="mt-1 text-xs sm:text-sm text-[#655D56]">Cars cared for</p>
              </div>
              <div>
                <div className="font-serif-display text-2xl sm:text-3xl font-semibold text-[#26211D]">
                  <CountUp to={4.9} decimals={1} suffix="★" />
                </div>
                <p className="mt-1 text-xs sm:text-sm text-[#655D56]">Owner rating</p>
              </div>
              <div>
                <div className="font-serif-display text-2xl sm:text-3xl font-semibold text-[#26211D]">
                  <CountUp to={24} suffix=" mo" />
                </div>
                <p className="mt-1 text-xs sm:text-sm text-[#655D56]">Parts warranty</p>
              </div>
            </motion.div>
          </div>

          {/* Right Bento Collage (5 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 grid grid-cols-2 gap-3.5"
          >
            <div className="col-span-2 rounded-3xl border border-[#26211D]/10 bg-white p-2 shadow-sm">
              <ScrollParallaxImage
                src="https://images.unsplash.com/photo-1625047509168-a7026f36de04?auto=format&fit=crop&w=1200&q=85"
                alt="Technician inspecting a vehicle in the clean Neev Garage bay"
                className="aspect-[16/11] rounded-2xl bg-[#F3EDE2]"
              />
            </div>

            {/* Bottom Left Bento Tile */}
            <div className="rounded-3xl border border-[#26211D]/10 bg-[#F3EDE2] p-5 flex flex-col justify-between">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#A62C2B] text-white">
                <Video className="h-4 w-4" />
              </div>
              <div className="mt-4">
                <p className="font-display text-sm font-bold text-[#26211D]">Video Check</p>
                <p className="mt-1 text-xs leading-relaxed text-[#655D56]">
                  Sent on WhatsApp before any work starts.
                </p>
              </div>
            </div>

            {/* Bottom Right Bento Tile */}
            <div className="rounded-3xl border border-[#26211D]/10 bg-white p-5 flex flex-col justify-between">
              <div className="flex items-center gap-1 text-[#D46A3A]">
                <Star className="h-4 w-4 fill-current" />
                <span className="font-mono text-xs font-semibold text-[#26211D]">4.9 / 5</span>
              </div>
              <div className="mt-4">
                <p className="font-display text-sm font-bold text-[#26211D]">Zero Upsells</p>
                <p className="mt-1 text-xs leading-relaxed text-[#655D56]">
                  Itemized GST bills & genuine OEM parts.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
