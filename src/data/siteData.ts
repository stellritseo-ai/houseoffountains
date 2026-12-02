export interface GalleryItem {
  id: number;
  src: string;
  alt: string;
}

export const HERO_SLIDES = [
  '/uploads/2026/02/b1.png',
  '/uploads/2026/02/b2.png',
  '/uploads/2026/02/b3.png',
  '/uploads/2026/02/b4.png',
];

export const HOME_CATEGORIES = [
  {
    title: 'Fountains',
    to: '/fountains',
    image: '/uploads/2026/02/s1.png',
  },
  {
    title: 'Architectural',
    to: '/architectural',
    image: '/uploads/2026/02/s2.png',
  },
  {
    title: 'Statuary',
    to: '/statuary',
    image: '/uploads/2026/02/s3.png',
  },
  {
    title: 'Planters',
    to: '/planters',
    image: '/uploads/2026/02/s4.png',
  },
];

export const HOME_FEATURES = [
  {
    image: '/uploads/2026/02/f1.png',
    title: 'Unbeatable Quality',
    description:
      'Since 2020, we’ve fulfilled over 100,000 orders in the US, always offering the good prices.',
  },
  {
    image: '/uploads/2026/02/f2.png',
    title: 'Doorstep Delivery',
    description: 'We’ll bring your product to you local.',
  },
  {
    image: '/uploads/2026/02/f3.png',
    title: 'Help When You Need It',
    description:
      'Our 24/7 live customer support team is here to answer your questions promptly.',
  },
  {
    image: '/uploads/2026/02/f4.png',
    title: 'Delivery Fees',
    description: 'We Offer Delivery and installation is offered.',
  },
];

export const HOME_CAROUSEL_ITEMS = [
  {
    id: 'h1',
    image: '/uploads/2026/02/h1.png',
    brand: 'The House Of Fountains',
    title: 'Marble Stone Outdoor 3 Tier Stone Home Used Simple Water Fountain',
    to: '/fountains',
  },
  {
    id: 'h2',
    image: '/uploads/2026/02/h2.png',
    brand: 'The House Of Fountains',
    title:
      'Hand Carved Large Outdoor Garden Marble/Granite Stone Pool 3 Tier Marble',
    to: '/fountains',
  },
  {
    id: 'h3',
    image: '/uploads/2026/02/h3.png',
    brand: 'The House Of Fountains',
    title:
      'Outdoor Garden Ornament Decoration Simple Marble Self-Circulation Stone 3',
    to: '/fountains',
  },
  {
    id: 'h4',
    image: '/uploads/2026/02/h4.png',
    brand: 'The House Of Fountains',
    title: 'Outdoor Garden Marble Rolling Ball Fountain for Sale',
    to: '/fountains',
  },
];

export const FEATURED_PRODUCTS = [
  {
    id: 'a1',
    image: '/uploads/2026/02/a1.png',
    category: 'French Marble Fireplaces',
    title: 'Louis XV  Style Marble Fireplace Mantel in Statuary Marble',
  },
  {
    id: 'a2',
    image: '/uploads/2026/02/a2.png',
    category: 'French Marble Fireplaces',
    title: 'Louis XV  Style Marble Fireplace Mantel in Statuary Marble',
  },
  {
    id: 'a3',
    image: '/uploads/2026/02/a3.png',
    category: 'French Marble Fireplaces',
    title: 'Louis XV  Style Marble Fireplace Mantel in Statuary Marble',
  },
  {
    id: 'a4',
    image: '/uploads/2026/02/a4.png',
    category: 'French Marble Fireplaces',
    title: 'Louis XV  Style Marble Fireplace Mantel in Statuary Marble',
  },
];

export const RECENT_PROJECTS_GALLERY: GalleryItem[] = [
  { id: 511, src: '/uploads/2026/02/g1.png', alt: 'Recent project installation 1' },
  { id: 512, src: '/uploads/2026/02/g2.png', alt: 'Recent project installation 2' },
  { id: 513, src: '/uploads/2026/02/g3.png', alt: 'Recent project installation 3' },
  { id: 514, src: '/uploads/2026/02/g4.png', alt: 'Recent project installation 4' },
];

export const BLOG_POSTS = [
  {
    id: 'blog1',
    image: '/uploads/2026/02/blog1.png',
    date: 'Dec 8, 2025',
    author: 'Post By Owner',
    title: 'The House of Fountains - 2025 Sale',
  },
  {
    id: 'blog2',
    image: '/uploads/2026/02/blog2.png',
    date: 'Dec 8, 2025',
    author: 'Post By Owner',
    title: 'The House of Fountains - 2026 Sale',
  },
  {
    id: 'blog3',
    image: '/uploads/2026/02/blog3.png',
    date: 'Dec 8, 2025',
    author: 'Post By Owner',
    title: 'The House of Fountains - 2025 Sale',
  },
];

export const GOOGLE_REVIEWS = [
  {
    id: 'rev1',
    variant: 'dark' as const,
    text: 'We were very happy to have worked together with Jonathan and his staff to create this custom fountains. It turned out to be amazing and I definitely recommend everyone to use their services.',
    author: 'Martin',
    date: '5 Months Ago',
  },
  {
    id: 'rev2',
    variant: 'light' as const,
    text: 'A few years ago, I purchased a Venus de Milo marble statue from The House Of Fountains. I received exceptional service, communication, and flawless shipping assembly.',
    author: 'Fazio Fazio',
    date: '4 Months Ago',
  },
  {
    id: 'rev3',
    variant: 'light' as const,
    text: 'Jonathan and his staff were professional and very responsive. More to the point they helped me design a most beautiful marble pedestal that was crafted and customized to my specifications…',
    author: 'Mark Ira',
    date: '11 Months Ago',
  },
];

export const FOUNTAINS_GALLERY: GalleryItem[] = [
  { id: 945, src: '/uploads/2026/02/79991621041.jpg', alt: 'Hand-carved outdoor marble water fountain at The House of Fountains Nashville TN — Piece 1' },
  { id: 944, src: '/uploads/2026/02/79991620041.jpg', alt: 'Tiered luxury stone garden fountain in Nashville TN showroom — Piece 2' },
  { id: 943, src: '/uploads/2026/02/79991619041.jpg', alt: 'Carved Cantera stone outdoor fountain in Nashville TN — Piece 3' },
  { id: 942, src: '/uploads/2026/02/79991431041.jpg', alt: 'Estate marble courtyard water fountain Nashville TN — Piece 4' },
  { id: 941, src: '/uploads/2026/02/79991429041.jpg', alt: 'Classical multi-tier carved stone fountain Nashville TN — Piece 5' },
  { id: 940, src: '/uploads/2026/02/79991426041.jpg', alt: 'Luxury residential marble water feature Nashville TN — Piece 6' },
  { id: 939, src: '/uploads/2026/02/79991424041.jpg', alt: 'Outdoor garden stone water fountain at 412 Ezell Pike Nashville — Piece 7' },
  { id: 938, src: '/uploads/2026/02/79991423041.jpg', alt: 'Hand-sculpted limestone and marble estate fountain Nashville TN — Piece 8' },
  { id: 937, src: '/uploads/2026/02/79991422041.jpg', alt: 'Custom outdoor marble basin fountain in Nashville TN — Piece 9' },
  { id: 936, src: '/uploads/2026/02/79991279041.jpg', alt: 'Architectural tiered stone fountain Nashville showroom — Piece 10' },
  { id: 935, src: '/uploads/2026/02/79991278041.jpg', alt: 'Carved marble lawn fountain in Nashville TN — Piece 11' },
  { id: 934, src: '/uploads/2026/02/79991277041.jpg', alt: 'Outdoor Cantera stone courtyard fountain Nashville TN — Piece 12' },
  { id: 933, src: '/uploads/2026/02/79991274041.jpg', alt: 'Luxury stone driveway centerpiece fountain Nashville TN — Piece 13' },
  { id: 932, src: '/uploads/2026/02/79991273041.jpg', alt: 'Hand-carved European style marble fountain Nashville TN — Piece 14' },
  { id: 931, src: '/uploads/2026/02/79991272041.jpg', alt: 'Outdoor patio stone water fountain Nashville showroom — Piece 15' },
  { id: 930, src: '/uploads/2026/02/79991271041.jpg', alt: 'Sculpted marble tiered estate water fountain Nashville TN — Piece 16' },
  { id: 1257, src: '/uploads/2026/06/345198819040.jpg', alt: 'Modern carved marble outdoor fountain Nashville TN — Piece 17' },
  { id: 1258, src: '/uploads/2026/06/345198826040.jpg', alt: 'Custom pool and garden stone water feature Nashville TN — Piece 18' },
  { id: 1259, src: '/uploads/2026/06/345198825040.jpg', alt: 'Luxury outdoor architectural marble fountain Nashville TN — Piece 19' },
  { id: 1260, src: '/uploads/2026/06/345198824040.jpg', alt: 'Bespoke estate water fountain sculpture Nashville TN — Piece 20' },
  { id: 1261, src: '/uploads/2026/06/345198823040.jpg', alt: 'Carved stone tiered garden water fountain Nashville TN — Piece 21' },
  { id: 1262, src: '/uploads/2026/06/345198822040.jpg', alt: 'Outdoor residential marble fountain display Nashville TN — Piece 22' },
  { id: 1263, src: '/uploads/2026/06/345198821040.jpg', alt: 'Hand-crafted stone courtyard fountain Nashville showroom — Piece 23' },
  { id: 1264, src: '/uploads/2026/06/345198820040.jpg', alt: 'Monumental outdoor marble fountain Nashville TN — Piece 24' },
];

export const ARCHITECTURAL_GALLERY: GalleryItem[] = [
  { id: 982, src: '/uploads/2026/02/79992090041.jpg', alt: 'Hand-carved architectural stonework and marble element Nashville TN — Piece 1' },
  { id: 983, src: '/uploads/2026/02/79992092041.jpg', alt: 'Luxury marble gazebo and architectural column stonework Nashville TN — Piece 2' },
  { id: 984, src: '/uploads/2026/02/79992093041.jpg', alt: 'Carved stone bench and architectural garden surround Nashville TN — Piece 3' },
  { id: 985, src: '/uploads/2026/02/79992094041.jpg', alt: 'European style carved architectural marble work Nashville TN — Piece 4' },
  { id: 986, src: '/uploads/2026/02/79992095041.jpg', alt: 'Custom outdoor Cantera and marble architectural stonework Nashville TN — Piece 5' },
];

export const STATUARY_GALLERY: GalleryItem[] = [
  { id: 997, src: '/uploads/2026/02/79991280041.jpg', alt: 'Hand-carved marble and stone garden statue Nashville TN — Piece 1' },
  { id: 998, src: '/uploads/2026/02/79991425041.jpg', alt: 'Regal marble lion statue for estate entrance Nashville TN — Piece 2' },
  { id: 999, src: '/uploads/2026/02/79991427041.jpg', alt: 'Classical outdoor marble sculpture in Nashville showroom — Piece 3' },
  { id: 1000, src: '/uploads/2026/02/79991428041.jpg', alt: 'Luxury carved stone statuary and pedestal Nashville TN — Piece 4' },
  { id: 1001, src: '/uploads/2026/02/79991430041.jpg', alt: 'Bronze and marble estate garden sculpture Nashville TN — Piece 5' },
  { id: 1002, src: '/uploads/2026/02/79992091041.jpg', alt: 'Hand-sculpted classical marble figure Nashville TN — Piece 6' },
  { id: 1003, src: '/uploads/2026/02/79992096041.jpg', alt: 'Outdoor architectural stone statuary Nashville TN — Piece 7' },
  { id: 1004, src: '/uploads/2026/02/79992097041.jpg', alt: 'Carved marble guardian lion sculpture Nashville TN — Piece 8' },
  { id: 1005, src: '/uploads/2026/02/79992098041.jpg', alt: 'Luxury outdoor marble art statue Nashville TN — Piece 9' },
  { id: 1006, src: '/uploads/2026/02/79992099041.jpg', alt: 'Estate garden bronze and stone statuary Nashville TN — Piece 10' },
  { id: 1007, src: '/uploads/2026/02/79992257041.jpg', alt: 'Classical European marble statue in Nashville TN — Piece 11' },
  { id: 1008, src: '/uploads/2026/02/79992258041.jpg', alt: 'Custom carved marble pedestal and statue Nashville TN — Piece 12' },
  { id: 1009, src: '/uploads/2026/02/79992259041.jpg', alt: 'Outdoor courtyard stone sculpture Nashville TN — Piece 13' },
  { id: 1010, src: '/uploads/2026/02/79992260041.jpg', alt: 'Hand-carved stone entrance statuary Nashville TN — Piece 14' },
  { id: 1011, src: '/uploads/2026/02/79992261041.jpg', alt: 'Luxury marble garden figure Nashville showroom — Piece 15' },
  { id: 1012, src: '/uploads/2026/02/79992262041.jpg', alt: 'Monumental outdoor stone statue Nashville TN — Piece 16' },
];

export const PLANTERS_GALLERY: GalleryItem[] = [
  { id: 1020, src: '/uploads/2026/02/BBP_6503_large.JPG.webp', alt: 'Luxury carved outdoor stone planter and urn Nashville TN — Piece 1' },
  { id: 1021, src: '/uploads/2026/02/BBP_6511_grande.JPG.webp', alt: 'Classical marble garden urn planter Nashville TN — Piece 2' },
  { id: 1022, src: '/uploads/2026/02/BBP_6581_large.JPG.webp', alt: 'Architectural outdoor estate stone planter Nashville TN — Piece 3' },
  { id: 1023, src: '/uploads/2026/02/BBP_6611_large.JPG.webp', alt: 'Hand-carved stone courtyard planter pot Nashville TN — Piece 4' },
  { id: 1024, src: '/uploads/2026/02/BBP_6655_grande.JPG.webp', alt: 'Decorative marble patio urn planter Nashville TN — Piece 5' },
  { id: 1025, src: '/uploads/2026/02/BBP_6679_large.JPG.webp', alt: 'Large carved stone garden vessel Nashville TN — Piece 6' },
  { id: 1026, src: '/uploads/2026/02/BBP_6721_grande.JPG.webp', alt: 'Estate entry marble urn and planter Nashville TN — Piece 7' },
  { id: 1027, src: '/uploads/2026/02/BBP_6755_large.JPG.webp', alt: 'Luxury outdoor stone planter in Nashville showroom — Piece 8' },
  { id: 1028, src: '/uploads/2026/02/BBP_6771_grande.JPG.webp', alt: 'Classical fluted stone garden urn Nashville TN — Piece 9' },
  { id: 1029, src: '/uploads/2026/02/BBP_6785_large.JPG.webp', alt: 'Outdoor architectural concrete and stone planter Nashville TN — Piece 10' },
  { id: 1030, src: '/uploads/2026/02/BBP_6834_grande.JPG.webp', alt: 'Carved European style marble urn Nashville TN — Piece 11' },
  { id: 1031, src: '/uploads/2026/02/BBP_6847_large.JPG.webp', alt: 'Luxury terrace stone planter Nashville TN — Piece 12' },
  { id: 1032, src: '/uploads/2026/02/BBP_6859_grande.JPG.webp', alt: 'Hand-crafted stone garden pot Nashville showroom — Piece 13' },
  { id: 1033, src: '/uploads/2026/02/BBP_6868_large.JPG.webp', alt: 'Estate marble garden planter urn Nashville TN — Piece 14' },
  { id: 1034, src: '/uploads/2026/02/BBP_6898_grande.JPG.webp', alt: 'Outdoor poolside carved stone planter Nashville TN — Piece 15' },
  { id: 1035, src: '/uploads/2026/02/BBP_6914_grande.JPG.webp', alt: 'Classical sculpted stone urn Nashville TN — Piece 16' },
  { id: 1036, src: '/uploads/2026/02/BBP_6920horizontal_large.jpg.webp', alt: 'Horizontal architectural stone trough planter Nashville TN — Piece 17' },
  { id: 1037, src: '/uploads/2026/02/BBP_6925_large.JPG.webp', alt: 'Luxury carved courtyard urn Nashville TN — Piece 18' },
  { id: 1038, src: '/uploads/2026/02/BBP_6929_grande.JPG.webp', alt: 'Ornamental marble garden vessel Nashville TN — Piece 19' },
  { id: 1039, src: '/uploads/2026/02/BBP_8562_grande.JPG.webp', alt: 'Hand-carved estate entrance planter Nashville TN — Piece 20' },
  { id: 1040, src: '/uploads/2026/02/BBP_8581_large.JPG.webp', alt: 'Architectural stone garden pot Nashville TN — Piece 21' },
  { id: 1041, src: '/uploads/2026/02/BBP_8609_grande.JPG.webp', alt: 'Luxury marble urn planter Nashville showroom — Piece 22' },
  { id: 1042, src: '/uploads/2026/02/BBP_8627_grande.JPG.webp', alt: 'Outdoor carved stone planter Nashville TN — Piece 23' },
  { id: 1043, src: '/uploads/2026/02/BBP_8633_large.JPG.webp', alt: 'Classical Medici style stone urn Nashville TN — Piece 24' },
  { id: 1044, src: '/uploads/2026/02/BBP_8656_grande.JPG.webp', alt: 'Large residential garden planter Nashville TN — Piece 25' },
  { id: 1045, src: '/uploads/2026/02/BBP_8662_large.JPG.webp', alt: 'Hand-finished architectural stone vessel Nashville TN — Piece 26' },
  { id: 1046, src: '/uploads/2026/02/BBP_8686_grande.webp', alt: 'Luxury outdoor marble urn planter Nashville TN — Piece 27' },
  { id: 1048, src: '/uploads/2026/02/IMG_1913-scaled-1.jpg', alt: 'Nashville showroom outdoor stone planter display — Piece 28' },
  { id: 1049, src: '/uploads/2026/02/IMG_1914-scaled-1.jpg', alt: 'Nashville showroom carved stone urns and planters — Piece 29' },
];
