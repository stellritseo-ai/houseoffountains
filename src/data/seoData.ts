import {
  ARCHITECTURAL_GALLERY,
  FOUNTAINS_GALLERY,
  GalleryItem,
  PLANTERS_GALLERY,
  STATUARY_GALLERY,
} from './siteData';

export const SITE_URL = 'https://thehouseoffountains.com';

export interface FaqItem {
  question: string;
  answer: string;
}

export interface LocalSeoPageConfig {
  slug: string;
  anchorLabel: string;
  pageTitle: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string;
  bannerSubtitle: string;
  introHeading: string;
  introBody: string;
  detailHeading: string;
  detailBody: string;
  highlights: string[];
  quoteCategory: 'Fountains' | 'Architectural' | 'Statuary' | 'Planters';
  relatedCollectionPath: string;
  relatedCollectionLabel: string;
  featureImage: string;
  gallery: GalleryItem[];
  faqs: FaqItem[];
}

export const SERVICE_AREAS = [
  'Nashville, TN',
  'Belle Meade',
  'Brentwood',
  'Franklin',
  'Oak Hill',
  'Forest Hills',
  'Hendersonville',
  'Murfreesboro',
  'Nationwide US Delivery',
];

export const HOME_FAQS: FaqItem[] = [
  {
    question: 'Where is The House of Fountains showroom located in Nashville, TN?',
    answer:
      'Our showroom is located at 412 Ezell Pike, Nashville, TN 37217. Homeowners, builders, and landscape designers are welcome to visit in person to view our outdoor marble fountains, gazebos, French marble fireplace mantels, bronze sculptures, benches, and planters, or call (615) 568-3154.',
  },
  {
    question: 'What materials are your outdoor fountains, gazebos, and sculptures crafted from?',
    answer:
      'We specialize in five enduring architectural materials: hand-carved European and statuary marble, authentic Cantera stone, lost-wax cast bronze, marine-grade stainless steel, and architectural cast concrete—each selected for longevity and outdoor weather resistance.',
  },
  {
    question: 'Do you offer delivery and installation in Nashville and across the United States?',
    answer:
      'Yes. We provide direct local delivery throughout Nashville, Belle Meade, Brentwood, Franklin, and Middle Tennessee, as well as nationwide crated freight shipping and professional on-site installation with our experienced traveling installation partners.',
  },
  {
    question: 'Can I order a custom French marble fireplace mantel, marble gazebo, or bespoke fountain?',
    answer:
      'Absolutely. In addition to our ready-to-deliver Nashville showroom inventory, we craft bespoke marble fireplace surrounds, custom tiered fountains, marble pedestals, and outdoor gazebos tailored to your exact dimensions and stone finish.',
  },
  {
    question: 'How do I get pricing or a custom quote?',
    answer:
      'You can request direct showroom pricing online through our Get Price page, call our specialists directly at (615) 568-3154, or email eliocustompools@live.com with your desired category, dimensions, and delivery location.',
  },
];

export const LOCAL_SEO_PAGES: LocalSeoPageConfig[] = [
  {
    slug: 'fountains-store-nashville-tn',
    anchorLabel: 'Fountains Store in Nashville TN',
    pageTitle: 'Fountains Store in Nashville, TN',
    metaTitle: 'Fountains Store in Nashville TN | Luxury Marble & Cantera Water Fountains',
    metaDescription:
      'Visit Nashville’s premier fountains store at 412 Ezell Pike. Shop hand-carved marble tiered fountains, Cantera stone water features, rolling sphere fountains & modern outdoor fountains.',
    keywords:
      'Fountains store in Nashville TN, outdoor fountains Nashville, marble water fountains Nashville TN, Cantera stone fountains Tennessee, luxury garden fountains showroom Nashville',
    bannerSubtitle:
      'Visit 412 Ezell Pike in Nashville, TN to explore Tennessee’s finest showroom of hand-carved marble, Cantera stone, and modern outdoor water fountains.',
    introHeading: 'Nashville’s Premier Luxury Fountains Store',
    introBody:
      'The House of Fountains is Nashville’s dedicated showroom for museum-grade outdoor water features. From monumental three-tier estate marble fountains and courtyard pool surrounds to contemporary rolling sphere water sculptures, every piece on display at our 412 Ezell Pike showroom is hand-carved for generational durability.',
    detailHeading: 'In-Stock Showroom Selection & Custom Commissions',
    detailBody:
      'Homeowners, landscape architects, and custom home builders across Belle Meade, Brentwood, Franklin, and greater Nashville visit our showroom to inspect stone veining, proportion, and basin craftsmanship firsthand. Every fountain is inspected by our quality control team and available with local delivery or nationwide white-glove installation.',
    highlights: [
      '24+ hand-carved marble, granite, and Cantera stone fountains in our catalog',
      'Three-tier estate fountains, courtyard self-circulating models & modern water features',
      'In-person showroom consultations at 412 Ezell Pike, Nashville, TN 37217',
      'Direct local delivery across Middle Tennessee and nationwide installation',
    ],
    quoteCategory: 'Fountains',
    relatedCollectionPath: '/fountains',
    relatedCollectionLabel: 'View Full Fountains Gallery',
    featureImage: '/uploads/2026/02/aa1.png',
    gallery: FOUNTAINS_GALLERY.slice(0, 8),
    faqs: [
      {
        question: 'Can I see your outdoor fountains in person in Nashville, TN?',
        answer:
          'Yes. Our Nashville fountains store at 412 Ezell Pike, Nashville, TN 37217 displays hand-carved marble, Cantera stone, and modern garden fountains. Call (615) 568-3154 to check availability or schedule a consultation.',
      },
      {
        question: 'What sizes of outdoor fountains do you carry?',
        answer:
          'We carry everything from compact courtyard self-circulating marble fountains to grand multi-tier estate pool fountains engineered for circular driveways and formal gardens.',
      },
      {
        question: 'Do you deliver fountains to Brentwood, Belle Meade, and Franklin?',
        answer:
          'Yes. We provide direct local delivery and installation across Nashville, Belle Meade, Brentwood, Franklin, Oak Hill, Hendersonville, Murfreesboro, and nationwide.',
      },
    ],
  },
  {
    slug: 'fountains-work-nashville-tn',
    anchorLabel: 'Fountains Work in Nashville TN',
    pageTitle: 'Custom Fountains Work & Installation in Nashville, TN',
    metaTitle: 'Fountains Work in Nashville TN | Custom Fountain Design & Installation',
    metaDescription:
      'Expert custom fountains work, marble basin craftsmanship, and white-glove outdoor fountain installation in Nashville, TN and nationwide. Call (615) 568-3154.',
    keywords:
      'Fountains work in Nashville TN, custom marble fountain installation Nashville, outdoor water feature builders Nashville TN, luxury fountain contractors Tennessee',
    bannerSubtitle:
      'Bespoke fountain design, hand-carved stone fabrication, and turnkey estate fountain installation throughout Nashville and across the United States.',
    introHeading: 'Turnkey Custom Fountains Work in Nashville, TN',
    introBody:
      'Beyond ready-to-deliver showroom pieces, The House of Fountains specializes in custom fountains work tailored to residential estates, luxury pools, courtyards, and commercial properties. Our advisors guide you from initial basin sizing and stone selection through final on-site placement.',
    detailHeading: 'Quality Control & Traveling Installation Partners',
    detailBody:
      'Our dedicated quality control team supervises every step of stone carving with real-time progress feedback. Once completed, our experienced traveling installation partners ensure precision leveling, basin sealing, and flawless water flow for years of effortless enjoyment.',
    highlights: [
      'Custom basin diameters, tier heights, and carved motif customization',
      'Hand-carved European marble, Cantera stone, bronze, and stainless steel options',
      'Real-time production progress updates from our dedicated specialist team',
      'Reliable traveling installation partners for Nashville and nationwide estates',
    ],
    quoteCategory: 'Fountains',
    relatedCollectionPath: '/fountains',
    relatedCollectionLabel: 'Explore Fountains Collection',
    featureImage: '/uploads/2026/02/h2.png',
    gallery: FOUNTAINS_GALLERY.slice(8, 16),
    faqs: [
      {
        question: 'Do you handle both fabrication and installation for custom fountains?',
        answer:
          'Yes. We oversee bespoke stone carving and coordinate delivery and professional installation through our trusted traveling installation team.',
      },
      {
        question: 'How long does custom fountain work take?',
        answer:
          'In-stock Nashville showroom fountains can be delivered quickly, while bespoke hand-carved commissions follow a guided timeline with real-time progress photos from our team.',
      },
      {
        question: 'Can you match a fountain to our existing pool or patio stonework?',
        answer:
          'Yes. Share your architectural plans or stone samples via our Get Price form or visit 412 Ezell Pike so we can match marble, granite, or Cantera tones seamlessly.',
      },
    ],
  },
  {
    slug: 'marble-gazebos-nashville-tn',
    anchorLabel: 'Marble Gazebos in Nashville TN',
    pageTitle: 'Outdoor Marble Gazebos in Nashville, TN',
    metaTitle: 'Marble Gazebos in Nashville TN | Luxury Carved Stone Pavilions',
    metaDescription:
      'Exquisite hand-carved outdoor marble gazebos, Roman columns, and wrought-iron dome stone pavilions in Nashville, TN. Visit The House of Fountains at 412 Ezell Pike.',
    keywords:
      'Marble gazebos Nashville TN, outdoor marble gazebo for sale Tennessee, carved stone gazebo Nashville, luxury garden pavilion Nashville, marble columns gazebo',
    bannerSubtitle:
      'Monumental hand-carved marble gazebos and classical stone pavilions crafted for private estates, wedding venues, and formal gardens in Tennessee.',
    introHeading: 'Exquisite Outdoor Marble Gazebos in Nashville',
    introBody:
      'An outdoor marble gazebo creates an unmistakable architectural focal point that elevates any estate landscape. At The House of Fountains in Nashville, TN, we specialize in hand-carved classical marble gazebos featuring fluted or sculpted columns, carved balustrades, and ornamental iron domes.',
    detailHeading: 'Engineered for Permanence & Estate Grandeur',
    detailBody:
      'Every gazebo is sculpted from dense, weather-resistant natural marble or Cantera stone and inspected piece-by-piece before delivery. Whether framing a Belle Meade garden lawn, a Brentwood poolside retreat, or a Franklin estate overlook, we handle custom sizing and expert installation.',
    highlights: [
      'Hand-carved natural marble and Cantera stone columns, arches, and benches',
      'Custom diameters and dome finishes tailored to your estate architecture',
      'Ideal for private residences, botanical gardens, and luxury venues',
      'Full crated delivery and traveling installation available nationwide',
    ],
    quoteCategory: 'Architectural',
    relatedCollectionPath: '/architectural',
    relatedCollectionLabel: 'Explore Architectural Collection',
    featureImage: '/uploads/2026/02/b2.png',
    gallery: ARCHITECTURAL_GALLERY,
    faqs: [
      {
        question: 'What sizes are available for outdoor marble gazebos?',
        answer:
          'We supply both standard estate gazebo footprints and fully custom diameters, column heights, and seating configurations to suit your landscape.',
      },
      {
        question: 'Do marble gazebos withstand Tennessee weather year-round?',
        answer:
          'Yes. Natural carved marble and Cantera stone gazebos are built to endure decades of outdoor sun, rain, and seasonal temperature shifts.',
      },
      {
        question: 'Do you assist with marble gazebo installation in Nashville?',
        answer:
          'Yes. We coordinate foundation guidance, direct delivery, and experienced stone installation teams across Nashville, Middle Tennessee, and nationwide.',
      },
    ],
  },
  {
    slug: 'benches-service-nashville-tn',
    anchorLabel: 'Benches Service in Nashville TN',
    pageTitle: 'Carved Stone & Marble Benches in Nashville, TN',
    metaTitle: 'Benches Service in Nashville TN | Carved Marble & Stone Garden Benches',
    metaDescription:
      'Hand-carved marble, Cantera stone, and architectural concrete garden benches in Nashville, TN. Perfect for courtyards, fountains, and estates. Call (615) 568-3154.',
    keywords:
      'Benches service in Nashville TN, marble garden benches Nashville, carved stone benches Tennessee, outdoor courtyard benches Nashville TN, Cantera stone bench',
    bannerSubtitle:
      'Timeless hand-carved marble, Cantera stone, and cast architectural benches designed to pair seamlessly with estate fountains and garden pathways.',
    introHeading: 'Hand-Carved Stone Benches Service in Nashville, TN',
    introBody:
      'Complete your courtyard, garden walkway, or fountain surround with heirloom carved stone benches from The House of Fountains. Our Nashville showroom features curved and straight marble and Cantera benches sculpted with classical scrollwork, lion-paw supports, and smooth honed seating.',
    detailHeading: 'Matched to Your Fountains & Landscape Architecture',
    detailBody:
      'Our specialists help homeowners and landscape architects pair custom benches with existing water features, planters, and patios. Local delivery across Nashville, Brentwood, Franklin, and Belle Meade ensures safe placement without heavy lifting.',
    highlights: [
      'Curved fountain-surround benches and classic straight garden benches',
      'Available in hand-carved marble, Cantera stone, and architectural concrete',
      'Weather-enduring carved details built to age gracefully outdoors',
      'Direct local delivery and placement throughout Middle Tennessee',
    ],
    quoteCategory: 'Architectural',
    relatedCollectionPath: '/architectural',
    relatedCollectionLabel: 'Browse Architectural Works',
    featureImage: '/uploads/2026/02/b3.png',
    gallery: ARCHITECTURAL_GALLERY,
    faqs: [
      {
        question: 'Can you provide curved stone benches that wrap around a circular fountain?',
        answer:
          'Yes. We offer curved carved marble and stone benches sized to complement circular fountain basins and formal courtyard layouts.',
      },
      {
        question: 'What stone materials are available for outdoor garden benches?',
        answer:
          'Our outdoor benches are crafted in natural marble, Cantera stone, and architectural cast stone in multiple warm and classic hues.',
      },
      {
        question: 'Do you deliver heavy stone benches in Nashville, TN?',
        answer:
          'Yes. We offer local doorstep delivery and placement across Nashville, Belle Meade, Brentwood, Franklin, and surrounding Tennessee communities.',
      },
    ],
  },
  {
    slug: 'lions-service-nashville-tn',
    anchorLabel: 'Lions Service in Nashville TN',
    pageTitle: 'Marble & Bronze Lion Statues in Nashville, TN',
    metaTitle: 'Lions Service in Nashville TN | Regal Marble & Bronze Lion Statues',
    metaDescription:
      'Shop regal hand-carved marble, Cantera stone, and cast bronze lion statues in Nashville, TN. Matched entrance pairs & custom pedestals at 412 Ezell Pike.',
    keywords:
      'Lions service in Nashville TN, marble lion statues Nashville, stone entrance lions Tennessee, bronze lion sculptures Nashville TN, driveway lion statues',
    bannerSubtitle:
      'Regal matched pairs of hand-carved marble, stone, and bronze lion statues sculpted to guard estate entrances, driveways, and formal gardens.',
    introHeading: 'Regal Lion Statues & Statuary Service in Nashville, TN',
    introBody:
      'Nothing defines an estate entrance like a matched pair of hand-carved marble or cast bronze guardian lions. At The House of Fountains in Nashville, TN, we specialize in majestic seated, standing, and reclining lion statues—paired with custom carved marble pedestals upon request.',
    detailHeading: 'Matched Entrance Pairs & Custom Marble Pedestals',
    detailBody:
      'Every lion sculpture is carved with lifelike musculature and classical proportion, then inspected for finish quality before crating. Whether flanking a brick driveway pier in Brentwood or anchoring a grand staircase in Belle Meade, we deliver and install with care.',
    highlights: [
      'Matched left-and-right entrance pairs in marble, Cantera stone, and bronze',
      'Custom-proportioned marble pedestals carved to your exact elevation',
      '16+ classical statuary pieces showcased in our Nashville collection',
      'White-glove local delivery and nationwide crated shipping',
    ],
    quoteCategory: 'Statuary',
    relatedCollectionPath: '/statuary',
    relatedCollectionLabel: 'Explore Full Statuary Gallery',
    featureImage: '/uploads/2026/02/s3.png',
    gallery: STATUARY_GALLERY.slice(0, 8),
    faqs: [
      {
        question: 'Do your lion statues come in matched left-and-right pairs?',
        answer:
          'Yes. Our marble, stone, and bronze guardian lions are available as mirrored left-and-right entrance pairs as well as individual centerpiece sculptures.',
      },
      {
        question: 'Can you fabricate custom pedestals for lion statues?',
        answer:
          'Yes. As verified by our 5-star Google clients, we design and carve custom marble pedestals to match your entrance columns and desired total height.',
      },
      {
        question: 'Where can I view lion statues in Nashville, TN?',
        answer:
          'Visit The House of Fountains at 412 Ezell Pike, Nashville, TN 37217 or request current photos and pricing online via our Get Price page.',
      },
    ],
  },
  {
    slug: 'architectural-work-nashville-tn',
    anchorLabel: 'Architectural Work in Nashville TN',
    pageTitle: 'Architectural Stone Work in Nashville, TN',
    metaTitle: 'Architectural Work in Nashville TN | Marble Mantels, Gazebos & Columns',
    metaDescription:
      'Bespoke architectural stone work in Nashville, TN: European marble fireplace mantels, carved gazebos, columns, balustrades, and estate stonework at 412 Ezell Pike.',
    keywords:
      'Architectural work in Nashville TN, architectural stonework Nashville, custom marble columns Tennessee, luxury stone surrounds Nashville TN, Cantera architectural stone',
    bannerSubtitle:
      'Bespoke architectural stonework—from European quarried marble fireplace surrounds and carved gazebos to monumental columns and estate balustrades.',
    introHeading: 'Bespoke Architectural Stone Work in Nashville, TN',
    introBody:
      'Architects, custom home builders, and discerning homeowners across Middle Tennessee trust The House of Fountains for authentic architectural stonework. We craft hand-carved marble fireplace surrounds, classical columns, stone gazebos, pedestals, and outdoor architectural accents built to endure for centuries.',
    detailHeading: 'Partnering With Nashville Architects, Designers & Estate Builders',
    detailBody:
      'From initial CAD or dimension review to stone quarry selection and quality-controlled hand carving, our team provides responsive communication at every milestone. Visit our Nashville showroom at 412 Ezell Pike to review stone finishes in person.',
    highlights: [
      'French marble fireplace mantels, outdoor gazebos, columns & custom pedestals',
      'Hand-carved European marble, Cantera stone, bronze, and stainless steel',
      'Dedicated trade support for architects, interior designers, and custom builders',
      'Nationwide shipping and traveling installation coordination',
    ],
    quoteCategory: 'Architectural',
    relatedCollectionPath: '/architectural',
    relatedCollectionLabel: 'View Architectural Gallery',
    featureImage: '/uploads/2026/02/show1.png',
    gallery: ARCHITECTURAL_GALLERY,
    faqs: [
      {
        question: 'Do you work with custom home builders and landscape architects in Nashville?',
        answer:
          'Yes. We collaborate directly with homeowners, architects, interior designers, and estate builders across Nashville, Brentwood, Franklin, and nationwide.',
      },
      {
        question: 'Can architectural pieces be customized to exact blueprint dimensions?',
        answer:
          'Yes. Fireplace openings, column heights, pedestal bases, and gazebo footprints can all be custom carved to your exact project drawings.',
      },
      {
        question: 'How do I start a custom architectural stonework quote?',
        answer:
          'Submit your dimensions or drawings through our Get Price page or call (615) 568-3154 to speak directly with our Nashville specialists.',
      },
    ],
  },
  {
    slug: 'french-marble-fireplaces-nashville-tn',
    anchorLabel: 'French Marble Fireplaces in Nashville TN',
    pageTitle: 'French Marble Fireplace Mantels in Nashville, TN',
    metaTitle: 'French Marble Fireplace Mantels Nashville TN | European Carved Surrounds',
    metaDescription:
      'Explore fine French-style Louis XV & Regency marble fireplace mantels and surrounds in Nashville, TN. Sculpted from European quarried marble with bespoke sizing.',
    keywords:
      'French marble fireplace mantels Nashville TN, Louis XV marble fireplace surround, European marble mantels Tennessee, custom carved marble fireplace Nashville',
    bannerSubtitle:
      'Curated French-style Louis XV, Versailles, and Regency fireplace mantels sculpted from fine European quarried statuary marble.',
    introHeading: 'Luxury French Marble Fireplace Surrounds in Nashville',
    introBody:
      'Bring timeless Parisian architecture into your living room, library, or primary suite with a hand-carved French marble fireplace mantel from The House of Fountains. Each surround is carved from European quarried statuary marble with crisp acanthus leaves, graceful serpentine shelves, and classical proportions.',
    detailHeading: 'Bespoke Sizing for New Builds & Historic Renovations',
    detailBody:
      'Whether anchoring a new custom estate in Belle Meade or restoring a classic residence in Franklin or Brentwood, our fireplace surrounds are available in standard firebox openings or custom-carved to your exact hearth dimensions.',
    highlights: [
      'Authentic Louis XV, Rococo, and Regency French marble fireplace designs',
      'Sculpted from European quarried white and veined statuary marble',
      'Bespoke firebox opening widths, heights, and matching hearth slabs',
      'Carefully crated delivery throughout Nashville and across the US',
    ],
    quoteCategory: 'Architectural',
    relatedCollectionPath: '/architectural',
    relatedCollectionLabel: 'Explore Architectural & Mantels',
    featureImage: '/uploads/2026/02/bb11.png',
    gallery: [
      { id: 463, src: '/uploads/2026/02/a1.png', alt: 'Louis XV French statuary marble fireplace mantel in Nashville TN' },
      { id: 480, src: '/uploads/2026/02/a2.png', alt: 'Hand-carved European white marble fireplace surround Nashville TN' },
      { id: 481, src: '/uploads/2026/02/a3.png', alt: 'Ornate French scroll marble fireplace mantel Nashville TN' },
      { id: 482, src: '/uploads/2026/02/a4.png', alt: 'Classical carved statuary marble fireplace surround Nashville TN' },
    ],
    faqs: [
      {
        question: 'Can you customize the firebox opening on a French marble mantel?',
        answer:
          'Yes. Every French marble fireplace surround can be custom carved to fit wood-burning, gas, or electric firebox dimensions and custom hearth depths.',
      },
      {
        question: 'What marble is used for your French fireplace mantels?',
        answer:
          'Our mantels are sculpted from fine European quarried statuary and honed architectural marbles selected for luminous tone and fine carving grain.',
      },
      {
        question: 'Do you ship marble fireplace surrounds outside Nashville?',
        answer:
          'Yes. We ship crated marble fireplace mantels nationwide with insured white-glove freight delivery.',
      },
    ],
  },
  {
    slug: 'outdoor-planters-nashville-tn',
    anchorLabel: 'Outdoor Planters & Urns in Nashville TN',
    pageTitle: 'Luxury Outdoor Planters & Stone Urns in Nashville, TN',
    metaTitle: 'Outdoor Planters & Stone Urns Nashville TN | Carved Marble Garden Pots',
    metaDescription:
      'Shop 29+ luxury outdoor stone planters, hand-carved marble garden urns, and architectural estate pots at our Nashville, TN showroom (412 Ezell Pike).',
    keywords:
      'Outdoor planters Nashville TN, marble garden urns Nashville, luxury stone pots Tennessee, carved estate planters Nashville TN, large outdoor urns',
    bannerSubtitle:
      'An extensive Nashville showroom collection of 29+ carved stone planters, classical marble urns, and architectural garden vessels.',
    introHeading: 'Luxury Outdoor Planters & Carved Stone Urns in Nashville',
    introBody:
      'Frame your front entry, pool deck, or formal terrace with architectural stone planters and carved marble urns from The House of Fountains. Our Nashville showroom showcases 29+ distinct vessel silhouettes—from classical Medici and fluted campana urns to bold contemporary stone planters.',
    detailHeading: 'Built for Four-Season Southern Landscapes',
    detailBody:
      'Unlike thin fiberglass or resin pots that fade and crack, our carved stone and architectural planters offer substantial weight, timeless patina, and proper drainage for boxwoods, topiaries, citrus trees, and seasonal florals across Middle Tennessee.',
    highlights: [
      '29+ carved stone planters, Medici urns, and architectural garden pots',
      'Matched pairs available for estate entries, columns, and poolside decks',
      'Weather-resistant natural stone and architectural finishes',
      'Local Nashville showroom pickup or direct delivery across Middle Tennessee',
    ],
    quoteCategory: 'Planters',
    relatedCollectionPath: '/planters',
    relatedCollectionLabel: 'View All 29 Planters',
    featureImage: '/uploads/2026/02/s4.png',
    gallery: PLANTERS_GALLERY.slice(0, 8),
    faqs: [
      {
        question: 'How many outdoor planters and urns do you have available?',
        answer:
          'Our Planters gallery showcases 29 distinct stone planters and classical urns, with matched pairs and custom orders available through our Nashville showroom.',
      },
      {
        question: 'Are your stone planters heavy enough for windy patios and pool decks?',
        answer:
          'Yes. Our architectural stone and marble planters provide substantial natural weight and stability for estate entrances, terraces, and poolside settings.',
      },
      {
        question: 'Can I pick up or schedule delivery for planters in Nashville?',
        answer:
          'Yes. Visit 412 Ezell Pike, Nashville, TN 37217 or request local delivery and pricing via our Get Price page.',
      },
    ],
  },
];

export function buildBreadcrumbSchema(items: Array<{ name: string; path: string }>) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: `${SITE_URL}${item.path === '/' ? '/' : item.path}`,
    })),
  };
}

export function buildFaqSchema(faqs: FaqItem[]) {
  return {
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}

export function buildServiceSchema(config: LocalSeoPageConfig) {
  return {
    '@type': 'Service',
    name: config.pageTitle,
    description: config.metaDescription,
    url: `${SITE_URL}/${config.slug}`,
    image: `${SITE_URL}${config.featureImage}`,
    provider: { '@id': `${SITE_URL}/#business` },
    areaServed: [
      { '@type': 'City', name: 'Nashville' },
      { '@type': 'City', name: 'Brentwood' },
      { '@type': 'City', name: 'Franklin' },
      { '@type': 'City', name: 'Belle Meade' },
      { '@type': 'State', name: 'Tennessee' },
      { '@type': 'Country', name: 'United States' },
    ],
  };
}

export function buildCollectionSchema(
  name: string,
  description: string,
  path: string,
  items: GalleryItem[]
) {
  return {
    '@type': 'CollectionPage',
    name,
    description,
    url: `${SITE_URL}${path}`,
    isPartOf: { '@id': `${SITE_URL}/#website` },
    mainEntity: {
      '@type': 'ItemList',
      numberOfItems: items.length,
      itemListElement: items.slice(0, 12).map((item, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        name: item.alt,
        image: `${SITE_URL}${item.src}`,
      })),
    },
  };
}
