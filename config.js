
export const CONFIG = {
  clubName: 'IRON & VOLT',
  watermarkText: 'STRENGTH',
  attributionText: 'Digital Architecture by BNAVAT',
  attributionUrl: 'https://bnavat.vercel.app/',
  whatsappNumber: '918126452110',
  phoneDisplay: '+91 81264 52110',
  phoneHref: 'tel:+918126452110',
  email: 'bnavatdevs@gmail.com',
  locationTitle: 'IRON & VOLT Flagship Arena',
  address: 'Plot 14, Fatehabad Road Performance Hub, Agra, UP 282001',
  hours: '05:30 AM – 11:00 PM (Mon–Sun)',
  googleMapsUrl: 'https://maps.google.com/?q=Fatehabad+Road+Agra+282001',
  theme: {
    obsidianBg: '#0B0C0E',
    warmConcreteBg: '#F4F3EF',
    voltAccent: '#FF5A1F',
    steelAccent: '#E8EAED',
  },
  hero: {
    eyebrow: 'PERFORMANCE STRENGTH CLUB',
    headline: 'Built for Raw Performance.',
    subline:
      'Train across dedicated lifting platforms, a full power rack, bench press, cable stations, dumbbells and conditioning equipment.',
    primaryCta: 'Claim 3-Day Trial',
    secondaryCta: 'View Memberships',
    hotspotHint: 'Select a glowing marker to explore each training zone',
  },
  coach: {
    monogram: 'VR',
    name: 'Coach Vikram Rathore',
    cert: 'CSCS',
    role: 'Strength & Conditioning Director',
    quote: '"Progressive load, clean mechanics, and measurable weekly output."',
  },
  metrics: [
    { value: '18,000 Sq.Ft', label: 'Performance Arena' },
    { value: '45+ Racks', label: 'Calibrated Racks' },
    { value: '4.9★ Rated', label: 'Member Rated' },
    { value: '05:30 – 23:00', label: 'Daily Floor Hours' },
  ],
  cameraPresets: [
    {
      id: 'platform',
      label: 'Lifting Platform',
      position: [8.8, 6.2, 10.2],
      target: [0, 0.85, 0],
    },
    {
      id: 'rack',
      label: 'Power Rack',
      position: [5.4, 3.2, 6.2],
      target: [0, 1.05, -0.25],
    },
    {
      id: 'overview',
      label: 'Arena Overview',
      position: [9.8, 7.2, 11.4],
      target: [0, 0.9, 0],
    },
  ],
  hotspots: [
    {
      id: 'olympic-strength',
      code: '01 / STRENGTH',
      title: '01. Olympic Strength Zone',
      position: [-0.25, 1.45, -0.45],
      cameraPosition: [5.4, 3.2, 6.2],
      cameraTarget: [-0.35, 1.15, 0.1],
      summary:
        'Competition-spec power racks, knurled Olympic barbells, calibrated bumper sets, and shock-absorbing lifting decks.',
      specs: [
        '45+ competition power & squat racks',
        'Calibrated kg & lb bumper plate sets',
        'Coached 60-minute strength blocks',
      ],
    },
    {
      id: 'conditioning-turf',
      code: '02 / CONDITIONING',
      title: '02. Conditioning & Turf',
      position: [2.45, 0.8, 1.45],
      cameraPosition: [6.6, 3.8, 7.5],
      cameraTarget: [1.1, 0.55, 0.85],
      summary:
        'High-density sled turf, ergometers, prowlers, and anaerobic intervals engineered for work capacity and speed.',
      specs: [
        '32m weighted sled & sprint lane',
        'Row, Ski & AirBike conditioning pods',
        'Heart-rate zone intervals & finishers',
      ],
    },
    {
      id: 'recovery-sauna',
      code: '03 / RECOVERY',
      title: '03. Recovery & Sauna',
      position: [-2.6, 1.0, 0.3],
      cameraPosition: [-3.9, 2.2, 2.9],
      cameraTarget: [-1.1, 0.65, -0.8],
      summary:
        'Dedicated mobility floor, contrast hydro-recovery access, and thermal sauna sessions to accelerate nervous-system reset.',
      specs: [
        'Finnish dry sauna & cold plunge access',
        'Guided joint prep & tissue release',
        'Weekly readiness & recovery check-ins',
      ],
    },
  ],
  programCategories: [
    { id: 'strength', label: 'Strength & Hypertrophy' },
    { id: 'conditioning', label: 'HIIT & Conditioning' },
    { id: 'pt', label: '1-on-1 Personal Training' },
    { id: 'recovery', label: 'Mobility & Recovery' },
  ],
  programs: [
    {
      id: 'barbell-foundation',
      category: 'strength',
      badge: '4 DAYS / WK',
      title: 'Barbell Strength & Hypertrophy',
      intensity: 'Intermediate–Advanced',
      schedule: '06:30 AM · 08:00 AM · 06:00 PM · 07:30 PM',
      summary:
        'Structured compound lifts paired with targeted hypertrophy volume and weekly load tracking.',
    },
    {
      id: 'power-build',
      category: 'strength',
      badge: '3 DAYS / WK',
      title: 'Upper / Lower Force Block',
      intensity: 'All Levels',
      schedule: '07:00 AM · 05:30 PM · 08:15 PM',
      summary:
        'Precision movement coaching on squat, press, hinge, and pull patterns with controlled tempo.',
    },
    {
      id: 'metcon-engine',
      category: 'conditioning',
      badge: '5 DAYS / WK',
      title: 'Turf MetCon & Engine',
      intensity: 'High Output',
      schedule: '06:00 AM · 07:30 AM · 06:30 PM · 08:00 PM',
      summary:
        'Sled drives, erg intervals, and threshold conditioning built to raise VO2 max without sloppy form.',
    },
    {
      id: 'athletic-conditioning',
      category: 'conditioning',
      badge: '3 DAYS / WK',
      title: 'Speed, Agility & Conditioning',
      intensity: 'Intermediate',
      schedule: '08:30 AM · 05:00 PM · 07:00 PM',
      summary:
        'Acceleration mechanics, plyometric elasticity, and repeatable conditioning intervals.',
    },
    {
      id: 'pt-bespoke',
      category: 'pt',
      badge: '1-ON-1 COACHING',
      title: 'Private Performance Coaching',
      intensity: 'Tailored Protocol',
      schedule: 'By Appointment · 06:00 AM – 09:30 PM',
      summary:
        'Dedicated biomechanics assessment, custom programming, nutrition targets, and session-by-session accountability.',
    },
    {
      id: 'pt-recomp',
      category: 'pt',
      badge: '1-ON-1 + NUTRITION',
      title: 'Body Recomposition Intensive',
      intensity: 'Focused Progression',
      schedule: 'Flexible Daily Slots',
      summary:
        'Strength-first body recomposition combining progressive resistance training with practical macro habits.',
    },
    {
      id: 'mobility-reset',
      category: 'recovery',
      badge: 'DAILY STUDIO',
      title: 'Joint Mobility & Thoracic Reset',
      intensity: 'Low Impact',
      schedule: '09:30 AM · 04:30 PM · 08:45 PM',
      summary:
        'End-range articular control, hip/shoulder opening, and down-regulation breathing work.',
    },
    {
      id: 'contrast-recovery',
      category: 'recovery',
      badge: 'RECOVERY SUITE',
      title: 'Sauna & Contrast Protocol',
      intensity: 'Restoration',
      schedule: '06:00 AM – 10:30 PM',
      summary:
        'Timed heat exposure and cold immersion protocols to reduce soreness and support sleep quality.',
    },
  ],
  memberships: [
    {
      id: 'monthly',
      tier: 'FLEXIBLE ACCESS',
      name: 'Monthly Access',
      price: '₹4,499',
      period: '/ month',
      featured: false,
      badge: 'Zero Joining Fee',
      perks: [
        'Full access to lifting & turf floor',
        'All scheduled group strength & conditioning classes',
        'Complimentary baseline movement screen',
        'Lockers, showers & daily floor hours',
      ],
    },
    {
      id: 'quarterly',
      tier: 'MOST POPULAR',
      name: 'Quarterly Performance',
      price: '₹11,499',
      period: '/ 3 months',
      featured: true,
      badge: 'Best Value · Save ₹1,998',
      perks: [
        'Everything in Monthly Access for 90 days',
        '2 complimentary 1-on-1 PT strategy sessions',
        'Sauna & recovery suite priority access',
        '14-day travel or medical membership freeze',
      ],
    },
    {
      id: 'annual',
      tier: 'COMMITTED ATHLETE',
      name: 'Annual Athlete Pass',
      price: '₹36,999',
      period: '/ 12 months',
      featured: false,
      badge: 'Zero Joining Fee · Save ₹16,989',
      perks: [
        'Full 12-month club & recovery suite access',
        '4 complimentary 1-on-1 PT & body-comp check-ins',
        'Quarterly strength block & cycle review',
        'Up to 30 days freeze allowance across the year',
      ],
    },
  ],
  reviews: [
    {
      author: 'Rohan Kulkarni',
      meta: 'Quarterly Member · 4.9★ Google Review',
      quote:
        'Zero crowding on racks even during evening hours, and my deadlift & conditioning numbers climbed steadily in 8 weeks.',
    },
    {
      author: 'Ananya Deshmukh',
      meta: 'Strength & PT Client · 4.9★ Google Review',
      quote:
        'Coaches actually watch your bar path and cues instead of shouting generic workouts. Cleanest gym floor in the city.',
    },
    {
      author: 'Siddharth Nair',
      meta: 'Annual Athlete Member · 4.9★ Google Review',
      quote:
        'Having calibrated plates, sled turf, and sauna recovery under one roof makes staying consistent effortless.',
    },
  ],
  faqs: [
    {
      q: 'What is included in the Free 3-Day Trial Pass?',
      a: 'You get three consecutive days of full floor and group-session access plus a 20-minute coach movement & goal check-in with zero obligation.',
    },
    {
      q: 'Do I need prior strength or gym experience to join?',
      a: 'No. Every newcomer starts with foundational movement coaching and scaled loads so beginners and seasoned lifters train safely side by side.',
    },
    {
      q: 'How does membership freeze and renewal work?',
      a: 'There are zero hidden joining fees. Quarterly members get up to 14 freeze days and Annual members get up to 30 freeze days for travel or recovery.',
    },
  ],
};
