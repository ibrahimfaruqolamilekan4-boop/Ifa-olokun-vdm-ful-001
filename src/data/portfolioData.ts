export type MilestoneEra = 'Early Roots' | 'Education' | 'Ventures & Impact';

export type GalleryFilterGroup =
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
        id: 'blue-agbada',
        src: '/assets/aistudio/579b6f21-4696-47de-9c47-2d7326bb67f7_f0c9f06e.jpeg',
        alt: 'Ifa Olokun in royal blue floral agbada with beaded white cap and staff',
        label: 'Spiritual',
        caption: 'Spiritual Leader & Cultural Presence · Lokoja',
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
    paragraphs: [
      'Born into the family of the late Mr. and Mrs. Adeleye, Olokun learned the value of responsibility and perseverance early in life. After losing his father in the year 2000 at a very young age, he grew up grounded in self-reliance and grit. The passing of his mother in 2020 further strengthened his resolve, reinforcing his belief that lasting success comes only through hard work, determination, and faith.',
      'He began his formal education at Hope Foundation Nursery and Primary School, Ugbe Akoko, before proceeding to Lennon Jubilee High School, Ikare Akoko for his secondary education. He later obtained a National Diploma (ND) in Business Education from Kogi State Polytechnic. Currently running his BSc programme in Business Education at Federal University Lokoja.',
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
    imageSrc: '/assets/aistudio/153945d2-d746-4c62-9e88-03adf3920260_b495f92a.jpeg',
    imageAlt:
      'Adeleye Dele Tanimola (Ifa Olokun) standing outdoors in white traditional attire with staff',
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
    heading: 'Portrait, Hospitality & Lifestyle Gallery',
    intro:
      'Filter by theme and click any photograph to explore the full frame with keyboard and arrow navigation.',
    // Fresh photos not repeated immediately above the fold appear first
    items: [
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
    emailPlaceholder: 'contact@ifaolokun.com',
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
        platform: 'Instagram',
        handlePlaceholder: '@ifaolokun',
        urlPlaceholder: '#contact',
      },
      {
        platform: 'X (Twitter)',
        handlePlaceholder: '@vdm_of_ful_001',
        urlPlaceholder: '#contact',
      },
      {
        platform: 'Facebook',
        handlePlaceholder: 'Adeleye Dele Tanimola (Ifa Olokun)',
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
