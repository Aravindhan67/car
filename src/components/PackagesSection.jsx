import React from 'react';
import { Check, ArrowRight, Sparkles } from 'lucide-react';
import { PACKAGES } from '../data/servicesData';
import { BorderBeamCard, ScrollReveal } from './animations/TwentyFirstDev';
import { SpotlightCard } from './animations/ReactBits';

export default function PackagesSection({ onSelectPackage }) {
  return (
    <section id="packages" className="py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="mx-auto max-w-2xl text-center">
          <span className="font-mono text-xs uppercase tracking-widest text-[#D46A3A]">
            Annual & Periodic Plans
          </span>
          <h2 className="mt-2 font-serif-display text-3xl font-semibold tracking-tight text-[#26211D] sm:text-4xl">
            Thoughtful care bundles in ₹
          </h2>
          <p className="mt-3 text-base text-[#655D56]">
            All-inclusive Rupee pricing covering OEM fluids, genuine filters, labour, and our
            24-month / 20,000 km guarantee.
          </p>
        </ScrollReveal>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3 lg:items-stretch">
          {PACKAGES.map((pkg, idx) => {
            if (pkg.featured) {
              return (
                <ScrollReveal key={pkg.id} delay={idx * 0.08} className="h-full">
                  <BorderBeamCard className="h-full shadow-[0_24px_50px_-15px_rgba(30,27,26,0.38)]">
                    <div className="flex h-full flex-col justify-between p-7 sm:p-8">
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#A62C2B] px-3 py-1 text-xs font-semibold text-white">
                            <Sparkles className="h-3.5 w-3.5" />
                            <span>Most Popular</span>
                          </span>
                          <span className="font-mono text-xs text-white/75">{pkg.interval}</span>
                        </div>

                        <h3 className="mt-5 font-serif-display text-2xl font-semibold text-white">
                          {pkg.name}
                        </h3>
                        <p className="mt-1.5 text-sm text-white/80">{pkg.tagline}</p>

                        <div className="mt-6 flex items-baseline gap-2 border-b border-white/15 pb-6">
                          <span className="font-serif-display text-4xl font-semibold text-white">
                            {pkg.price}
                          </span>
                          <span className="text-xs font-mono text-white/70">incl. labour & GST</span>
                        </div>

                        <ul className="mt-6 space-y-3">
                          {pkg.features.map((feat) => (
                            <li key={feat} className="flex items-start gap-3 text-sm text-white/95">
                              <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#FCD34D]" />
                              <span>{feat}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <button
                        type="button"
                        onClick={() => onSelectPackage(`${pkg.name} (${pkg.price})`)}
                        className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#A62C2B] py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#8A2322] cursor-pointer"
                      >
                        <span>Choose {pkg.name}</span>
                        <ArrowRight className="h-4 w-4" />
                      </button>
                    </div>
                  </BorderBeamCard>
                </ScrollReveal>
              );
            }

            return (
              <ScrollReveal key={pkg.id} delay={idx * 0.08} className="h-full">
                <SpotlightCard className="h-full p-7 sm:p-8 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs uppercase tracking-wider text-[#655D56]">
                        {pkg.interval}
                      </span>
                    </div>

                    <h3 className="mt-5 font-serif-display text-2xl font-semibold text-[#26211D]">
                      {pkg.name}
                    </h3>
                    <p className="mt-1.5 text-sm text-[#655D56]">{pkg.tagline}</p>

                    <div className="mt-6 flex items-baseline gap-2 border-b border-[#26211D]/10 pb-6">
                      <span className="font-serif-display text-4xl font-semibold text-[#26211D]">
                        {pkg.price}
                      </span>
                      <span className="text-xs font-mono text-[#655D56]">incl. labour & GST</span>
                    </div>

                    <ul className="mt-6 space-y-3">
                      {pkg.features.map((feat) => (
                        <li key={feat} className="flex items-start gap-3 text-sm text-[#26211D]">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#A62C2B]" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectPackage(`${pkg.name} (${pkg.price})`)}
                    className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#26211D]/15 bg-[#FBF8F3] py-3.5 text-sm font-semibold text-[#26211D] transition-colors hover:bg-[#A62C2B] hover:text-white cursor-pointer"
                  >
                    <span>Choose {pkg.name}</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </SpotlightCard>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
