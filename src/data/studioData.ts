export interface ProjectItem {
  id: string;
  title: string;
  category: 'Living' | 'Bedroom' | 'Kitchen' | 'Office';
  location: string;
  area: string;
  year: string;
  image: string;
  description: string;
  materials: string[];
  spanClass: string;
}

export interface ServiceItem {
  index: string;
  title: string;
  category: string;
  description: string;
  deliverables: string;
  iconName: 'Home' | 'Building2' | 'ChefHat' | 'BedDouble' | 'LampCeiling' | 'Armchair';
}

export interface ProcessStep {
  step: string;
  title: string;
  duration: string;
  summary: string;
  deliverable: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  location: string;
  projectType: string;
  quote: string;
  outcome: string;
  rating: number;
}

export interface PricingTier {
  id: string;
  name: string;
  subtitle: string;
  price: string;
  unit: string;
  featured?: boolean;
  description: string;
  features: string[];
}

export const IMAGES = {
  heroLiving: '/src/assets/images/hero_luxury_living_1796907216818.jpg',
  atelierOffice: '/src/assets/images/atelier_executive_office_1796907217464.jpg',
  marbleKitchen: '/src/assets/images/project_marble_kitchen_1796907216302.jpg',
  masterBedroom: '/src/assets/images/project_master_bedroom_1796907216575.jpg',
  transformBefore: '/src/assets/images/transform_before_salon_1796907219801.jpg',
  transformAfter: '/src/assets/images/transform_after_salon_1796907217273.jpg',
} as const;

export const SERVICES: ServiceItem[] = [
  {
    index: '01.',
    title: 'Residential Architecture',
    category: 'Private Residences',
    description:
      'Complete spatial reimagining for penthouses, townhouses, and coastal villas with bespoke millwork and natural stone.',
    deliverables: 'Spatial planning · Custom joinery · Full FF&E curation',
    iconName: 'Home',
  },
  {
    index: '02.',
    title: 'Commercial Sanctuaries',
    category: 'Hospitality & Flagships',
    description:
      'Atmospheric lounges, private members’ clubs, boutique hotels, and executive headquarters designed for quiet distinction.',
    deliverables: 'Brand spatial identity · Acoustic zoning · Turnkey build',
    iconName: 'Building2',
  },
  {
    index: '03.',
    title: 'Bespoke Kitchens',
    category: 'Culinary Architecture',
    description:
      'Sculptural bookmatched marble islands, concealed Gaggenau integration, and hand-fluted walnut cabinetry crafted to order.',
    deliverables: 'Stone selection · Brushed brass hardware · Ergonomic flow',
    iconName: 'ChefHat',
  },
  {
    index: '04.',
    title: 'Private Suites & Bedrooms',
    category: 'Restorative Retreats',
    description:
      'Tailored upholstered headboards, acoustic silk drapery, and layered warm lighting calibrated for serene restoration.',
    deliverables: 'Custom textiles · Walk-in dressing rooms · En-suite spa',
    iconName: 'BedDouble',
  },
  {
    index: '05.',
    title: 'Architectural Lighting',
    category: 'Luminous Choreography',
    description:
      'Commissioned champagne-brass chandeliers, concealed architectural coves, and circadian dimming scenes from dusk to dawn.',
    deliverables: 'Photometric layouts · Bespoke luminaires · Smart scenes',
    iconName: 'LampCeiling',
  },
  {
    index: '06.',
    title: 'Custom Furniture & Art',
    category: 'Atelier Editions',
    description:
      'One-of-one travertine tables, curved Italian boucle seating, and museum-grade art placement sourced globally.',
    deliverables: 'Artisan upholstery · Brass casting · Gallery curation',
    iconName: 'Armchair',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'palazzo-aurelia',
    title: 'Palazzo Aurelia Penthouse',
    category: 'Living',
    location: 'Milan, Italy',
    area: '480 sqm',
    year: '2025',
    image: IMAGES.heroLiving,
    description:
      'A double-height sky residence anchored by curved ivory boucle seating, emerald velvet armchairs, and a bespoke brushed champagne-gold ribbon chandelier framing sunset skyline views.',
    materials: ['Honed Roman Travertine', 'Emerald Mohair Velvet', 'Smoked European Oak', 'Brushed Champagne Brass'],
    spanClass: 'md:col-span-2 md:row-span-2',
  },
  {
    id: 'belgravia-kitchen',
    title: 'Belgravia Culinary Atelier',
    category: 'Kitchen',
    location: 'London, UK',
    area: '115 sqm',
    year: '2025',
    image: IMAGES.marbleKitchen,
    description:
      'Monolithic bookmatched Calacatta Gold marble waterfall island paired with fluted dark walnut tall cabinetry and brushed rose-gold architectural linear lighting.',
    materials: ['Calacatta Gold Marble', 'Fluted American Walnut', 'Brushed Rose Gold', 'Nero Marquina Slate'],
    spanClass: 'md:col-span-1 md:row-span-1',
  },
  {
    id: 'como-suite',
    title: 'Villa Serene Master Suite',
    category: 'Bedroom',
    location: 'Lake Como, Italy',
    area: '140 sqm',
    year: '2024',
    image: IMAGES.masterBedroom,
    description:
      'Sun-drenched sanctuary featuring a brass-inlaid ivory Belgian linen headboard, sculptural rose-gold wall sconces, and floor-to-ceiling sheer silk drapery.',
    materials: ['Belgian Raw Linen', 'Unlacquered Brass Inlay', 'Hand-Knotted Wool', 'Sheer Mulberry Silk'],
    spanClass: 'md:col-span-1 md:row-span-1',
  },
  {
    id: 'fondazione-study',
    title: 'Fondazione Vance Private Study',
    category: 'Office',
    location: 'Zurich, Switzerland',
    area: '210 sqm',
    year: '2025',
    image: IMAGES.atelierOffice,
    description:
      'An intimate architectural study clad in full-height smoked walnut millwork with illuminated ceramic niches and a cantilevered travertine executive desk.',
    materials: ['Smoked Walnut Millwork', 'Saddle Tan Leather', 'Cast Bronze & Brass', 'Vein-Cut Travertine'],
    spanClass: 'md:col-span-1 md:row-span-2',
  },
  {
    id: 'mayfair-salon',
    title: 'Mayfair Arched Salon',
    category: 'Living',
    location: 'Mayfair, London',
    area: '360 sqm',
    year: '2024',
    image: IMAGES.transformAfter,
    description:
      'Full heritage restoration converting a raw Victorian shell into a luminous contemporary drawing room with emerald velvet seating and a carved travertine hearth.',
    materials: ['Herringbone French Oak', 'Deep Emerald Velvet', 'Carved Travertine', 'Champagne Gold Steel'],
    spanClass: 'md:col-span-2 md:row-span-1',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: '01',
    title: 'Consult',
    duration: 'Weeks 1–2',
    summary:
      'Private site walkthrough, lifestyle choreography brief, structural feasibility review, and investment alignment.',
    deliverable: 'Architectural Brief & Budget Matrix',
  },
  {
    step: '02',
    title: 'Concept',
    duration: 'Weeks 3–5',
    summary:
      'Spatial narrative creation, physical material mood boards of stone, timber, brass, and bespoke textile swatches.',
    deliverable: 'Tactile Material Box & Spatial Story',
  },
  {
    step: '03',
    title: 'Design',
    duration: 'Weeks 6–10',
    summary:
      'Photorealistic 3D lighting studies, millimeter-accurate joinery drawings, and custom furniture commissioning.',
    deliverable: 'Full CAD Set & Lighting Schedule',
  },
  {
    step: '04',
    title: 'Build',
    duration: 'Months 3–7',
    summary:
      'White-glove site supervision, master craftsman coordination, stone fabrication checks, and MEP integration.',
    deliverable: 'Weekly Curated Progress Dossiers',
  },
  {
    step: '05',
    title: 'Handover',
    duration: 'Final Week',
    summary:
      'Art hanging, floral & scent styling, smart lighting scene calibration, and private keys presentation.',
    deliverable: 'Turnkey Residence & Care Manual',
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 't1',
    name: 'Elena & Lorenzo Bellini',
    role: 'Private Art Collectors',
    location: 'Milan Penthouse',
    projectType: 'Full Residence · 480 sqm',
    quote:
      'Before Casa Nova, our double-height living room felt cavernous and cold. Their team balanced warm herringbone oak, bespoke brass lighting, and acoustic silk drapery so effortlessly that every evening feels like stepping into a private gallery.',
    outcome: 'Delivered 2 weeks ahead of schedule with 100% custom Italian joinery.',
    rating: 5,
  },
  {
    id: 't2',
    name: 'Alistair & Claire Montgomery',
    role: 'Managing Partner, Heritage Capital',
    location: 'Mayfair Townhouse',
    projectType: 'Historic Restoration · 360 sqm',
    quote:
      'We handed Casa Nova an empty concrete and plaster shell with strict conservation rules. Within six months, they transformed it into an extraordinary emerald-and-travertine salon that honored the arched architecture while feeling unmistakably modern.',
    outcome: 'Property valuation increased by 34% post-completion.',
    rating: 5,
  },
  {
    id: 't3',
    name: 'Sophia Al-Mansoor',
    role: 'Founder, Maison Lumière',
    location: 'Belgravia Flagship & Residence',
    projectType: 'Kitchen & Executive Study',
    quote:
      'Their command of natural light and stone veining is unmatched. Watching the bookmatched Calacatta Gold island come together under rose-gold linear illumination was pure theater—yet every drawer works with quiet Swiss precision.',
    outcome: 'Featured in Architectural Digest Europe Autumn Issue.',
    rating: 5,
  },
];

export const STATS = [
  { label: 'Projects Completed', value: 184, suffix: '+', detail: 'Across Europe & Middle East' },
  { label: 'Happy Clients', value: 148, suffix: '+', detail: '96% repeat & referral rate' },
  { label: 'Design Awards', value: 28, suffix: '', detail: 'International architecture honors' },
  { label: 'Years of Craft', value: 14, suffix: '', detail: 'Est. 2012 · Milan & London' },
];

export const PACKAGES: PricingTier[] = [
  {
    id: 'essential',
    name: 'Essential',
    subtitle: 'Single-Room Curation',
    price: '$18,500',
    unit: 'starting per suite',
    description:
      'Ideal for discerning homeowners seeking transformative styling, lighting, and custom furniture curation for a signature room.',
    features: [
      'Spatial layout & furniture circulation plan',
      'Curated physical material & fabric palette box',
      'Photorealistic 3D architectural mood renders',
      'Lighting fixture & art placement specification',
      'Trade-exclusive procurement & installation',
    ],
  },
  {
    id: 'premium',
    name: 'Premium',
    subtitle: 'Full Architectural Interior',
    price: '$48,000',
    unit: 'starting per residence',
    featured: true,
    description:
      'Our signature end-to-end residential commission covering architectural joinery, stone selection, lighting scenes, and turnkey build.',
    features: [
      'Complete architectural space & MEP redesign',
      'Bespoke kitchen & fluted walnut millwork CAD',
      'Stone quarry slab selection & brass detailing',
      'Dedicated senior architect site supervision',
      'Custom furniture fabrication & white-glove styling',
    ],
  },
  {
    id: 'royal',
    name: 'Royal',
    subtitle: 'Bespoke Villa & Estate',
    price: 'Custom',
    unit: 'private retainer',
    description:
      'Unrestricted creative direction for flagship penthouses, private estates, and luxury hospitality spaces with one-of-one artisan editions.',
    features: [
      'Principal-led architectural & interior direction',
      'Commissioned Murano glass & cast brass pieces',
      'Private art advisory & museum framing curation',
      'Smart home circadian & acoustic engineering',
      'On-site international artisan team through handover',
    ],
  },
];
