export const BRAND_IMAGES = {
  hero: '/src/assets/images/lumora_hero_campaign_1797327044236.jpg',
  story: '/src/assets/images/lumora_editorial_story_1797327044067.jpg',
  tops: '/src/assets/images/lumora_clothing_tops_1797327043807.jpg',
  bottoms: '/src/assets/images/lumora_clothing_bottoms_1797327044807.jpg',
  accessories: '/src/assets/images/lumora_accessories_leather_1797327044698.jpg',
  footwear: '/src/assets/images/lumora_footwear_lifestyle_1797327045562.jpg',
};

export const COLOR_HEX = {
  Black: '#1E1E1E',
  White: '#F8F7F4',
  Beige: '#D8CFC2',
  Oatmeal: '#CFC5B4',
  Stone: '#A9A298',
  Charcoal: '#3E3E40',
  Sand: '#CBBBA4',
  Taupe: '#8C745D',
  Cognac: '#7D5338',
  Ivory: '#EFECE4',
  Amber: '#B57B3A',
};

export const COUPONS = {
  WELCOME10: { code: 'WELCOME10', discountRate: 0.1, label: '10% Welcome Offer' },
  LUMORA15: { code: 'LUMORA15', discountRate: 0.15, label: '15% Seasonal Privilege' },
};

export const CATEGORIES = [
  {
    name: 'Clothing',
    slug: 'Clothing',
    subtitle: 'Tailored linens, organic cottons & knitwear',
    image: BRAND_IMAGES.tops,
    focus: { pos: '50% 50%', scale: 1.02, origin: 'center center' },
  },
  {
    name: 'Accessories',
    slug: 'Accessories',
    subtitle: 'Full-grain leather totes, wallets & bags',
    image: BRAND_IMAGES.accessories,
    focus: { pos: '50% 50%', scale: 1.02, origin: 'center center' },
  },
  {
    name: 'Footwear',
    slug: 'Footwear',
    subtitle: 'Minimalist silhouettes crafted for daily wear',
    image: BRAND_IMAGES.footwear,
    focus: { pos: '28% 58%', scale: 1.38, origin: '22% 58%' },
  },
  {
    name: 'Lifestyle',
    slug: 'Lifestyle',
    subtitle: 'Architectural ceramics & home objects',
    image: BRAND_IMAGES.footwear,
    focus: { pos: '86% 52%', scale: 1.45, origin: '86% 55%' },
  },
];

export const PRODUCTS = [
  {
    id: 'product_001',
    name: 'Essential Oversized Tee',
    category: 'Clothing',
    price: 39,
    oldPrice: 49,
    description:
      'Cut from heavyweight 260gsm organic combed cotton with a relaxed drop-shoulder drape and ribbed mock-neck collar that holds its shape wash after wash.',
    details:
      'Relaxed boxy fit · Pre-shrunk organic cotton jersey · Double-needle hem construction · Designed in our studio.',
    materials: '100% GOTS-Certified Organic Cotton. Machine wash cold, lay flat to dry.',
    image: BRAND_IMAGES.tops,
    focus: { pos: '15% 42%', scale: 1.48, origin: '15% 42%' },
    images: [
      {
        src: BRAND_IMAGES.tops,
        alt: 'Essential Oversized Tee folded in off-white cotton',
        label: 'Studio Front',
        focus: { pos: '15% 42%', scale: 1.48, origin: '15% 42%' },
      },
      {
        src: BRAND_IMAGES.tops,
        alt: 'Essential Oversized Tee alongside capsule tops on travertine',
        label: 'Capsule View',
        focus: { pos: '50% 50%', scale: 1, origin: 'center center' },
      },
      {
        src: BRAND_IMAGES.story,
        alt: 'Essential Oversized Tee in sunlit atelier setting',
        label: 'Atelier Look',
        focus: { pos: '40% 55%', scale: 1.15, origin: '40% 55%' },
      },
    ],
    colors: ['White', 'Black', 'Beige'],
    sizes: ['S', 'M', 'L', 'XL'],
    isNew: false,
    isBestSeller: true,
    rating: 4.8,
    reviewCount: 124,
  },
  {
    id: 'product_002',
    name: 'Minimal Linen Shirt',
    category: 'Clothing',
    price: 65,
    oldPrice: null,
    description:
      'Woven from breathable European flax linen and garment-washed for an effortless, lived-in softness from day one. Features natural mother-of-pearl buttons.',
    details:
      'Tailored relaxed silhouette · French seams · Curved shirttail hem · Breathable summer-to-autumn weight.',
    materials: '100% European Flax Linen. Gentle cold wash, warm steam press.',
    image: BRAND_IMAGES.tops,
    focus: { pos: '46% 52%', scale: 1.52, origin: '46% 52%' },
    images: [
      {
        src: BRAND_IMAGES.tops,
        alt: 'Minimal Linen Shirt in oatmeal flax linen',
        label: 'Studio Detail',
        focus: { pos: '46% 52%', scale: 1.52, origin: '46% 52%' },
      },
      {
        src: BRAND_IMAGES.hero,
        alt: 'Minimal Linen Shirt styled on model in warm sunlight',
        label: 'Editorial Fit',
        focus: { pos: '52% 28%', scale: 1.25, origin: '52% 28%' },
      },
      {
        src: BRAND_IMAGES.story,
        alt: 'Minimal Linen Shirt draped on oak studio bench',
        label: 'Atelier Look',
        focus: { pos: '52% 60%', scale: 1.35, origin: '52% 60%' },
      },
    ],
    colors: ['Oatmeal', 'White', 'Stone'],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    isNew: true,
    isBestSeller: true,
    rating: 4.9,
    reviewCount: 98,
  },
  {
    id: 'product_003',
    name: 'Classic Everyday Hoodie',
    category: 'Clothing',
    price: 79,
    oldPrice: 95,
    description:
      'Engineered from brushed 420gsm loopback cotton fleece with a double-lined structured hood, minimalist metal-free drawcords, and clean welt seams.',
    details:
      'Structured boxy fit · 420gsm heavy brushed fleece · Reinforced rib cuffs · Kangaroo pocket.',
    materials: '85% Organic Cotton, 15% Recycled Polyester. Wash inside out cold.',
    image: BRAND_IMAGES.tops,
    focus: { pos: '84% 52%', scale: 1.46, origin: '84% 52%' },
    images: [
      {
        src: BRAND_IMAGES.tops,
        alt: 'Classic Everyday Hoodie in muted stone fleece',
        label: 'Studio Fold',
        focus: { pos: '84% 52%', scale: 1.46, origin: '84% 52%' },
      },
      {
        src: BRAND_IMAGES.tops,
        alt: 'Classic Everyday Hoodie texture view on stone table',
        label: 'Fabric Grain',
        focus: { pos: '75% 50%', scale: 1.1, origin: '75% 50%' },
      },
      {
        src: BRAND_IMAGES.story,
        alt: 'Classic Everyday Hoodie showroom pairing',
        label: 'Showroom',
        focus: { pos: '35% 50%', scale: 1.2, origin: '35% 50%' },
      },
    ],
    colors: ['Stone', 'Black', 'Oatmeal'],
    sizes: ['S', 'M', 'L', 'XL'],
    isNew: false,
    isBestSeller: true,
    rating: 4.9,
    reviewCount: 162,
  },
  {
    id: 'product_004',
    name: 'Structured Tote Bag',
    category: 'Accessories',
    price: 49,
    oldPrice: null,
    description:
      'Architectural carryall crafted in pebbled vegetable-tanned leather with reinforced rolled handles, suede-bonded interior, and padded 14-inch laptop sleeve.',
    details:
      'Fits 14" laptop · Detachable crossbody strap · Brass protective feet · Internal zip pocket.',
    materials: '100% Full-Grain Pebbled Leather with cotton twill lining. Wipe with dry soft cloth.',
    image: BRAND_IMAGES.accessories,
    focus: { pos: '24% 48%', scale: 1.38, origin: '24% 48%' },
    images: [
      {
        src: BRAND_IMAGES.accessories,
        alt: 'Structured Tote Bag in warm cognac-taupe leather',
        label: 'Front Profile',
        focus: { pos: '24% 48%', scale: 1.38, origin: '24% 48%' },
      },
      {
        src: BRAND_IMAGES.story,
        alt: 'Structured Tote Bag styled on oak bench in sunlight',
        label: 'Editorial View',
        focus: { pos: '72% 45%', scale: 1.4, origin: '72% 45%' },
      },
      {
        src: BRAND_IMAGES.accessories,
        alt: 'Structured Tote Bag alongside small leather goods',
        label: 'Collection Scale',
        focus: { pos: '50% 50%', scale: 1, origin: 'center center' },
      },
    ],
    colors: ['Taupe', 'Cognac', 'Black'],
    sizes: ['One Size'],
    isNew: false,
    isBestSeller: true,
    rating: 4.8,
    reviewCount: 84,
  },
  {
    id: 'product_005',
    name: 'Minimal Leather Wallet',
    category: 'Accessories',
    price: 45,
    oldPrice: null,
    description:
      'Slim-profile bifold wallet crafted from smooth Italian calfskin with hand-painted edges, six precision-cut card slots, and a full-length currency compartment.',
    details:
      '6 card slots + 2 hidden slip pockets · RFID shielding lining · Dimensions: 11 × 8.5 cm.',
    materials: '100% Smooth Italian Calfskin Leather. Condition periodically with neutral balm.',
    image: BRAND_IMAGES.accessories,
    focus: { pos: '52% 68%', scale: 1.75, origin: '52% 68%' },
    images: [
      {
        src: BRAND_IMAGES.accessories,
        alt: 'Minimal Leather Wallet in matte black calfskin',
        label: 'Close-Up',
        focus: { pos: '52% 68%', scale: 1.75, origin: '52% 68%' },
      },
      {
        src: BRAND_IMAGES.accessories,
        alt: 'Minimal Leather Wallet with matching leather accessories',
        label: 'Studio Context',
        focus: { pos: '50% 50%', scale: 1.05, origin: 'center center' },
      },
      {
        src: BRAND_IMAGES.story,
        alt: 'Minimal Leather Wallet atelier still life',
        label: 'Lookbook',
        focus: { pos: '68% 65%', scale: 1.2, origin: '68% 65%' },
      },
    ],
    colors: ['Black', 'Cognac', 'Taupe'],
    sizes: ['One Size'],
    isNew: false,
    isBestSeller: true,
    rating: 4.7,
    reviewCount: 71,
  },
  {
    id: 'product_006',
    name: 'Everyday Sneakers',
    category: 'Footwear',
    price: 89,
    oldPrice: 110,
    description:
      'Clean low-top court silhouette handcrafted from supple full-grain Nappa leather, lined in breathable calfskin over a cushioned natural gum-rubber cupsole.',
    details:
      'Margom-grade natural rubber sole · Waxed organic cotton laces · Removable Ortholite footbed.',
    materials: 'Upper: Full-Grain Leather. Lining: Soft Calfskin. Outsole: Natural Rubber.',
    image: BRAND_IMAGES.footwear,
    focus: { pos: '34% 55%', scale: 1.42, origin: '30% 55%' },
    images: [
      {
        src: BRAND_IMAGES.footwear,
        alt: 'Everyday Sneakers in ivory leather with gum sole',
        label: 'Side Profile',
        focus: { pos: '34% 55%', scale: 1.42, origin: '30% 55%' },
      },
      {
        src: BRAND_IMAGES.footwear,
        alt: 'Everyday Sneakers on travertine stone plinth',
        label: 'Studio Wide',
        focus: { pos: '50% 50%', scale: 1, origin: 'center center' },
      },
      {
        src: BRAND_IMAGES.hero,
        alt: 'Everyday Sneakers worn with tailored neutral trousers',
        label: 'Styled Look',
        focus: { pos: '52% 85%', scale: 1.45, origin: '52% 85%' },
      },
    ],
    colors: ['Ivory', 'Sand', 'Black'],
    sizes: ['38', '39', '40', '41', '42', '43', '44'],
    isNew: true,
    isBestSeller: true,
    rating: 4.9,
    reviewCount: 205,
  },
  {
    id: 'product_007',
    name: 'Relaxed Cotton Pants',
    category: 'Clothing',
    price: 59,
    oldPrice: null,
    description:
      'Double-pleated wide-taper trousers tailored from dense organic cotton twill with a crisp drape, horn-style buttons, and subtle side-tab waist adjusters.',
    details:
      'High-mid rise · Double front pleats · Relaxed tapered leg · Side slash pockets & buttoned welt back pockets.',
    materials: '100% Brushed Organic Cotton Twill. Machine wash cold, hang dry.',
    image: BRAND_IMAGES.bottoms,
    focus: { pos: '28% 45%', scale: 1.55, origin: '28% 45%' },
    images: [
      {
        src: BRAND_IMAGES.bottoms,
        alt: 'Relaxed Cotton Pants folded in sand beige twill',
        label: 'Detail View',
        focus: { pos: '28% 45%', scale: 1.55, origin: '28% 45%' },
      },
      {
        src: BRAND_IMAGES.hero,
        alt: 'Relaxed Cotton Pants worn with oatmeal linen shirt',
        label: 'On Model',
        focus: { pos: '52% 65%', scale: 1.35, origin: '52% 65%' },
      },
      {
        src: BRAND_IMAGES.bottoms,
        alt: 'Relaxed Cotton Pants styled on pedestal',
        label: 'Studio Wide',
        focus: { pos: '50% 50%', scale: 1, origin: 'center center' },
      },
    ],
    colors: ['Sand', 'Black', 'Stone'],
    sizes: ['28', '30', '32', '34', '36'],
    isNew: false,
    isBestSeller: true,
    rating: 4.8,
    reviewCount: 112,
  },
  {
    id: 'product_008',
    name: 'Modern Crossbody Bag',
    category: 'Accessories',
    price: 69,
    oldPrice: 82,
    description:
      'Minimalist flap crossbody sculpted from lightly grained leather with brushed gold-tone clasp hardware, accordion gussets, and an adjustable shoulder strap.',
    details:
      'Adjustable strap drop 42–56 cm · Magnetic concealed clasp · Interior card divider.',
    materials: '100% Grained Calfskin Leather. Store in included cotton dust bag.',
    image: BRAND_IMAGES.accessories,
    focus: { pos: '76% 56%', scale: 1.55, origin: '76% 56%' },
    images: [
      {
        src: BRAND_IMAGES.accessories,
        alt: 'Modern Crossbody Bag in sand grained leather',
        label: 'Front View',
        focus: { pos: '76% 56%', scale: 1.55, origin: '76% 56%' },
      },
      {
        src: BRAND_IMAGES.accessories,
        alt: 'Modern Crossbody Bag alongside leather collection',
        label: 'Studio Wide',
        focus: { pos: '50% 50%', scale: 1, origin: 'center center' },
      },
      {
        src: BRAND_IMAGES.story,
        alt: 'Modern Crossbody Bag aesthetic pairing',
        label: 'Atelier',
        focus: { pos: '70% 50%', scale: 1.15, origin: '70% 50%' },
      },
    ],
    colors: ['Sand', 'Taupe', 'Black'],
    sizes: ['One Size'],
    isNew: true,
    isBestSeller: true,
    rating: 4.9,
    reviewCount: 64,
  },
  {
    id: 'product_009',
    name: 'Architectural Wool Overshirt',
    category: 'Clothing',
    price: 115,
    oldPrice: 135,
    description:
      'Transitional layering piece tailored in double-faced brushed wool blend with twin utility chest pockets, horn buttons, and an unlined architectural silhouette.',
    details:
      'Boxy outer layer cut · Twin buttoned flap pockets · Reinforced collar stand.',
    materials: '70% Virgin Wool, 30% Recycled Polyamide. Dry clean only.',
    image: BRAND_IMAGES.bottoms,
    focus: { pos: '54% 44%', scale: 1.65, origin: '54% 44%' },
    images: [
      {
        src: BRAND_IMAGES.bottoms,
        alt: 'Architectural Wool Overshirt in charcoal wool',
        label: 'Studio Front',
        focus: { pos: '54% 44%', scale: 1.65, origin: '54% 44%' },
      },
      {
        src: BRAND_IMAGES.bottoms,
        alt: 'Architectural Wool Overshirt with trousers and knitwear',
        label: 'Capsule Flatlay',
        focus: { pos: '50% 50%', scale: 1, origin: 'center center' },
      },
      {
        src: BRAND_IMAGES.story,
        alt: 'Architectural Wool Overshirt draped in showroom',
        label: 'Showroom',
        focus: { pos: '15% 32%', scale: 1.6, origin: '15% 32%' },
      },
    ],
    colors: ['Charcoal', 'Stone', 'Black'],
    sizes: ['S', 'M', 'L', 'XL'],
    isNew: true,
    isBestSeller: false,
    rating: 4.9,
    reviewCount: 37,
  },
  {
    id: 'product_010',
    name: 'Fine Merino Crewneck',
    category: 'Clothing',
    price: 92,
    oldPrice: null,
    description:
      '12-gauge extra-fine Australian merino wool sweater featuring a saddle shoulder seam, dense ribbed trims, and natural temperature regulation year-round.',
    details:
      'Lightweight 12-gauge knit · Anti-pilling combed yarns · Ribbed collar, cuffs, and hem.',
    materials: '100% Extra-Fine RWS Merino Wool. Hand wash cold, dry flat.',
    image: BRAND_IMAGES.bottoms,
    focus: { pos: '72% 46%', scale: 1.6, origin: '72% 46%' },
    images: [
      {
        src: BRAND_IMAGES.bottoms,
        alt: 'Fine Merino Crewneck in deep charcoal knit',
        label: 'Studio Fold',
        focus: { pos: '72% 46%', scale: 1.6, origin: '72% 46%' },
      },
      {
        src: BRAND_IMAGES.story,
        alt: 'Fine Merino Crewneck draped over oak bench',
        label: 'Atelier Drape',
        focus: { pos: '44% 52%', scale: 1.4, origin: '44% 52%' },
      },
      {
        src: BRAND_IMAGES.bottoms,
        alt: 'Fine Merino Crewneck capsule pairing',
        label: 'Capsule View',
        focus: { pos: '50% 50%', scale: 1, origin: 'center center' },
      },
    ],
    colors: ['Charcoal', 'Ivory', 'Oatmeal'],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    isNew: true,
    isBestSeller: false,
    rating: 4.8,
    reviewCount: 45,
  },
  {
    id: 'product_011',
    name: 'Travertine Ceramic Vessel',
    category: 'Lifestyle',
    price: 42,
    oldPrice: null,
    description:
      'Wheel-thrown raw stoneware vase finished in an unglazed sand-speckled matte mineral texture, designed for dried botanicals or sculptural shelf presence.',
    details:
      'Watertight glazed interior · Hand-finished raw exterior · Height: 16 cm, Diameter: 13 cm.',
    materials: '100% High-Fired Stoneware Clay. Hand wash gently.',
    image: BRAND_IMAGES.footwear,
    focus: { pos: '73% 48%', scale: 1.95, origin: '73% 48%' },
    images: [
      {
        src: BRAND_IMAGES.footwear,
        alt: 'Travertine Ceramic Vessel matte stoneware pot',
        label: 'Object Study',
        focus: { pos: '73% 48%', scale: 1.95, origin: '73% 48%' },
      },
      {
        src: BRAND_IMAGES.footwear,
        alt: 'Travertine Ceramic Vessel on stone block',
        label: 'Room Context',
        focus: { pos: '78% 52%', scale: 1.25, origin: '78% 52%' },
      },
      {
        src: BRAND_IMAGES.story,
        alt: 'Travertine Ceramic Vessel in sunlit interior',
        label: 'Interior Pair',
        focus: { pos: '86% 56%', scale: 1.75, origin: '86% 56%' },
      },
    ],
    colors: ['Beige', 'Stone'],
    sizes: ['One Size'],
    isNew: true,
    isBestSeller: false,
    rating: 4.9,
    reviewCount: 29,
  },
  {
    id: 'product_012',
    name: 'Cedar & Amber Glass Candle',
    category: 'Lifestyle',
    price: 38,
    oldPrice: null,
    description:
      'Hand-poured soy and coconut wax candle housed in a faceted architectural amber glass vessel. Notes of Atlas cedarwood, warm labdanum amber, and smoked vetiver.',
    details:
      '55-hour clean burn time · Cotton braided wick · Reusable faceted glass jar (240g).',
    materials: 'Natural Soy-Coconut Wax Blend, Fine Fragrance Oils, Recyclable Amber Glass.',
    image: BRAND_IMAGES.footwear,
    focus: { pos: '88% 56%', scale: 2.05, origin: '88% 56%' },
    images: [
      {
        src: BRAND_IMAGES.footwear,
        alt: 'Cedar & Amber Glass Candle in faceted amber jar',
        label: 'Vessel Detail',
        focus: { pos: '88% 56%', scale: 2.05, origin: '88% 56%' },
      },
      {
        src: BRAND_IMAGES.footwear,
        alt: 'Cedar & Amber Glass Candle styled with stoneware',
        label: 'Tabletop Scene',
        focus: { pos: '75% 52%', scale: 1.2, origin: '75% 52%' },
      },
      {
        src: BRAND_IMAGES.story,
        alt: 'Cedar & Amber Glass Candle living atmosphere',
        label: 'Atmosphere',
        focus: { pos: '60% 50%', scale: 1.05, origin: 'center center' },
      },
    ],
    colors: ['Amber'],
    sizes: ['240g'],
    isNew: true,
    isBestSeller: false,
    rating: 4.8,
    reviewCount: 52,
  },
];

export function formatCurrency(amount) {
  return `$${Number(amount).toFixed(2).replace(/\.00$/, '')}`;
}

export function getProductById(id) {
  return PRODUCTS.find((p) => p.id === id) || null;
}
