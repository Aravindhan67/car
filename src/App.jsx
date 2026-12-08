import React, { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import { ScrollProgressBar, MarqueeStrip } from './components/animations/TwentyFirstDev';
import ServicesSection from './components/ServicesSection';
import ProcessSection from './components/ProcessSection';
import PackagesSection from './components/PackagesSection';
import TeamAndReviews from './components/TeamAndReviews';
import Footer from './components/Footer';
import BookingModal from './components/BookingModal';
import { TRUST_PARTNERS } from './data/servicesData';

export default function App() {
  const [bookingOpen, setBookingOpen] = useState(false);
  const [selectedService, setSelectedService] = useState('');

  const handleOpenBooking = (serviceName = '') => {
    setSelectedService(serviceName);
    setBookingOpen(true);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#FBF8F3] text-[#26211D] flex flex-col">
        <ScrollProgressBar />
        <Navbar onOpenBooking={() => handleOpenBooking()} />

        <main className="flex-1">
          <Hero onOpenBooking={() => handleOpenBooking()} />
          <MarqueeStrip items={TRUST_PARTNERS} />
          <ServicesSection onSelectService={(name) => handleOpenBooking(name)} />
          <ProcessSection />
          <PackagesSection onSelectPackage={(name) => handleOpenBooking(name)} />
          <TeamAndReviews />
        </main>

        <Footer onOpenBooking={() => handleOpenBooking()} />

        <BookingModal
          isOpen={bookingOpen}
          onClose={() => setBookingOpen(false)}
          initialService={selectedService}
        />
      </div>
    </MotionConfig>
  );
}
