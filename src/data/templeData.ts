export interface ServiceItem {
  id: string;
  title: string;
  category: string;
  shortDesc: string;
  fullDesc: string;
  highlights: string[];
  materials: string[];
  imageUrl: string;
}

export interface GalleryProject {
  id: string;
  title: string;
  category: 'construction' | 'pillars' | 'carving' | 'sanctum' | 'restoration';
  categoryLabel: string;
  imageUrl: string;
  location: string;
  stoneType: string;
  scale: string;
  description: string;
  isUserPhoto?: boolean;
}

export interface Testimonial {
  id: string;
  name: string;
  designation: string;
  templeName: string;
  location: string;
  comment: string;
  rating: number;
}

export interface FaqItem {
  question: string;
  answer: string;
  category: string;
}

export const BUILDER_DETAILS = {
  name: 'K. Somasekhar',
  title: 'Master Temple Builder & Traditional Sthapathi',
  experienceYears: 20,
  phone1: '9052031056',
  phone2: '6302525776',
  location: 'Kuppam, Chittoor Dist., Andhra Pradesh - 517425',
  email: 'chandu6302525776@gmail.com',
  workingHours: 'Monday - Sunday: 7:00 AM - 8:30 PM',
  serviceAreas: 'Andhra Pradesh, Tamil Nadu, Karnataka, Telangana & Pan-India',
  whatsappUrl1: 'https://wa.me/919052031056?text=Namaskaram%20Somasekhar%20garu,%20I%20am%20inquiring%20about%20temple%20construction%20and%20stone%20work.',
  whatsappUrl2: 'https://wa.me/916302525776?text=Namaskaram%20Somasekhar%20garu,%20I%20am%20inquiring%20about%20temple%20construction%20and%20stone%20work.',
};

export const SERVICES: ServiceItem[] = [
  {
    id: 'temple-construction',
    title: 'Complete Temple Construction',
    category: 'End-to-End Temple Building',
    shortDesc: 'Turnkey sacred stone temple construction from foundation to Kalasham, conforming strictly to Agama and Silpa Shastra.',
    fullDesc: 'We undertake complete construction of traditional Hindu temples across South India. From soil testing and Shankusthapana (foundation rites) to Garbhagriha, Antarala, Ardhamandapam, Vimana, and Maha Rajagopuram, every stone is cut and interlocked with classical architectural precision.',
    highlights: [
      'Agama Shastra & Vastu compliant orientation and measurement ratios',
      'Monolithic interlocking dry-stone and lime mortar masonry',
      'Garbhagriha, Vimana, and Rajagopuram execution',
      'Complete project coordination up to Maha Kumbhabhishekam'
    ],
    materials: ['Kuppam Grey Granite', 'Krishna Shila (Black Stone)', 'Red & Buff Sandstone'],
    imageUrl: '/assets/aistudio/IMG-20261025-WA0042_a452b2bd.jpg',
  },
  {
    id: 'stone-work',
    title: 'Precision Stone Work & Masonry',
    category: 'Quarry Selection & Dressing',
    shortDesc: 'Sourcing the finest monolithic boulders from Kuppam quarries, expertly cut, dressed, and finished for centuries of durability.',
    fullDesc: 'Kuppam is internationally acclaimed for superior quality granite with unmatched density and weather resistance. We select flawless stone blocks, hand-dress every surface to mirror-smooth or traditional chisel texture, ensuring structural permanence that withstands generations.',
    highlights: [
      'Zero micro-crack stone selection from prime Kuppam quarries',
      'Classical stone moulding (Upapitha, Adhisthana, Prastara)',
      'Fine chiseling, honed, and flamed textures',
      'Weather-resistant, non-porous sacred stone grades'
    ],
    materials: ['Kuppam Imperial Granite', 'Dense Black Dolerite', 'Fine Grain Grey Granite'],
    imageUrl: '/assets/aistudio/IMG-20261025-WA0008_03e90602.jpg',
  },
  {
    id: 'carving-sculpture',
    title: 'Sacred Carving & Sculpture Work',
    category: 'Deity Vigrahas & Reliefs',
    shortDesc: 'Hand-sculpted divine deity idols, Dwarapalakas, ornate door frames, and intricate mythological friezes by master Silpis.',
    fullDesc: 'Carving a sacred murti requires profound devotion, anatomical proportions defined in the Dhyana Shlokas, and flawless chisel control. Our hereditary artisans sculpt divine Vigrahas, Ashta Lakshmi panels, Gaja Lakshmi lintels, and intricate floral creepers with lifelike expression.',
    highlights: [
      'Dhyana Shloka and Tala Mana measurement adherence',
      'Moola Vigrahas, Utsava Vigraha pedestals, and Bali Peetham',
      'Dwarapalakas, Nandi, Garuda, and Ashta Dikpalaka statues',
      'Intricate floral vine arches (Makara Torana) and temple friezes'
    ],
    materials: ['Krishna Shila (Black Granite)', 'Fine Greenish Schist', 'Red Sandstone'],
    imageUrl: '/src/assets/images/stone_carving_sculpture_work_1792943605683.jpg',
  },
  {
    id: 'pillars-mandapam',
    title: 'Pillar & Mandapam Work',
    category: 'Monolithic Columns & Halls',
    shortDesc: 'Carved Yali pillars, Kalyana Mandapams, Mukha Mandapams, and monolithic architectural columns that define temple grandeur.',
    fullDesc: 'The pillar hall is the soul of temple aesthetics. We craft breathtaking monolithic Yali (leogryph) pillars, bracket capitals, musical-tone pillars, and pillared Kalyana Mandapams designed for sacred congregations, festivals, and spiritual serenity.',
    highlights: [
      'Monolithic Yali / Lion rider columns with rolling stone balls',
      'Mukha Mandapam, Ardha Mandapam, and Kalyana Mandapams',
      'Ornate lotus capitals (Potika) and beam lintels (Uttaram)',
      'High load-bearing monolithic structural engineering'
    ],
    materials: ['High-Density Grey Granite', 'Solid Monolithic Stone Blocks'],
    imageUrl: '/public/assets/aistudio/IMG-20261025-WA0005_3a627f0d.jpg',
  },
  {
    id: 'renovation-restoration',
    title: 'Renovation & Jeernodharana Work',
    category: 'Heritage Restoration',
    shortDesc: 'Ancient temple preservation, stone cleaning, structural stabilization, and respectful reconstruction under Agama guidelines.',
    fullDesc: 'Restoring historical and sacred shrines requires gentle reverence and deep knowledge of ancient joinery. We undertake Jeernodharana projects: realigning settled foundations, replacing broken pillars, repointing ancient joints with herbal lime, and cleaning weathered stone without chemical abrasion.',
    highlights: [
      'Jeernodharana rites and canonical preservation rules',
      'Structural strengthening of leaning or fractured stone columns',
      'Precision replication of eroded ancient stone motifs',
      'Gentle non-abrasive biological patina cleaning'
    ],
    materials: ['Matching Heritage Quarry Stone', 'Natural Slaked Lime Mortar'],
    imageUrl: '/assets/aistudio/IMG-20261025-WA0032_cf3a6679.jpg',
  },
  {
    id: 'design-shastra-consulting',
    title: 'Temple Design & Agama Consultation',
    category: 'Architectural Blueprinting',
    shortDesc: 'Complete 2D/3D temple architectural drawings, Vastu orientation, Ayadi calculations, and Sthapathi coordination.',
    fullDesc: 'Before a single chisel touches stone, every axis must align with cosmic energy. We prepare complete architectural elevations, 3D visualizations, Ayadi Shadvarga calculations for auspicious dimensions, and guide temple trust committees step-by-step.',
    highlights: [
      'Ayadi Shadvarga (Aya, Dhana, Rina, Nakshatra, Tithi) calculations',
      '3D photo-realistic renders and stone cutting schedules',
      'Coordination with temple sthapatis and Vedic priests',
      'Material cost and timeline estimation for trust boards'
    ],
    materials: ['CAD & 3D Architectural Blueprints', 'Agama Measurement Charts'],
    imageUrl: '/assets/aistudio/IMG-20261025-WA0022_0f66b45d.jpg',
  },
];

export const GALLERY_PROJECTS: GalleryProject[] = [
  {
    id: 'proj-1',
    title: 'Monolithic Granite Yali Pillar Hall',
    category: 'pillars',
    categoryLabel: 'Pillars & Mandapam',
    imageUrl: '/assets/aistudio/IMG-20261025-WA0005_3a627f0d.jpg',
    location: 'Kuppam Workshop & Temple Project',
    stoneType: 'Monolithic High-Density Granite',
    scale: '11 Ft Monolithic Columns',
    description: 'Masterwork carved Yali (Vyala) guardian lion pillars featuring an elephant subordinate motif and intricate multi-tier bracket capitals. Carved by master artisans with traditional chisels.',
    isUserPhoto: true,
  },
  {
    id: 'proj-2',
    title: 'Garbhagriha Sanctum with Carved Granite Base',
    category: 'sanctum',
    categoryLabel: 'Sanctums & Shrines',
    imageUrl: '/assets/aistudio/IMG-20261025-WA0042_a452b2bd.jpg',
    location: 'Chittoor District Temple',
    stoneType: 'Kuppam Fine Granite & White Stucco Vimana',
    scale: 'Sanctum 24x20 Ft, Height 32 Ft',
    description: 'Complete temple sanctum showing the pristine Adhisthana carved granite base adorned with sacred Shankha and Chakra relief panels, topped with a traditional Dravidian Vimana.',
    isUserPhoto: true,
  },
  {
    id: 'proj-3',
    title: 'Stone Garbhagriha Gateway & Moulding',
    category: 'construction',
    categoryLabel: 'Temple Construction',
    imageUrl: '/assets/aistudio/IMG-20261025-WA0032_cf3a6679.jpg',
    location: 'Border Region Temple Project',
    stoneType: 'Solid Monolithic Granite',
    scale: 'Inner Sanctum Gateway 16 Ft',
    description: 'Under-construction sanctum entrance displaying pure stone interlocking joinery, deep pilaster mouldings, and heavy beam lintels without artificial adhesives.',
    isUserPhoto: true,
  },
  {
    id: 'proj-4',
    title: 'Ornate Stone Shrine with Carved Jali & Vimana',
    category: 'construction',
    categoryLabel: 'Temple Construction',
    imageUrl: '/assets/aistudio/IMG-20261025-WA0006_3688a884.jpg',
    location: 'Sacred Hillside Shrine',
    stoneType: 'Hand-Chiseled Fine Stone',
    scale: 'Complete Free-standing Mandir',
    description: 'Complete stone temple elevation with intricately pierced stone jali lattice windows, miniature sculpted niche shrines (Koshthas), and multi-tiered carved stone Vimana.',
    isUserPhoto: true,
  },
  {
    id: 'proj-5',
    title: 'Granite Shrine with Floral Dwara Sakha',
    category: 'sanctum',
    categoryLabel: 'Sanctums & Shrines',
    imageUrl: '/assets/aistudio/IMG-20261025-WA0008_03e90602.jpg',
    location: 'Kuppam Region Devotional Shrine',
    stoneType: 'Solid Grey Granite Slab Construction',
    scale: 'Shrine 12x12 Ft with Sopana (Steps)',
    description: 'Traditional stone sanctum entrance featuring fine hand-carved floral vine border (Patra Lata) around the sacred doorway, solid plinth, and monolithic stone steps.',
    isUserPhoto: true,
  },
  {
    id: 'proj-6',
    title: '3D Temple Architectural Plan & Shikhara',
    category: 'construction',
    categoryLabel: 'Temple Construction',
    imageUrl: '/assets/aistudio/IMG-20261025-WA0022_0f66b45d.jpg',
    location: 'Design & Engineering Office',
    stoneType: 'Architectural Blueprint & Golden Vimana Study',
    scale: 'Agama Compliant Proportions',
    description: 'Pre-construction architectural 3D render illustrating the Dravidian Vimana crowned with gilded Shikhara, open pillared Mukha Mandapam, and stepped Upapitha base.',
    isUserPhoto: true,
  },
  {
    id: 'proj-7',
    title: 'Grand Rajagopuram & Mukha Mandapam Complex',
    category: 'construction',
    categoryLabel: 'Temple Construction',
    imageUrl: '/src/assets/images/hero_rajagopuram_stone_temple_1792943604515.jpg',
    location: 'Historic Pilgrimage Town',
    stoneType: 'Monolithic Granite & Sculpted Terracotta Towers',
    scale: '5-Tier Rajagopuram with 60-Pillar Mandapam',
    description: 'Panoramic view of full temple complex featuring monumental stepped Gopuram, pillared circumambulatory corridors, and sacred stepped temple water tank.',
    isUserPhoto: false,
  },
  {
    id: 'proj-8',
    title: 'Hand-Carved Granite Deity & Floral Relief Work',
    category: 'carving',
    categoryLabel: 'Carving & Sculptures',
    imageUrl: '/src/assets/images/stone_carving_sculpture_work_1792943605683.jpg',
    location: 'Somasekhar Artisan Workshop, Kuppam',
    stoneType: 'High-Purity Krishna Shila Granite',
    scale: 'Hand-Chiseled Pillar Relief',
    description: 'Master Silpi at work in our Kuppam workshop, hand-sculpting Goddess Lakshmi in standing posture with lotus flower creepers using traditional steel chisels.',
    isUserPhoto: false,
  },
  {
    id: 'proj-9',
    title: 'Monolithic Yali Mandapam Interior Hall',
    category: 'pillars',
    categoryLabel: 'Pillars & Mandapam',
    imageUrl: '/src/assets/images/temple_mandapam_pillars_hall_1792943605987.jpg',
    location: 'Kalyana Mandapam Project',
    stoneType: 'Polished Black & Grey Granite',
    scale: '32-Pillar Congregational Hall',
    description: 'Grand interior hall lined with monolithic Yali guardian columns, ornate ceiling medallions, and central sacred sanctum vista reflecting brass diya lights.',
    isUserPhoto: false,
  },
];

export const WHY_CHOOSE_US = [
  {
    title: '20 Years of Dedicated Experience',
    description: 'Over two decades of continuous devotion to temple architecture, delivering over 150 sanctums, shrines, and Mandapams across South India.',
  },
  {
    title: '100% Agama & Vastu Shastra Compliance',
    description: 'Every measurement follows ancient Ayadi calculations and canonical proportions to ensure spiritual vibration, sanctity, and enduring cosmic harmony.',
  },
  {
    title: 'World-Renowned Kuppam Granite Heritage',
    description: 'Located right in Kuppam, Andhra Pradesh, we have direct access to the finest granite blocks, ensuring authentic materials at wholesale quarry value.',
  },
  {
    title: 'Hereditary Master Silpis & Sculptors',
    description: 'Our team comprises seasoned traditional craftsmen who have inherited centuries-old chiseling techniques passed down through generations.',
  },
  {
    title: 'Monolithic Carving & Interlocking Masonry',
    description: 'We prioritize monolithic columns and traditional dry-stone tongue-and-groove interlocking that withstands earthquakes and lasts for centuries.',
  },
  {
    title: 'Transparent Budgeting & Timely Delivery',
    description: 'No hidden escalations. Clear stage-wise progress reporting from initial quarry rough-cut to final Kumbhabhishekam readiness.',
  },
];

export const TEMPLE_PROCESS_STEPS = [
  {
    step: '01',
    title: 'Sthala Pariksha & Vastu Alignment',
    description: 'Site inspection, soil bearing capacity test, and Ayadi Shadvarga calculations to fix the auspicious orientation and sanctum perimeter.',
  },
  {
    step: '02',
    title: 'Quarry Selection & Shila Pariksha',
    description: 'Selecting flawless granite boulders (Purusha, Stri, and Napumsaka stones) in Kuppam quarries based on acoustic resonance and grain purity.',
  },
  {
    step: '03',
    title: 'Hand Chiseling & Precision Dressing',
    description: 'Rough dressing, fine chiseled shaping, and sculpting of pillars, beams, plinths, and deities by master craftsmen in our workshop.',
  },
  {
    step: '04',
    title: 'Dry Assembly & Site Installation',
    description: 'Dry assembly verification, transport of massive monolithic components, and precision erection on prepared temple foundation.',
  },
  {
    step: '05',
    title: 'Final Polishing & Kumbhabhishekam',
    description: 'Intricate detail finishing, stone surface cleaning, Kalasham installation, and hand-off to priests for sacred consecration.',
  },
];

export const FAQS: FaqItem[] = [
  {
    category: 'Cost & Budget',
    question: 'How much does stone temple construction cost per square foot?',
    answer: 'Stone temple construction cost varies based on stone type (Kuppam grey granite, black Krishna Shila, or sandstone), height of the Vimana tower, and depth of carving. Simple dressed stone construction starts from approximately ₹2,500 – ₹4,500 per sq ft, while richly carved temples with monolithic Yali pillars, ornate ceilings, and multi-tier Vimana range from ₹5,500 – ₹12,000+ per sq ft. We provide detailed itemized quotations for temple trust committees.',
  },
  {
    category: 'Materials',
    question: 'Why is Kuppam granite preferred for temple construction?',
    answer: 'Kuppam, located at the junction of Andhra Pradesh, Tamil Nadu, and Karnataka, is internationally renowned for dense, fine-grained granites. Kuppam stone has extremely low water absorption (<0.15%), high compressive strength (>2,500 kg/cm²), and does not develop hairline cracks under weather cycles, making it the ideal sacred stone for temples intended to stand for hundreds of years.',
  },
  {
    category: 'Timeline',
    question: 'How much time does it take to build a traditional stone temple?',
    answer: 'A small village shrine or Garbhagriha (10x10 to 15x15 ft) typically takes 3 to 6 months. Medium temples with a Mukha Mandapam and carved pillars take 8 to 14 months, while large temple complexes with Rajagopuram and Kalyana Mandapam take 18 to 24 months. Because stone is dressed and carved in our Kuppam workshop while site foundation work progresses, we optimize delivery timelines significantly.',
  },
  {
    category: 'Agama & Vastu',
    question: 'Do you strictly follow Agama Shastra and Ayadi calculations?',
    answer: 'Yes, absolutely. With 20 years of experience, K. Somasekhar works in close coordination with temple Sthapatis, Agama pandits, and Vastu experts. We calculate the exact Ayadi Shadvarga (Aya, Dhana, Rina, Vara, Tithi, Nakshatra) to determine the sanctum dimensions that bring auspiciousness, peace, and divine energy to the village or temple trust.',
  },
  {
    category: 'Restoration',
    question: 'Do you take up ancient temple renovation and Jeernodharana work?',
    answer: 'Yes, Jeernodharana is one of our key specialties. We restore cracked pillars, realign settled sanctum stones, recreate damaged carvings with matching quarry stone, and carry out gentle, non-destructive cleaning to preserve ancient temple heritage without causing damage to inscriptions or historic surfaces.',
  },
  {
    category: 'Service Areas',
    question: 'Do you undertake temple projects outside Kuppam / Andhra Pradesh?',
    answer: 'Yes, we regularly undertake projects across Andhra Pradesh, Tamil Nadu, Karnataka, Telangana, and across India. Pre-carved monolithic pillars, stone slabs, and Vigrahas are crafted in our Kuppam yard and transported directly to your temple site with our skilled crane and erection teams.',
  },
];

export interface Testimonial {
  id: string;
  name: string;
  designation: string;
  templeName: string;
  location: string;
  state: 'Andhra Pradesh' | 'Tamil Nadu' | 'Karnataka';
  projectCompleted: string;
  year: string;
  comment: string;
  rating: number;
  templePhotoUrl: string;
  verifiedTrust: boolean;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'test-1',
    name: 'S. Ramakrishna Raju',
    designation: 'Managing Trustee',
    templeName: 'Sri Prasanna Venkateswara Swamy Temple',
    location: 'Chittoor District, Andhra Pradesh',
    state: 'Andhra Pradesh',
    projectCompleted: 'Granite Garbhagriha & Carved Mukha Mandapam',
    year: '2024',
    comment: 'Somasekhar garu and his team executed our complete Garbhagriha and Mukha Mandapam with extraordinary devotion. The stone joinery is so tight that it feels like a single rock. His Vastu measurements brought immense peace to our village.',
    rating: 5,
    templePhotoUrl: '/assets/aistudio/IMG-20261025-WA0042_a452b2bd.jpg',
    verifiedTrust: true,
  },
  {
    id: 'test-2',
    name: 'M. Natarajan Sthapathi',
    designation: 'Advisory Sthapathi & Heritage Consultant',
    templeName: 'Sri Subrahmanya Swamy Temple Trust',
    location: 'Krishnagiri / Dharmapuri, Tamil Nadu',
    state: 'Tamil Nadu',
    projectCompleted: '11 Ft Monolithic Yali Pillars & Porch Columns',
    year: '2023',
    comment: 'The Yali pillars supplied from Somasekhar’s Kuppam yard are among the finest I have inspected in 30 years. The stone quality is defect-free and the carving depth has ancient Chola vigor. Highly recommend for any major stone temple.',
    rating: 5,
    templePhotoUrl: '/assets/aistudio/IMG-20261025-WA0005_3a627f0d.jpg',
    verifiedTrust: true,
  },
  {
    id: 'test-3',
    name: 'Venkatachalaiah Gowda',
    designation: 'Temple Development Committee President',
    templeName: 'Sri Veerabhadra Swamy Temple',
    location: 'Kolar, Karnataka',
    state: 'Karnataka',
    projectCompleted: 'Ancient Temple Jeernodharana & Stone Realignment',
    year: '2025',
    comment: 'Our ancient temple was leaning and several pillars were cracked. Somasekhar garu performed the Jeernodharana restoration flawlessly without disturbing the sacred moolasthana. Completed right on time before our annual Brahmotsavam.',
    rating: 5,
    templePhotoUrl: '/assets/aistudio/IMG-20261025-WA0032_cf3a6679.jpg',
    verifiedTrust: true,
  },
  {
    id: 'test-4',
    name: 'Chandra Mouli Shastri',
    designation: 'Chief Pradhana Archaka & Agama Scholar',
    templeName: 'Sri Lakshmi Narasimha Swamy Shrine',
    location: 'Kuppam, Andhra Pradesh',
    state: 'Andhra Pradesh',
    projectCompleted: 'Solid Granite Shrine with Floral Dwara Sakha',
    year: '2024',
    comment: 'Every dimension adheres to the Ayadi Shadvarga formulas of the Mayamata. The acoustic quality of the stone inside the sanctum produces a divine resonance during Vedic chanting. Somasekhar’s humility and dedication are exemplary.',
    rating: 5,
    templePhotoUrl: '/assets/aistudio/IMG-20261025-WA0008_03e90602.jpg',
    verifiedTrust: true,
  },
  {
    id: 'test-5',
    name: 'G. Annamalai Chettiar',
    designation: 'Patron & Donor',
    templeName: 'Sri Anjaneya Swamy Temple',
    location: 'Vellore District, Tamil Nadu',
    state: 'Tamil Nadu',
    projectCompleted: 'Carved Sandstone Entrance Arch & Deepasthambham',
    year: '2024',
    comment: 'From the initial quarry stone selection in Kuppam to the final crane erection at our temple site, there was complete transparency in quotation and delivery schedule. The deity sculpture carving was truly breathtaking.',
    rating: 5,
    templePhotoUrl: '/src/assets/images/stone_carving_sculpture_work_1792943605683.jpg',
    verifiedTrust: true,
  },
  {
    id: 'test-6',
    name: 'K. S. Narayana Swamy',
    designation: 'Trust Board Secretary',
    templeName: 'Sri Venugopala Swamy Temple Complex',
    location: 'Bangalore Rural / Hoskote, Karnataka',
    state: 'Karnataka',
    projectCompleted: '32-Pillar Congregational Kalyana Mandapam',
    year: '2023',
    comment: 'Somasekhar Builder built a 32-pillar Mandapam for our community weddings and festivals. The monolithic ceiling beams and lion capitals are magnificent. Devotees from across Bangalore visit just to admire the stone craftsmanship.',
    rating: 5,
    templePhotoUrl: '/src/assets/images/temple_mandapam_pillars_hall_1792943605987.jpg',
    verifiedTrust: true,
  },
];

