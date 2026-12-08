export const SERVICE_CATEGORIES = [
  { id: 'all', label: 'All Services' },
  { id: 'routine', label: 'Periodic Care' },
  { id: 'diagnostics', label: 'Engine & Scan' },
  { id: 'brakes', label: 'Brakes & Alignment' },
  { id: 'ev', label: 'EV & Hybrid' },
];

export const SERVICES = [
  {
    id: 'full-synthetic',
    category: 'routine',
    title: 'Full Synthetic Oil & 45-Point Check',
    duration: '45 mins',
    price: '₹3,499',
    badge: 'Most Booked',
    description:
      'OEM-grade 0W-20 / 5W-30 synthetic oil, genuine filter replacement, coolant & brake fluid top-up, and an undercarriage video walkthrough.',
    highlights: ['Shell / Mobil 1 OEM spec', 'Live WhatsApp inspection video', 'Battery & tyre health report'],
  },
  {
    id: 'brake-overhaul',
    category: 'brakes',
    title: 'Ceramic Brake Pad & Rotor Service',
    duration: '90 mins',
    price: '₹6,999',
    badge: 'Same-Day',
    description:
      'Low-dust ceramic pads, precision-skimmed or replaced rotors, caliper pin lubrication, and DOT-4 brake fluid moisture check.',
    highlights: ['Low-dust ceramic pads', 'Torque-calibrated mounting', '24-month / 20,000 km warranty'],
  },
  {
    id: 'engine-diagnostics',
    category: 'diagnostics',
    title: 'OEM Scanner & Sensor Root-Cause Check',
    duration: '60 mins',
    price: '₹1,499',
    badge: 'Adjusted in Bill',
    description:
      'Beyond basic OBD-II codes—live fuel-trim telemetry, injector balance, and smoke leak testing to pinpoint the exact fault.',
    highlights: ['Dealer-level telemetry', 'Plain-English fault report', '100% adjusted if repaired'],
  },
  {
    id: 'wheel-alignment',
    category: 'brakes',
    title: '3D Laser Wheel Alignment & Balancing',
    duration: '60 mins',
    price: '₹1,899',
    badge: null,
    description:
      'Sub-millimeter camber, caster, and toe calibration paired with road-force balancing and suspension bush inspection.',
    highlights: ['Before & after printout', 'Steering angle reset', 'Extends tyre life 25%+'],
  },
  {
    id: 'ev-health',
    category: 'ev',
    title: 'EV & Hybrid Battery Thermal Care',
    duration: '75 mins',
    price: '₹4,299',
    badge: 'EV Certified',
    description:
      'High-voltage state-of-health (SoH) diagnostics, inverter coolant loop flush, regen brake caliper service, and reduction gear check.',
    highlights: ['HV-certified engineers', 'Cell-balance telemetry', 'Cabin HEPA & thermal check'],
  },
  {
    id: 'ac-climate',
    category: 'routine',
    title: 'A/C Disinfection & Refrigerant Recharge',
    duration: '50 mins',
    price: '₹2,499',
    badge: null,
    description:
      'UV dye leak check, precision R-134a / R-1234yf recovery and recharge, coil foam wash, and activated-carbon cabin filter swap.',
    highlights: ['Vent temp benchmark', 'Compressor pressure test', 'Anti-allergen coil wash'],
  },
];

export const PACKAGES = [
  {
    id: 'essential',
    name: 'Essential Periodic',
    tagline: 'Ideal for city commuters keeping warranty intact.',
    price: '₹3,999',
    interval: 'Every 6 months / 5,000 km',
    featured: false,
    features: [
      'Full synthetic oil & OEM filter',
      '45-point digital video inspection',
      'Tyre rotation & nitrogen top-up',
      'Battery load & alternator test',
      'Interior vacuum & exterior foam wash',
    ],
  },
  {
    id: 'signature',
    name: 'Signature Annual',
    tagline: 'Complete peace of mind for highway & city driving.',
    price: '₹8,999',
    interval: 'Once a year / 10,000 km',
    featured: true,
    features: [
      'Everything in Essential Periodic',
      '3D laser 4-wheel alignment & balancing',
      'Brake fluid flush & caliper greasing',
      'Cabin & engine air filter replacement',
      'Free doorstep pickup & drop (15 km)',
      '24-month / 20,000 km parts warranty',
    ],
  },
  {
    id: 'ev-pulse',
    name: 'EV & Hybrid Pulse',
    tagline: 'Engineered for electric and plug-in powertrains.',
    price: '₹5,499',
    interval: 'Every 12 months / 15,000 km',
    featured: false,
    features: [
      'High-voltage battery SoH report',
      'Regen brake caliper & slide lubrication',
      'Thermal coolant loop pressure test',
      '3D wheel alignment & tyre wear scan',
      'HEPA cabin filter & wiper blades',
    ],
  },
];

export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Book in 60 seconds',
    description:
      'Pick a slot online with upfront ₹ pricing. Drop by our lounge or schedule complimentary doorstep pickup.',
  },
  {
    step: '02',
    title: 'Watch your WhatsApp video',
    description:
      'Within 45 minutes on the lift, your engineer sends a 2-minute HD video showing your actual brakes, tyres, and fluids.',
  },
  {
    step: '03',
    title: 'Approve only what you need',
    description:
      'Every check is tagged Green, Amber, or Red with exact Rupee estimates before we turn a single wrench.',
  },
  {
    step: '04',
    title: 'Drive out with a 2-year warranty',
    description:
      'Your car is road-tested, foam-washed, and backed by our 24-month / 20,000 km service guarantee.',
  },
];

export const MECHANICS = [
  {
    name: 'Rohan Kulkarni',
    role: 'Lead Master Technician · 15 yrs',
    specialty: 'German & Japanese Powertrains',
    quote: '“If I wouldn’t trust the car on a monsoon highway with my own family, it stays on the lift.”',
    image:
      'https://images.unsplash.com/photo-1530046339160-ce3e530c7d2f?auto=format&fit=crop&w=800&q=80',
  },
  {
    name: 'Ananya Iyer',
    role: 'EV & Diagnostics Lead · 10 yrs',
    specialty: 'High-Voltage & ECU Telemetry',
    quote: '“Guesswork is expensive. We read live sensor waveforms and fix the root cause once.”',
    image:
      'https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&w=800&q=80',
  },
  {
    name: 'Vikramjit Singh',
    role: 'Service Advisor & Partner · 13 yrs',
    specialty: 'Transparent ₹ Estimates',
    quote: '“My job is explaining every line item in plain language so you never feel pressured.”',
    image:
      'https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?auto=format&fit=crop&w=800&q=80',
  },
];

export const TESTIMONIALS = [
  {
    name: 'Meera Nair',
    car: '2021 Skoda Octavia',
    rating: 5,
    text: 'They sent a 90-second video from under my car showing my rear pads still had 55% life—an authorized dealer had quoted ₹18,500 to replace them. Refreshingly honest.',
  },
  {
    name: 'Siddharth Rao',
    car: '2023 Tata Nexon EV',
    rating: 5,
    text: 'Cleanest garage I have ever visited. Quiet coffee bar while I worked, exact ₹4,299 quote on my phone, and my steering pull vanished completely.',
  },
  {
    name: 'Karthik Menon',
    car: '2020 Hyundai Creta',
    rating: 5,
    text: 'Vikram walked me through every item without any pushy upsells and saved me ₹11,000 by prioritizing only what actually needed attention before my road trip.',
  },
];

export const FAQS = [
  {
    q: 'Will servicing at Verve Motors void my manufacturer warranty?',
    a: 'No. We use genuine OEM parts and manufacturer-spec fluids, and every service is logged digitally with itemized GST invoices so your factory warranty remains completely protected.',
  },
  {
    q: 'Are there any hidden labour or consumable charges beyond the ₹ price shown?',
    a: 'Never. The prices listed for packages and standard services include parts, OEM-grade fluids, labour, and digital inspection. Any additional repair is quoted in Rupees and only started after your approval.',
  },
  {
    q: 'Do you offer doorstep pickup and drop?',
    a: 'Yes. We offer complimentary insured pickup and drop within 15 km for our Signature Annual package, or a nominal ₹299 flat fee for individual services.',
  },
  {
    q: 'What does your 24-month / 20,000 km warranty cover?',
    a: 'It covers both parts and labour on all qualifying mechanical and electrical repairs. If anything we fixed fails within 2 years or 20,000 km, we fix it free of cost.',
  },
];

export const TRUST_PARTNERS = [
  'Bosch Car Service Partner',
  'Mobil 1 Authorized Workshop',
  'Brembo Brake Specialist',
  'Michelin 3D Alignment',
  'EV High-Voltage Certified',
  '100% Genuine OEM Parts',
  'GST Itemized Billing',
  '24-Mo / 20k km Warranty',
];
