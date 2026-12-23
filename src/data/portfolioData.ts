export type MilestoneEra = 'Early Roots' | 'Education' | 'Ventures & Impact';

export type GalleryFilterGroup =
  | 'Campus & Leadership'
  | 'Heritage & Spiritual'
  | 'Hospitality & Lounge'
  | 'Lifestyle & Travel';

export interface HeroPortrait {
  id: string;
  src: string;
  alt: string;
  label: string;
  caption: string;
}

export interface JourneyMilestone {
  order: string;
  era: MilestoneEra;
  period: string;
  title: string;
  location: string;
  summary: string;
}

export interface VentureCard {
  id: string;
  category: string;
  title: string;
  role: string;
  description: string;
  highlights: string[];
  bookingOptionId: string;
  imageSrc: string;
  imageAlt: string;
  objectPosition?: 'object-top' | 'object-center';
}

export interface LeadershipPillar {
  id: string;
  title: string;
  statLabel: string;
  description: string;
}

export interface LeadershipPhotoProof {
  id: string;
  src: string;
  alt: string;
  label: string;
  caption: string;
}

export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  title: string;
  caption: string;
  category: string;
  filterGroup: GalleryFilterGroup;
  objectPosition?: 'object-top' | 'object-center';
}

export interface BookingOption {
  id: string;
  label: string;
  description: string;
}

export interface SocialLink {
  platform: string;
  handlePlaceholder: string;
  urlPlaceholder: string;
}

export interface PortfolioData {
  endingName: string;
  bookingOptions: BookingOption[];
  hero: {
    brandWordmark: string;
    fullName: string;
    knownAs: string;
    roles: string;
    location: string;
    intro: string;
    portraits: HeroPortrait[];
    highlights: {
      value: string;
      label: string;
      note: string;
    }[];
  };
  biography: {
    heading: string;
    sectionLabel: string;
    imageSrc: string;
    imageAlt: string;
    imageCaption: string;
    paragraphs: string[];
    spiritualityTitle: string;
    spiritualityParagraph: string;
    quote: string;
    quoteAttribution: string;
  };
  ventures: {
    heading: string;
    sectionLabel: string;
    intro: string;
    items: VentureCard[];
  };
  cia: {
    sectionLabel: string;
    name: string;
    subtitle: string;
    intro: string;
    imageSrc: string;
    imageAlt: string;
    imageCaption: string;
    interventions: {
      order: string;
      title: string;
      description: string;
    }[];
  };
  leadership: {
    sectionLabel: string;
    heading: string;
    intro: string;
    pillars: LeadershipPillar[];
    proofPhotos: LeadershipPhotoProof[];
  };
  timeline: {
    heading: string;
    intro: string;
    milestones: JourneyMilestone[];
  };
  gallery: {
    heading: string;
    intro: string;
    items: GalleryItem[];
  };
  contact: {
    heading: string;
    subheading: string;
    emailPlaceholder: string;
    phonePlaceholder: string;
    managementPhone: string;
    managementWhatsapp: string;
    bookingsLabel: string;
    location: string;
    socials: SocialLink[];
  };
  footer: {
    endingName: string;
    tagline: string;
  };
}

export const portfolioData: PortfolioData = {
  endingName: 'IFA OLOKUN OF FUL VDM OF FUL 001',
  bookingOptions: [
    {
      id: 'amsterdam-lounge',
      label: 'Amsterdam Lounge Table',
      description: 'Reserve tables, VIP seating, or private hosting in Lokoja.',
    },
    {
      id: 'games-center',
      label: 'Relaxation & Games Center',
      description: 'Group hangouts, recreation bookings, and lounge dining.',
    },
    {
      id: 'event-nightlife',
      label: 'Event / Nightlife Booking',
      description: 'Hosting, event coordination, appearances, or nightlife promotion.',
    },
    {
      id: 'mass-carnival',
      label: 'Olokun Mass Carnival',
      description: 'Sponsorship, vendor stalls, or performance inquiries.',
    },
    {
      id: 'cia-partnership',
      label: 'CIA Partnership / Student Support',
      description: 'Collaborate on school outreach, textbooks, or welfare drives.',
    },
  ],
  hero: {
    brandWordmark: 'Ifa Olokun',
    fullName: 'Adeleye Dele Tanimola',
    knownAs: 'Ifa Olokun',
    roles:
      'Businessman · Philanthropist · Spiritual Leader · Entertainment Executive · Youth & Student Advocate',
    location: 'Lokoja, Kogi State',
    intro:
      'Adeleye Dele Tanimola, popularly known as Ifa Olokun (or simply Olokun), is a young, vibrant entrepreneur, philanthropist, spiritual leader, and influential figure in lifestyle and entertainment based in Lokoja, Kogi State. Shaped by resilience, compassion, and purpose, he has built a multifaceted portfolio spanning hospitality, nightlife, civic leadership, and nonprofit advocacy—consistently using his success to uplift others through humanitarian service and community development.',
    portraits: [
      {
        id: 'waterfront-white',
        src: '/assets/aistudio/103458c1-a4ea-4571-b1ba-6dd618255dd6_9ad351fd.jpeg',
        alt: 'Adeleye Dele Tanimola (Ifa Olokun) seated by the waterfront in all-white traditional attire with staff and beaded whisk',
        label: 'Heritage',
        caption: 'Adeleye Dele Tanimola · Waterfront Heritage Portrait',
      },
      {
        id: 'faculty-emerald',
        src: '/assets/aistudio/59d5cce5-bd0e-4915-a331-813ab85c9a7d_e0d84ff1.jpeg',
        alt: 'Ifa Olokun wearing emerald green traditional attire and matching velvet cap with beaded IFA pendant outside the Faculty of Education',
        label: 'Campus',
        caption: 'Faculty of Education · Federal University Lokoja',
      },
      {
        id: 'sanctuary-ifa',
        src: '/assets/aistudio/b5230db2-b7c9-4cef-bc90-4f3ef9902b7f_191beec3.jpeg',
        alt: 'Ifa Olokun seated in white traditional attire beneath the framed IFA OLOKUN plaque and recognition certificates',
        label: 'Spiritual',
        caption: 'IFA OLOKUN Sanctuary · Culture, Peace & Service',
      },
      {
        id: 'lounge-host',
        src: '/assets/aistudio/3721ee3e-884d-45d5-b42d-fb1cd96c198c_d18a131b.jpeg',
        alt: 'Ifa Olokun smiling in a red outfit seated inside a lounge booth',
        label: 'Lifestyle',
        caption: 'King of Lifestyle & Nightlife · Hospitality Host',
      },
    ],
    highlights: [
      {
        value: '20+',
        label: 'Tuition Sponsorships',
        note: 'Students sponsored across departments',
      },
      {
        value: 'CIA',
        label: 'Campus Impact Alliance',
        note: 'Founder & nonprofit humanitarian lead',
      },
      {
        value: 'CEO',
        label: 'Hospitality & Lounge',
        note: 'Amsterdam Lounge & Games Center',
      },
      {
        value: 'B.Sc.',
        label: 'Business Education',
        note: 'Federal University Lokoja (ongoing)',
      },
    ],
  },
  biography: {
    sectionLabel: 'Early Life, Background & Education',
    heading: 'Built on Resilience, Faith, and Responsibility',
    imageSrc: '/assets/aistudio/b5230db2-b7c9-4cef-bc90-4f3ef9902b7f_191beec3.jpeg',
    imageAlt: 'Ifa Olokun seated on a dark tufted armchair in white traditional attire and gold cap beneath the framed IFA OLOKUN plaque and recognition certificates',
    imageCaption: 'IFA OLOKUN · Spiritual Leadership & Community Recognition',
    paragraphs: [
      'Born into the family of the late Mr. and Mrs. Adeleye, Olokun learned the value of responsibility and perseverance early in life.',
      'After losing his father in the year 2000 at a very young age, he grew up grounded in self-reliance and grit. The passing of his mother in 2020 further strengthened his resolve, reinforcing his belief that lasting success comes only through hard work, determination, and faith.',
      'He began his formal education at Hope Foundation Nursery and Primary School, Ugbe Akoko, before proceeding to Lennon Jubilee High School, Ikare Akoko for his secondary education.',
      'He later obtained a National Diploma (ND) in Business Education from Kogi State Polytechnic. Currently running his BSc programme in Business Education at Federal University Lokoja.',
    ],
    spiritualityTitle: 'Spirituality & Personal Philosophy',
    spiritualityParagraph:
      'Though his style of worship is sometimes misunderstood, Olokun holds a deeply inclusive spiritual worldview. He believes firmly that everyone has the freedom to serve God in their own sincere way, provided it promotes love, peace, and goodness in society.',
    quote:
      'Everyone has the freedom to serve God in their own sincere way, provided it promotes love, peace, and goodness in society.',
    quoteAttribution: 'Adeleye Dele Tanimola (Ifa Olokun)',
  },
  ventures: {
    sectionLabel: 'Business, Hospitality & Entertainment',
    heading: 'Ventures & Cultural Impact',
    intro:
      'From premier hospitality venues to Kogi State’s signature end-of-year festival, Ifa Olokun combines entrepreneurial leadership with vibrant community experiences.',
    items: [
      {
        id: 'hospitality',
        category: 'Business & Hospitality',
        title: 'Ifa Olokun Relaxation & Games Center and Amsterdam Lounge',
        role: 'Entrepreneur & CEO',
        description:
          'Owns and operates the Ifa Olokun Relaxation and Games Center and the premier Amsterdam Lounge—leading hubs for unwinding after demanding academic or work schedules, blending quality dining and service in an inviting atmosphere.',
        highlights: [
          'Ifa Olokun Relaxation and Games Center — recreation & community unwinding hub',
          'Amsterdam Lounge — premier hospitality venue in Lokoja',
          'Melting pot welcoming patrons from diverse walks of life',
        ],
        bookingOptionId: 'amsterdam-lounge',
        imageSrc: '/assets/aistudio/47c2d5b3-f01f-44b1-b4b5-04ef169db68f_cf0ff1db.jpeg',
        imageAlt: 'Signature grilled fish and crispy fries platter served in hospitality dining',
        objectPosition: 'object-center',
      },
      {
        id: 'entertainment',
        category: 'Entertainment & Lifestyle',
        title: 'King of Lifestyle & Nightlife · Olokun Mass Carnival',
        role: 'Entertainment Executive & Festival Convener',
        description:
          'Active social event coordinator and nightlife promoter curating memorable experiences across Kogi State. Honored with multiple industry awards from nightlife companies and convener of the annual Olokun Mass Carnival drawing thousands to Lokoja.',
        highlights: [
          'Multiple awards & recognitions from nightlife companies',
          'Social event coordination & promotion across Kogi State',
          'Convener of Olokun Mass Carnival — thousands of residents & visitors',
        ],
        bookingOptionId: 'mass-carnival',
        imageSrc: '/assets/aistudio/3721ee3e-884d-45d5-b42d-fb1cd96c198c_d18a131b.jpeg',
        imageAlt: 'Adeleye Dele Tanimola (Ifa Olokun) relaxing inside a lounge booth',
        objectPosition: 'object-top',
      },
    ],
  },
  cia: {
    sectionLabel: 'Philanthropy & Nonprofit Advocacy',
    name: 'Campus Impact Alliance (CIA)',
    subtitle: 'Founded by Adeleye Dele Tanimola (Ifa Olokun)',
    intro:
      'At the core of Ifa Olokun’s mission is a steadfast dedication to humanitarian service. He founded the Campus Impact Alliance (CIA), a nonprofit easing the daily burdens faced by students on campus and extending outreach to pupils across primary and secondary schools.',
    imageSrc: '/assets/aistudio/38e611e4-d273-4d35-ab78-1780b94b345b_16c6b4c7.jpeg',
    imageAlt:
      'Adeleye Dele Tanimola (Ifa Olokun) receiving an official NUESA Federal University Lokoja Letter of Appointment as Special Adviser on Special Duties and Welfare',
    imageCaption: 'Official NUESA Appointment · Special Duties & Student Welfare',
    interventions: [
      {
        order: '01',
        title: 'Institutional Learning Materials',
        description:
          'Providing course textbooks, notebooks, and academic materials so students stay prepared for lectures and examinations.',
      },
      {
        order: '02',
        title: 'Transport Stipends & Foodstuffs',
        description:
          'Relieving daily financial strain through transport fare stipends, foodstuff sharing, and targeted financial giveaways.',
      },
      {
        order: '03',
        title: 'Primary & Secondary School Outreach',
        description:
          'Extending humanitarian support beyond tertiary institutions to pupils and students in primary and secondary schools.',
      },
    ],
  },
  leadership: {
    sectionLabel: 'Student Leadership & Governance',
    heading: 'Advocacy, Welfare & Civic Mediation',
    intro:
      'A passionate advocate for leadership and good governance, Adeleye stands as a proactive student leader, sponsor, and youth mediator across campus and surrounding communities.',
    pillars: [
      {
        id: 'tuition',
        title: 'Tuition Sponsorship',
        statLabel: '20+ Students Sponsored',
        description:
          'Personally sponsored the tuition fees of over 20 students across various academic departments so financial hardship does not interrupt their education.',
      },
      {
        id: 'welfare',
        title: 'Tutorials & Campus Amenities',
        statLabel: 'Direct Welfare Delivery',
        description:
          'Organized academic tutorials and supplied essential campus amenities including fans and foodstuffs to improve daily student living and study conditions.',
      },
      {
        id: 'mediation',
        title: 'Mediation & Student Protection',
        statLabel: 'Civic Bridge-Builder',
        description:
          'Mediates disputes between communities, interfaces between security agencies and students, secures the release and bail of detained students, and stands firmly against student harassment.',
      },
    ],
    proofPhotos: [
      {
        id: 'nuesa-group-appointment',
        src: '/assets/aistudio/663a560b-d25f-4a1b-98bd-3d02da061a05_fa7f92e0.jpeg',
        alt: 'Ifa Olokun presenting an official NUESA Federal University Lokoja Letter of Appointment alongside two student leaders',
        label: 'Official Appointment',
        caption: 'NUESA Federal University Lokoja · Special Duties & Welfare Mandate',
      },
      {
        id: 'faculty-of-law-justice',
        src: '/assets/aistudio/94287b6e-85e2-4f89-97cc-5e74bdc0dbc1_62ec885b.jpeg',
        alt: 'Adeleye Dele Tanimola smiling in white shirt and red tie standing beneath the Lady Justice statue at the Faculty of Law',
        label: 'Standing for Justice',
        caption: 'Faculty of Law · Anti-Harassment & Student Rights Advocacy',
      },
      {
        id: 'law-executive-presence',
        src: '/assets/aistudio/37fe61ea-8cfb-4a6d-aa8d-9f981eb6f698_35f94489.jpeg',
        alt: 'Ifa Olokun dressed in blue shirt, black waistcoat, tie, and carrying a brown leather briefcase outside the Faculty of Law',
        label: 'Governance & Representation',
        caption: 'Prepared Leadership · Mediating Between Students & Institutions',
      },
    ],
  },
  timeline: {
    heading: 'Journey & Milestones',
    intro:
      'From early roots in Ugbe Akoko and Ikare Akoko to building hospitality ventures, leading philanthropy, and advocating for students in Lokoja.',
    milestones: [
      {
        order: '01',
        era: 'Early Roots',
        period: 'Childhood',
        title: 'Hope Foundation Nursery and Primary School',
        location: 'Ugbe Akoko, Ondo State',
        summary:
          'Began formal education at Hope Foundation Nursery and Primary School, Ugbe Akoko, shaped by the family of the late Mr. and Mrs. Adeleye.',
      },
      {
        order: '02',
        era: 'Early Roots',
        period: '2000',
        title: 'Passing of His Father',
        location: 'Ondo State',
        summary:
          'Lost his father at a very young age—learning self-reliance, responsibility, and grit early in life.',
      },
      {
        order: '03',
        era: 'Education',
        period: 'Secondary',
        title: 'Lennon Jubilee High School',
        location: 'Ikare Akoko, Ondo State',
        summary: 'Completed secondary education at Lennon Jubilee High School in Ikare Akoko.',
      },
      {
        order: '04',
        era: 'Early Roots',
        period: '2020',
        title: 'Passing of His Mother',
        location: 'Nigeria',
        summary:
          'The loss of his mother further strengthened his resolve, reinforcing his belief in hard work, determination, and faith.',
      },
      {
        order: '05',
        era: 'Education',
        period: 'ND',
        title: 'National Diploma in Business Education',
        location: 'Kogi State Polytechnic',
        summary:
          'Obtained a National Diploma (ND) in Business Education from Kogi State Polytechnic.',
      },
      {
        order: '06',
        era: 'Education',
        period: 'Ongoing',
        title: 'B.Sc. Programme in Business Education',
        location: 'Federal University Lokoja',
        summary:
          'Currently running his BSc programme in Business Education at Federal University Lokoja while championing student welfare.',
      },
      {
        order: '07',
        era: 'Ventures & Impact',
        period: 'Entrepreneurship',
        title: 'Amsterdam Lounge & Relaxation and Games Center',
        location: 'Lokoja, Kogi State',
        summary:
          'Launched and operates the Ifa Olokun Relaxation and Games Center and the premier Amsterdam Lounge as leading hospitality hubs in Lokoja.',
      },
      {
        order: '08',
        era: 'Ventures & Impact',
        period: 'Annual Festival',
        title: 'Olokun Mass Carnival & Nightlife Recognition',
        location: 'Lokoja, Kogi State',
        summary:
          'Earned multiple industry awards as the "King of Lifestyle and Nightlife" and convened the end-of-year Olokun Mass Carnival drawing thousands.',
      },
      {
        order: '09',
        era: 'Ventures & Impact',
        period: 'Philanthropy',
        title: 'Campus Impact Alliance (CIA) & Student Advocacy',
        location: 'Federal University Lokoja & Beyond',
        summary:
          'Founded CIA to deliver learning materials, transport stipends, and foodstuffs, personally sponsored tuition for over 20 students, and serves as a civic mediator against student harassment.',
      },
    ],
  },
  gallery: {
    heading: 'Portrait, Campus, Hospitality & Lifestyle Gallery',
    intro:
      'Browse 27 authentic moments across student leadership, heritage, hospitality, and lifestyle. Filter by theme or tap any photo to view full screen with keyboard navigation.',
    // Ordered to spotlight standout campus appointments, emerald heritage, and fresh portraits first
    items: [
      {
        id: 'nuesa-appointment-closeup',
        src: '/assets/aistudio/38e611e4-d273-4d35-ab78-1780b94b345b_16c6b4c7.jpeg',
        alt: 'Ifa Olokun receiving an official NUESA Federal University Lokoja Letter of Appointment as Special Adviser on Special Duties and Welfare',
        title: 'NUESA Official Appointment',
        caption: 'Appointed Special Adviser on Special Duties and Welfare at Federal University Lokoja.',
        category: 'Student Leadership',
        filterGroup: 'Campus & Leadership',
        objectPosition: 'object-top',
      },
      {
        id: 'emerald-faculty-portrait',
        src: '/assets/aistudio/59d5cce5-bd0e-4915-a331-813ab85c9a7d_e0d84ff1.jpeg',
        alt: 'Ifa Olokun in emerald green traditional attire and velvet cap with beaded IFA pendant outside the Faculty of Education',
        title: 'Emerald Heritage at FUL',
        caption: 'Standing proud outside the Faculty of Education wearing the signature beaded IFA pendant.',
        category: 'Heritage & Identity',
        filterGroup: 'Heritage & Spiritual',
        objectPosition: 'object-top',
      },
      {
        id: 'law-statue-red-tie',
        src: '/assets/aistudio/94287b6e-85e2-4f89-97cc-5e74bdc0dbc1_62ec885b.jpeg',
        alt: 'Ifa Olokun smiling in a white patterned shirt and red tie beneath the Lady Justice statue at the Faculty of Law',
        title: 'Voice for Justice',
        caption: 'Championing fairness, student protection, and peaceful mediation at the Faculty of Law.',
        category: 'Student Advocacy',
        filterGroup: 'Campus & Leadership',
        objectPosition: 'object-top',
      },
      {
        id: 'ifa-olokun-sanctuary',
        src: '/assets/aistudio/b5230db2-b7c9-4cef-bc90-4f3ef9902b7f_191beec3.jpeg',
        alt: 'Ifa Olokun seated in white traditional attire and gold cap beneath the framed IFA OLOKUN plaque and framed certificates',
        title: 'IFA OLOKUN Sanctuary',
        caption: 'Surrounded by recognition certificates and traditional symbols of peace and sincerity.',
        category: 'Spiritual Leadership',
        filterGroup: 'Heritage & Spiritual',
        objectPosition: 'object-top',
      },
      {
        id: 'nuesa-appointment-team',
        src: '/assets/aistudio/663a560b-d25f-4a1b-98bd-3d02da061a05_fa7f92e0.jpeg',
        alt: 'Ifa Olokun holding his NUESA Letter of Appointment with two student union executives on campus',
        title: 'Welfare Mandate Presentation',
        caption: 'Joined by fellow student union leaders during the formal presentation of his appointment letter.',
        category: 'Governance',
        filterGroup: 'Campus & Leadership',
        objectPosition: 'object-top',
      },
      {
        id: 'formal-waistcoat-briefcase',
        src: '/assets/aistudio/37fe61ea-8cfb-4a6d-aa8d-9f981eb6f698_35f94489.jpeg',
        alt: 'Ifa Olokun in blue dress shirt, black waistcoat, tie, and leather briefcase outside the Faculty of Law',
        title: 'Executive Presence on Campus',
        caption: 'Balancing academic discipline, business education, and student representation.',
        category: 'Student Leadership',
        filterGroup: 'Campus & Leadership',
        objectPosition: 'object-top',
      },
      {
        id: 'focus-cap-smile',
        src: '/assets/aistudio/832fa492-48eb-48b1-b6ae-636e4afb2837_fed5bf79.jpeg',
        alt: 'Ifa Olokun laughing in white kaftan, blue Focus cap, and FUL student ID lanyard with Lokoja hills behind',
        title: 'Focused on Purpose',
        caption: 'Warmth, optimism, and tireless energy across the Federal University Lokoja campus.',
        category: 'Campus Life',
        filterGroup: 'Campus & Leadership',
        objectPosition: 'object-top',
      },
      {
        id: 'royal-purple-closeup',
        src: '/assets/aistudio/8bbf373b-ac8e-4349-bdd2-7520dac0a2cd_b199556a.jpeg',
        alt: 'Ifa Olokun smiling in royal purple lace traditional attire, striped fila cap, and university ID badge beside a car',
        title: 'Royal Purple Tradition',
        caption: 'Carrying cultural poise into everyday campus leadership and community engagements.',
        category: 'Cultural Style',
        filterGroup: 'Heritage & Spiritual',
        objectPosition: 'object-top',
      },
      {
        id: 'emerald-faculty-full',
        src: '/assets/aistudio/d0e63b49-e938-49a0-8add-934b686fbc1f_5d7a509c.jpeg',
        alt: 'Full-length portrait of Ifa Olokun in emerald green native wear beside a black sedan outside Faculty of Education',
        title: 'Faculty of Education Full Frame',
        caption: 'Entrepreneur and Business Education scholar rooted in community pride.',
        category: 'Heritage & Campus',
        filterGroup: 'Heritage & Spiritual',
        objectPosition: 'object-top',
      },
      {
        id: 'cream-embroidered-native',
        src: '/assets/aistudio/9582ab96-c166-48c2-ac90-d56bb70931ec_9646f66a.jpeg',
        alt: 'Ifa Olokun wearing cream native attire with black embroidered motif walking on campus among students',
        title: 'Among Fellow Students',
        caption: 'Accessible leadership grounded in daily connection with students across campus.',
        category: 'Campus Life',
        filterGroup: 'Campus & Leadership',
        objectPosition: 'object-top',
      },
      {
        id: 'orange-floral-campus',
        src: '/assets/aistudio/71ea837c-a977-4c5c-b804-eb3b3fa1f4a8_620808a9.jpeg',
        alt: 'Ifa Olokun in terracotta orange floral shirt, linen trousers, yellow sandals, and campus ID badge',
        title: 'Signature Campus Style',
        caption: 'Confident, approachable fashion reflecting the King of Lifestyle identity.',
        category: 'Campus Style',
        filterGroup: 'Campus & Leadership',
        objectPosition: 'object-top',
      },
      {
        id: 'pinstripe-campus-smile',
        src: '/assets/aistudio/0364ee8a-b81e-469c-ae93-f825c87cc2cd_89b868d2.jpeg',
        alt: 'Ifa Olokun smiling outdoors in a white and burgundy pinstripe two-piece outfit holding car keys',
        title: 'Entrepreneurs in Motion',
        caption: 'Moving effortlessly between business operations, hospitality, and campus life.',
        category: 'Lifestyle & Style',
        filterGroup: 'Lifestyle & Travel',
        objectPosition: 'object-top',
      },
      {
        id: 'royal-purple-full',
        src: '/assets/aistudio/dbbe25ef-517b-4696-8806-9c5640124edf_5728af83.jpeg',
        alt: 'Full-length portrait of Ifa Olokun in purple lace traditional attire and sunglasses standing by a silver sedan',
        title: 'Composure & Craft',
        caption: 'Traditional tailoring paired with effortless confidence outside lecture halls.',
        category: 'Heritage & Style',
        filterGroup: 'Heritage & Spiritual',
        objectPosition: 'object-top',
      },
      {
        id: 'white-kaftan-justice-close',
        src: '/assets/aistudio/1b1201c7-c0bb-4f38-9290-fa272a0b8780_86e1fefb.jpeg',
        alt: 'Ifa Olokun in white traditional attire, white cap, and green ID card standing before the Justice statue',
        title: 'Before the Scales of Justice',
        caption: 'Standing firm against student harassment and advocating for peaceful resolution.',
        category: 'Student Advocacy',
        filterGroup: 'Campus & Leadership',
        objectPosition: 'object-top',
      },
      {
        id: 'white-kaftan-justice-full',
        src: '/assets/aistudio/568aa5ac-458e-4ee5-9150-4ffc380ccaba_76ef5cc6.jpeg',
        alt: 'Full-length view of Ifa Olokun in white traditional outfit beneath Lady Justice outside the Faculty of Law',
        title: 'Advocate for Fairness',
        caption: 'A calm, dependable presence dedicated to protecting student dignity.',
        category: 'Student Advocacy',
        filterGroup: 'Campus & Leadership',
        objectPosition: 'object-top',
      },
      {
        id: 'plaid-field-event',
        src: '/assets/aistudio/8d7b19ea-1002-412b-822a-b5fe3511fbb9_f6cf4f3e.jpeg',
        alt: 'Ifa Olokun in blue plaid jacket, red plaid trousers, and beaded IFA pendant on an open event field',
        title: 'Outdoors & Community Events',
        caption: 'Connecting directly with youth and patrons across lively campus and city gatherings.',
        category: 'Events & Lifestyle',
        filterGroup: 'Lifestyle & Travel',
        objectPosition: 'object-top',
      },
      {
        id: 'iyanifa-plaid-smile',
        src: '/assets/aistudio/9880fd78-763a-4d86-bb85-f253c0b9e36f_e222ad3e.jpeg',
        alt: 'Ifa Olokun smiling in blue plaid Diesel jacket with beaded IYANIFA pendant holding water and mini fan',
        title: 'Joy in Every Season',
        caption: 'Authentic charisma and easygoing warmth with everyone he meets.',
        category: 'Lifestyle',
        filterGroup: 'Lifestyle & Travel',
        objectPosition: 'object-top',
      },
      {
        id: 'tetfund-steps-casual',
        src: '/assets/aistudio/69071423-b40f-4044-b597-abaa79fce764_63811c7b.jpeg',
        alt: 'Ifa Olokun in light blue long-sleeve shirt and black studded trousers standing on campus steps',
        title: 'Everyday Scholar',
        caption: 'Casual poise on the steps of the Federal University Lokoja academic block.',
        category: 'Campus Life',
        filterGroup: 'Campus & Leadership',
        objectPosition: 'object-top',
      },
      {
        id: 'tetfund-block-smile',
        src: '/assets/aistudio/d2b411b0-12f8-41cc-86a3-070465c7acde_f7e09a17.jpeg',
        alt: 'Ifa Olokun smiling in light blue long-sleeve top and backward cream cap outside the TETFund building',
        title: 'Light & Resilience',
        caption: 'Unwavering positivity built through years of perseverance and service.',
        category: 'Campus Life',
        filterGroup: 'Campus & Leadership',
        objectPosition: 'object-top',
      },
      {
        id: 'royal-blue-agbada',
        src: '/assets/aistudio/579b6f21-4696-47de-9c47-2d7326bb67f7_f0c9f06e.jpeg',
        alt: 'Ifa Olokun wearing blue floral agbada with white beaded cap and staff',
        title: 'Cultural & Spiritual Elegance',
        caption: 'Blending traditional dignity with modern connection across Lokoja and beyond.',
        category: 'Spiritual Leadership',
        filterGroup: 'Heritage & Spiritual',
        objectPosition: 'object-top',
      },
      {
        id: 'lounge-denim',
        src: '/assets/aistudio/71e4dbcc-e7b3-473d-87b7-c1f9c427b5f4_e7a5098e.jpeg',
        alt: 'Ifa Olokun seated on a tufted cream sofa wearing denim outfit and boots',
        title: 'Relaxation Lounge Moments',
        caption: 'Warm hospitality and contemporary style inside the relaxation hub.',
        category: 'Lounge Lifestyle',
        filterGroup: 'Hospitality & Lounge',
        objectPosition: 'object-top',
      },
      {
        id: 'beach-horseback',
        src: '/assets/aistudio/20efae0a-8e04-40e3-995e-17b6c8f86645_1be6853b.jpeg',
        alt: 'Ifa Olokun on horseback along the coast wearing white jersey and green beaded chain',
        title: 'Coastal Lifestyle & Leisure',
        caption: 'Capturing joy, balance, and freedom beyond a busy entrepreneurial schedule.',
        category: 'Lifestyle & Leisure',
        filterGroup: 'Lifestyle & Travel',
        objectPosition: 'object-top',
      },
      {
        id: 'airport-departure',
        src: '/assets/aistudio/3c53f547-3306-4132-bb91-4d23a00bee76_cec53b59.jpeg',
        alt: 'Ifa Olokun smiling with luggage trolley inside international airport terminal',
        title: 'International Travel & Connections',
        caption: 'Expanding networks, inspiration, and opportunities across borders.',
        category: 'Travel & Networking',
        filterGroup: 'Lifestyle & Travel',
        objectPosition: 'object-top',
      },
      {
        id: 'waterfront-portrait',
        src: '/assets/aistudio/103458c1-a4ea-4571-b1ba-6dd618255dd6_9ad351fd.jpeg',
        alt: 'Ifa Olokun seated by the waterfront in all-white traditional attire',
        title: 'Waterfront Heritage Portrait',
        caption: 'Adeleye Dele Tanimola (Ifa Olokun) grounded in culture, clarity, and composure.',
        category: 'Spiritual & Heritage',
        filterGroup: 'Heritage & Spiritual',
        objectPosition: 'object-top',
      },
      {
        id: 'standing-heritage',
        src: '/assets/aistudio/153945d2-d746-4c62-9e88-03adf3920260_b495f92a.jpeg',
        alt: 'Ifa Olokun standing in white traditional attire holding staff and beaded whisk',
        title: 'Presence & Leadership',
        caption: 'Carrying forward a legacy of peace, humility, and community advocacy.',
        category: 'Leadership',
        filterGroup: 'Heritage & Spiritual',
        objectPosition: 'object-top',
      },
      {
        id: 'hospitality-platter',
        src: '/assets/aistudio/47c2d5b3-f01f-44b1-b4b5-04ef169db68f_cf0ff1db.jpeg',
        alt: 'Grilled spiced fish platter with golden fries and fresh garnish',
        title: 'Amsterdam Lounge Dining',
        caption: 'Signature grilled fish and sides served to guests unwinding in style.',
        category: 'Business & Hospitality',
        filterGroup: 'Hospitality & Lounge',
        objectPosition: 'object-center',
      },
      {
        id: 'lounge-red',
        src: '/assets/aistudio/3721ee3e-884d-45d5-b42d-fb1cd96c198c_d18a131b.jpeg',
        alt: 'Ifa Olokun smiling in a red outfit seated on a leather lounge booth',
        title: 'Entertainment & Nightlife Host',
        caption: 'Curating vibrant social experiences as the King of Lifestyle and Nightlife.',
        category: 'Entertainment & Nightlife',
        filterGroup: 'Hospitality & Lounge',
        objectPosition: 'object-top',
      },
    ],
  },
  contact: {
    heading: 'Connect With Adeleye Dele Tanimola',
    subheading:
      'For bookings and reservations, you can contact his management on 08132950090. Reach out also for hospitality inquiries, Olokun Mass Carnival partnerships, CIA humanitarian support, or student advocacy.',
    emailPlaceholder: 'adeleyed08@gmail.com',
    phonePlaceholder: '08132950090',
    managementPhone: '08132950090',
    managementWhatsapp: 'https://wa.me/2348132950090',
    bookingsLabel: 'For bookings and reservations, you can contact his management on:',
    location: 'Lokoja, Kogi State · Nigeria',
    socials: [
      {
        platform: 'WhatsApp (Management)',
        handlePlaceholder: '08132950090',
        urlPlaceholder: 'https://wa.me/2348132950090',
      },
      {
        platform: 'TikTok',
        handlePlaceholder: '@ifaolokun10',
        urlPlaceholder: 'https://www.tiktok.com/@ifaolokun10',
      },
      {
        // TODO: Add exact Facebook profile URL when provided
        platform: 'Facebook',
        handlePlaceholder: 'Dele Adeleye',
        urlPlaceholder: '#contact',
      },
      {
        // TODO: Replace handle and URL with live Instagram profile link
        platform: 'Instagram',
        handlePlaceholder: '@ifaolokun',
        urlPlaceholder: '#contact',
      },
      {
        // TODO: Replace handle and URL with live X (Twitter) profile link
        platform: 'X (Twitter)',
        handlePlaceholder: '@vdm_of_ful_001',
        urlPlaceholder: '#contact',
      },
    ],
  },
  footer: {
    endingName: 'IFA OLOKUN OF FUL VDM OF FUL 001',
    tagline:
      'Businessman · Philanthropist · Spiritual Leader · Entertainment Executive · Youth & Student Advocate',
  },
};
