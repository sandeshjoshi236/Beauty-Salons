export type ServiceCategory =
  | 'All Rituals'
  | 'Hair Architecture'
  | 'Bespoke Color'
  | 'Scalp & Botanical'
  | 'Bridal & Editorial';

export interface SalonService {
  id: string;
  number: string;
  name: string;
  category: Exclude<ServiceCategory, 'All Rituals'>;
  duration: string;
  price: string;
  numericPrice: number;
  description: string;
}

export interface MasterStylist {
  id: string;
  name: string;
  role: string;
  experience: string;
  cities: string;
  image: string;
  bio: string;
  specialties: string[];
}

export interface SeniorArtisan {
  id: string;
  name: string;
  role: string;
  specialty: string;
  tenure: string;
}

export interface TransformationCase {
  id: string;
  index: string;
  title: string;
  stylist: string;
  duration: string;
  assessment: string;
  ritual: string;
  outcome: string;
}

export interface ClientTestimonial {
  id: string;
  quote: string;
  clientName: string;
  clientDetail: string;
  service: string;
}

export interface JournalPost {
  id: string;
  type: 'photo' | 'editorial';
  image?: string;
  imagePosition?: string;
  kicker: string;
  title: string;
  caption: string;
  date: string;
  linkedServiceId?: string;
}

export const SALON_CONTACT = {
  brand: 'Maison Lumière',
  tagline: 'Haute Coiffure & Botanical Aesthetics',
  addressLine1: '18 Mount Street, Mayfair',
  addressLine2: 'London W1K 2TH, United Kingdom',
  phoneDisplay: '+44 20 7946 0821',
  whatsappNumber: '442079460821',
  email: 'concierge@maisonlumiere.co.uk',
  instagramHandle: '@maisonlumiere.mayfair',
  coordinates: {lat: 51.5094, lng: -0.1508},
  hours: [
    {days: 'Tuesday – Friday', time: '09:30 – 20:00'},
    {days: 'Saturday', time: '09:00 – 18:30'},
    {days: 'Sunday', time: '11:00 – 17:00'},
    {days: 'Monday', time: 'Private Suite by Request'},
  ],
};

export const HERO_IMAGE = '/src/assets/images/hero_salon_interior_1797600622098.jpg';
export const ABOUT_IMAGE = '/src/assets/images/about_salon_atelier_1797600622180.jpg';
export const BEFORE_IMAGE = '/src/assets/images/transformation_before_hair_1797600624168.jpg';
export const AFTER_IMAGE = '/src/assets/images/transformation_after_hair_1797600624005.jpg';

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  'All Rituals',
  'Hair Architecture',
  'Bespoke Color',
  'Scalp & Botanical',
  'Bridal & Editorial',
];

export const SALON_SERVICES: SalonService[] = [
  {
    id: 'couture-cut',
    number: '01',
    name: 'Couture Architectural Cut & Blowout',
    category: 'Hair Architecture',
    duration: '75 min',
    price: '£165',
    numericPrice: 165,
    description:
      'Bespoke dry-and-wet structural shaping tailored to bone geometry, followed by a warm camellia silk blowout.',
  },
  {
    id: 'director-cut',
    number: '02',
    name: 'Creative Director Restyle with Camille',
    category: 'Hair Architecture',
    duration: '90 min',
    price: '£240',
    numericPrice: 240,
    description:
      'Comprehensive image consultation, silhouette transformation, and signature finishing ritual with our Creative Director.',
  },
  {
    id: 'silk-blowout',
    number: '03',
    name: 'Mayfair Signature Blowout & Gloss',
    category: 'Hair Architecture',
    duration: '60 min',
    price: '£95',
    numericPrice: 95,
    description:
      'Luminous round-brush volume or sleek Parisian wave styling paired with a light-reflecting botanical mist.',
  },
  {
    id: 'champagne-balayage',
    number: '04',
    name: 'Lived-In Champagne Balayage',
    category: 'Bespoke Color',
    duration: '180 min',
    price: '£340',
    numericPrice: 340,
    description:
      'Hand-painted sun-lit ribbons calibrated to your skin undertone, finished with lipid bond-building and translucent pearl glaze.',
  },
  {
    id: 'pigment-alchemy',
    number: '05',
    name: 'Full Spectrum Botanical Color & Gloss',
    category: 'Bespoke Color',
    duration: '135 min',
    price: '£220',
    numericPrice: 220,
    description:
      'Ammonia-free micro-pigment formulation enriched with cold-pressed argan and chamomile for rich, multidimensional mirror shine.',
  },
  {
    id: 'corrective-atelier',
    number: '06',
    name: 'Bespoke Tone Correction & Reconstruction',
    category: 'Bespoke Color',
    duration: '210 min',
    price: '£410',
    numericPrice: 410,
    description:
      'Multi-stage tonal calibration and disulfide bond repair designed to restore integrity and balanced brilliance.',
  },
  {
    id: 'head-spa',
    number: '07',
    name: 'L’Élixir Microscopic Scalp Sanctuary',
    category: 'Scalp & Botanical',
    duration: '75 min',
    price: '£185',
    numericPrice: 185,
    description:
      'Japanese mist hydro-therapy, rosemary-cedarwood lymphatic massage, and warm botanical oil infusion in a private suite.',
  },
  {
    id: 'silk-keratin',
    number: '08',
    name: 'Cashmere Amino Smoothing Infusion',
    category: 'Scalp & Botanical',
    duration: '150 min',
    price: '£310',
    numericPrice: 310,
    description:
      'Formaldehyde-free silk protein treatment that tames frizz for up to 14 weeks while preserving natural movement.',
  },
  {
    id: 'caviar-repair',
    number: '09',
    name: 'Deep Lipid & Peptide Restoration',
    category: 'Scalp & Botanical',
    duration: '45 min',
    price: '£120',
    numericPrice: 120,
    description:
      'Intensive thermal-steamed amino masque that seals split cuticles and restores elasticity to sensitized strands.',
  },
  {
    id: 'bridal-atelier',
    number: '10',
    name: 'Bridal Couture Trial & Ceremony Suite',
    category: 'Bridal & Editorial',
    duration: '180 min',
    price: '£580',
    numericPrice: 580,
    description:
      'Private bridal trial in our Mount Street suite plus ceremony-morning architectural styling and veil placement.',
  },
  {
    id: 'red-carpet',
    number: '11',
    name: 'Gala & Red Carpet Hair Sculpture',
    category: 'Bridal & Editorial',
    duration: '75 min',
    price: '£175',
    numericPrice: 175,
    description:
      'Architectural chignons, Hollywood waves, and editorial silhouettes crafted for black-tie evenings and press appearances.',
  },
];

export const MASTER_STYLISTS: MasterStylist[] = [
  {
    id: 'camille-laurent',
    name: 'Camille Laurent',
    role: 'Creative Director & Master Architect',
    experience: '16 Years Experience',
    cities: 'Paris · London',
    image: '/src/assets/images/stylist_director_camille_1797600623429.jpg',
    bio: 'Trained along Rue Saint-Honoré before founding Maison Lumière in Mayfair, Camille approaches hair as living couture—balancing effortless Parisian movement with razor-sharp structural precision.',
    specialties: ['Architectural Dry Cutting', 'Bridal Silhouettes', 'Editorial Direction'],
  },
  {
    id: 'julian-vance',
    name: 'Julian Vance',
    role: 'Principal Colorist & Pigment Alchemist',
    experience: '14 Years Experience',
    cities: 'Milan · London',
    image: '/src/assets/images/stylist_director_julian_1797600623745.jpg',
    bio: 'Renowned across European fashion weeks for his candlelit blondes and luminous brunettes, Julian formulates custom low-alkaline botanical glazes that grow out seamlessly over months.',
    specialties: ['Champagne Balayage', 'Tone Correction', 'Translucent Glossing'],
  },
];

export const SENIOR_ARTISANS: SeniorArtisan[] = [
  {
    id: 'clara-moreau',
    name: 'Clara Moreau',
    role: 'Senior Stylist',
    specialty: 'Effortless French bobs & textured layering',
    tenure: '9 Years · Lyon & London',
  },
  {
    id: 'matteo-conti',
    name: 'Matteo Conti',
    role: 'Senior Color Specialist',
    specialty: 'Dimensional espresso & caramel ribboning',
    tenure: '8 Years · Milan & London',
  },
  {
    id: 'elena-rostova',
    name: 'Elena Rostova',
    role: 'Holistic Scalp Therapist',
    specialty: 'Microscopic scalp rituals & lymphatic therapy',
    tenure: '11 Years · Zurich & London',
  },
  {
    id: 'soren-lindqvist',
    name: 'Soren Lindqvist',
    role: 'Editorial & Bridal Stylist',
    specialty: 'Sculptural updos & gala finishing',
    tenure: '7 Years · Stockholm & London',
  },
];

export const TRANSFORMATION_CASES: TransformationCase[] = [
  {
    id: 'champagne-silk',
    index: '01',
    title: 'Champagne Honey Balayage & Silk Gloss',
    stylist: 'Julian Vance & Camille Laurent',
    duration: '3.5 Hours',
    assessment:
      'Oxidized mid-lengths, uneven warm bands, and dehydrated cuticle structure from prior box-dye layering.',
    ritual:
      'Micro-woven hand-painted clay lightener, lipid bond-builder bath, neutral pearl-champagne gloss, and internal weight removal.',
    outcome:
      'Multi-tonal sunlit movement with seamless root melt and glass-like reflection lasting 14–16 weeks between visits.',
  },
  {
    id: 'paris-silhouette',
    index: '02',
    title: 'Architectural Collarbone Cut & Botanical Sheen',
    stylist: 'Camille Laurent',
    duration: '90 Minutes',
    assessment:
      'Heavy, unshaped perimeter lacking collarbone framing and natural crown lift.',
    ritual:
      'Dry structural point-cutting aligned to jawline angles, followed by camellia oil steam and Parisian round-brush polish.',
    outcome:
      'Airy, self-styling shape that falls cleanly into place without heavy daily heat tools.',
  },
  {
    id: 'botanical-rehab',
    index: '03',
    title: 'Cashmere Amino Reconstruction & Tone Balance',
    stylist: 'Elena Rostova & Matteo Conti',
    duration: '2.5 Hours',
    assessment:
      'Porous, frizz-prone lengths with mineral buildup and dull, flat pigment.',
    ritual:
      'Chelation mist, microscopic scalp oxygenation, formaldehyde-free amino smoothing, and cool-beige acidic toner.',
    outcome:
      'Supple fiber elasticity restored with 80% reduction in humidity frizz and satin-smooth finish.',
  },
];

export const TESTIMONIALS: ClientTestimonial[] = [
  {
    id: 't1',
    quote:
      'After years of over-processed highlights leaving my hair brittle, Julian mapped out a three-hour botanical correction. Four months later, the grow-out still looks intentional and my strands feel like raw silk.',
    clientName: 'Lady Genevieve Beaumont',
    clientDetail: 'Art Advisor · Belgravia, London',
    service: 'Lived-In Champagne Balayage',
  },
  {
    id: 't2',
    quote:
      'Camille listens with the patience of a couturier. She reshaped my heavy length into an architectural cut that dries effortlessly in ten minutes—something no salon in Paris or New York ever achieved for me.',
    clientName: 'Dr. Nadia Al-Mansoor',
    clientDetail: 'Consultant Dermatologist · Harley Street',
    service: 'Creative Director Restyle',
  },
  {
    id: 't3',
    quote:
      'The private scalp sanctuary suite is pure stillness in the middle of Mayfair. Following my wedding trial and morning styling, every single guest asked who created such calm, luminous hair.',
    clientName: 'Charlotte Kensington',
    clientDetail: 'Architectural Editor · Chelsea',
    service: 'Bridal Couture Suite',
  },
];

export const JOURNAL_POSTS: JournalPost[] = [
  {
    id: 'ig-1',
    type: 'photo',
    image: HERO_IMAGE,
    imagePosition: 'object-center',
    kicker: 'Mount Street Sanctuary',
    title: 'Morning Light Across Travertine & Brass',
    caption:
      'Every appointment begins in unhurried quiet—warm limestone, filtered Mayfair daylight, and freshly brewed white peony tea before a single scissor is lifted.',
    date: 'December 2026',
    linkedServiceId: 'couture-cut',
  },
  {
    id: 'ig-2',
    type: 'editorial',
    kicker: 'Atelier Note 04',
    title: '“True luxury in hair architecture is a silhouette that looks even better three months after you leave the chair.”',
    caption:
      'Camille Laurent’s guiding rule for dry structural cutting: work with natural fall and bone proportion rather than forcing temporary heat symmetry.',
    date: 'Atelier Philosophy',
    linkedServiceId: 'director-cut',
  },
  {
    id: 'ig-3',
    type: 'photo',
    image: AFTER_IMAGE,
    imagePosition: 'object-top',
    kicker: 'Color Alchemy',
    title: 'Candlelit Champagne Waves',
    caption:
      'Formulated with zero ammonia and cold-pressed camellia lipid glaze for translucent reflection from root to tip.',
    date: 'Signature Lookbook',
    linkedServiceId: 'champagne-balayage',
  },
  {
    id: 'ig-4',
    type: 'photo',
    image: ABOUT_IMAGE,
    imagePosition: 'object-center',
    kicker: 'Botanical Apothecary',
    title: 'Huile Céleste & Hydro-Mist Rituals',
    caption:
      'Our bespoke rosemary, neroli, and cedarwood oil infusions are blended fresh each week for our private Head Spa suite.',
    date: 'Scalp Sanctuary',
    linkedServiceId: 'head-spa',
  },
  {
    id: 'ig-5',
    type: 'editorial',
    kicker: 'Seasonal Ritual',
    title: 'Winter Cuticle Shielding: The Silk Amino Protocol',
    caption:
      'Cold London air depletes internal hair lipids. Pair any winter color ritual with our 45-minute thermal peptide infusion to lock in mirror sheen.',
    date: 'Care Guide',
    linkedServiceId: 'caviar-repair',
  },
  {
    id: 'ig-6',
    type: 'photo',
    image: '/src/assets/images/stylist_director_camille_1797600623429.jpg',
    imagePosition: 'object-top',
    kicker: 'Behind the Chair',
    title: 'Private Bridal & Editorial Consultations',
    caption:
      'Intimate one-on-one planning sessions for 2027 brides and gala appearances now open in our upstairs Mayfair salon.',
    date: 'Bridal Atelier',
    linkedServiceId: 'bridal-atelier',
  },
];

export const TIME_SLOTS = ['10:00', '11:30', '13:00', '14:30', '16:00', '17:30'];
