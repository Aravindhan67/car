import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle2, Calendar, Car, User } from 'lucide-react';
import { SERVICES, PACKAGES } from '../data/servicesData';

const ALL_OPTIONS = [
  ...SERVICES.map((s) => `${s.title} (${s.price})`),
  ...PACKAGES.map((p) => `${p.name} (${p.price})`),
];

export default function BookingModal({ isOpen, onClose, initialService }) {
  const [selectedService, setSelectedService] = useState(ALL_OPTIONS[0]);
  const [vehicle, setVehicle] = useState('');
  const [date, setDate] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (initialService) {
      setSelectedService(initialService);
    }
  }, [initialService]);

  useEffect(() => {
    if (!isOpen) {
      setSubmitted(false);
    }
  }, [isOpen]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#26211D]/55 backdrop-blur-xs"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 16 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="booking-title"
            className="relative z-10 w-full max-w-lg overflow-hidden rounded-3xl border border-[#26211D]/10 bg-[#FBF8F3] p-6 sm:p-8 shadow-2xl"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close booking modal"
              className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full bg-[#F3EDE2] text-[#26211D] transition-colors hover:bg-[#E7DFD1] cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>

            {submitted ? (
              <div className="py-6 text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#A62C2B]/15 text-[#A62C2B]">
                  <CheckCircle2 className="h-8 w-8" />
                </div>
                <h3 className="mt-4 font-serif-display text-2xl font-semibold text-[#26211D]">
                  Bay Reserved, {name || 'Friend'}!
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#655D56]">
                  We’ve penciled in{' '}
                  <span className="font-semibold text-[#26211D]">{selectedService}</span>
                  {vehicle ? ` for your ${vehicle}` : ''}. Our service advisor will WhatsApp you a
                  confirmation shortly.
                </p>
                <button
                  type="button"
                  onClick={onClose}
                  className="mt-6 rounded-full bg-[#A62C2B] px-7 py-3 text-sm font-semibold text-white hover:bg-[#8A2322] transition-colors cursor-pointer"
                >
                  Done
                </button>
              </div>
            ) : (
              <>
                <span className="font-mono text-xs uppercase tracking-widest text-[#D46A3A]">
                  60-Second Booking
                </span>
                <h3
                  id="booking-title"
                  className="mt-1 font-serif-display text-2xl font-semibold text-[#26211D]"
                >
                  Reserve your service bay
                </h3>
                <p className="mt-1 text-sm text-[#655D56]">
                  Pay ₹0 today. Review your WhatsApp inspection video before approving any work.
                </p>

                <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#655D56] mb-1.5">
                      Service or Package (₹)
                    </label>
                    <select
                      value={selectedService}
                      onChange={(e) => setSelectedService(e.target.value)}
                      className="w-full rounded-2xl border border-[#26211D]/15 bg-white px-3.5 py-2.5 text-sm text-[#26211D] focus:border-[#A62C2B] focus:outline-none"
                    >
                      {ALL_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#655D56] mb-1.5">
                        <Car className="h-3.5 w-3.5 text-[#A62C2B]" />
                        <span>Car (Year / Model)</span>
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. 2022 Hyundai Creta"
                        value={vehicle}
                        onChange={(e) => setVehicle(e.target.value)}
                        className="w-full rounded-2xl border border-[#26211D]/15 bg-white px-3.5 py-2.5 text-sm text-[#26211D] placeholder:text-[#655D56]/50 focus:border-[#A62C2B] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#655D56] mb-1.5">
                        <Calendar className="h-3.5 w-3.5 text-[#A62C2B]" />
                        <span>Preferred Date</span>
                      </label>
                      <input
                        type="date"
                        required
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                        className="w-full rounded-2xl border border-[#26211D]/15 bg-white px-3.5 py-2.5 text-sm text-[#26211D] focus:border-[#A62C2B] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#655D56] mb-1.5">
                        <User className="h-3.5 w-3.5 text-[#A62C2B]" />
                        <span>Your Name</span>
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="Aarav Sharma"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full rounded-2xl border border-[#26211D]/15 bg-white px-3.5 py-2.5 text-sm text-[#26211D] placeholder:text-[#655D56]/50 focus:border-[#A62C2B] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#655D56] mb-1.5">
                        WhatsApp Number
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="+91 98204 51230"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full rounded-2xl border border-[#26211D]/15 bg-white px-3.5 py-2.5 text-sm text-[#26211D] placeholder:text-[#655D56]/50 focus:border-[#A62C2B] focus:outline-none"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="mt-2 w-full rounded-full bg-[#A62C2B] py-3.5 text-sm font-semibold text-white shadow-md transition-colors hover:bg-[#8A2322] cursor-pointer"
                  >
                    Confirm Service Request
                  </button>
                </form>
              </>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
