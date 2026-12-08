import React from 'react';
import { Wrench, MapPin, Clock, ArrowUpRight } from 'lucide-react';
import { MagnetButton } from './animations/ReactBits';

export default function Footer({ onOpenBooking }) {
  return (
    <footer className="bg-[#1E1B1A] text-[#FBF8F3]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        {/* Top CTA Banner */}
        <div className="flex flex-col justify-between gap-6 rounded-3xl border border-white/10 bg-white/5 p-7 sm:p-10 lg:flex-row lg:items-center">
          <div className="max-w-xl">
            <span className="font-mono text-xs uppercase tracking-widest text-[#E68A5C]">
              Ready when you are
            </span>
            <h2 className="mt-2 font-serif-display text-2xl font-semibold sm:text-3xl">
              Due for a periodic service or hearing a rattle?
            </h2>
            <p className="mt-2 text-sm sm:text-base text-white/75">
              Book a same-day bay online with transparent ₹ pricing or schedule doorstep pickup.
            </p>
          </div>
          <MagnetButton
            onClick={() => onOpenBooking()}
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-[#A62C2B] px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#8A2322] cursor-pointer"
          >
            <span>Book a Bay</span>
            <ArrowUpRight className="h-4 w-4" />
          </MagnetButton>
        </div>

        {/* Bottom Info Grid */}
        <div className="mt-14 grid grid-cols-1 gap-10 border-t border-white/10 pt-12 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#A62C2B] text-white">
                <Wrench className="h-4 w-4" />
              </span>
              <span className="font-serif-display text-lg font-semibold">Neev Garage</span>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-white/70">
              Neighborhood car care & EV diagnostics with genuine OEM parts, upfront ₹ quotes, and
              a 24-month warranty.
            </p>
          </div>

          <div>
            <h3 className="font-mono text-xs uppercase tracking-wider text-white/50">Workshop</h3>
            <ul className="mt-3 space-y-2.5 text-sm text-white/85">
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#E68A5C]" />
                <span>100 Feet Road, Indiranagar</span>
              </li>
              <li className="flex items-start gap-2">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#E68A5C]" />
                <span>Mon – Sat: 8:00 AM – 7:30 PM</span>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-mono text-xs uppercase tracking-wider text-white/50">Services</h3>
            <ul className="mt-3 space-y-2 text-sm text-white/75">
              <li>
                <a href="#services" className="hover:text-white transition-colors">
                  Synthetic Oil & Inspection (₹3,499)
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-white transition-colors">
                  Brake & Alignment Care
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-white transition-colors">
                  EV & Hybrid Diagnostics
                </a>
              </li>
              <li>
                <a href="#packages" className="hover:text-white transition-colors">
                  Annual Maintenance Plans
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-mono text-xs uppercase tracking-wider text-white/50">Contact</h3>
            <ul className="mt-3 space-y-2 text-sm text-white/75">
              <li>hello@neevgarage.example</li>
              <li>24-Month / 20,000 km Guarantee</li>
              <li>Itemized GST Invoices</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-white/50 sm:flex-row">
          <p>© {new Date().getFullYear()} Neev Garage. All rights reserved.</p>
          <p>Photography via Unsplash · Built with React & Framer Motion</p>
        </div>
      </div>
    </footer>
  );
}
