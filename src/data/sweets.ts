export type TreatCategory = 'Signature Confections' | 'Pastries & Tarts' | 'Gift Collections';

export interface TreatItem {
  id: string;
  name: string;
  category: TreatCategory;
  portionLabel: string;
  servingsPerUnit: number;
  price: number;
  tastingNote: string;
  description: string;
  ingredients: string[];
  allergens: string[];
  shelfLife: string;
  dietaryTags: string[];
  imageUrl?: string;
  illustrationType?: 'atelier-box' | 'dessert-tower';
  featuredNote?: string;
}

export interface CraftPillar {
  number: string;
  title: string;
  description: string;
}

export interface CustomOrderItem {
  treatId: string;
  quantity: number;
}

export type OccasionType =
  | 'Wedding & Milestone'
  | 'Corporate Gifting'
  | 'Dinner & Birthday'
  | 'Seasonal Assortment';

export type TimeWindow = 'Morning (9:00 – 12:00)' | 'Afternoon (12:00 – 16:00)' | 'Evening (16:00 – 18:30)';

export type FulfillmentMethod = 'Bakery Pickup' | 'Local Chilled Delivery';

export interface CustomBooking {
  id: string;
  createdAt: string;
  occasion: OccasionType;
  guestCount: number;
  items: CustomOrderItem[];
  bespokeNotes: string;
  eventDate: string;
  timeWindow: TimeWindow;
  fulfillment: FulfillmentMethod;
  deliveryAddress: string;
  dietaryOptions: string[];
  ribbonMessage: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  subtotal: number;
  deliveryFee: number;
  total: number;
  status: 'Confirmed — Pending Tasting' | 'Confirmed — Scheduled';
}

export const HERO_IMAGE_URL = '/src/assets/images/hero_artisanal_sweets_1796151255466.jpg';
export const CRAFT_IMAGE_URL = '/src/assets/images/craft_patisserie_bench_1796151256168.jpg';

export const TREATS_CATALOG: TreatItem[] = [
  {
    id: 'pistachio-rosewater-tarts',
    name: 'Pistachio & Rosewater Tarts',
    category: 'Pastries & Tarts',
    portionLabel: 'Box of 6',
    servingsPerUnit: 6,
    price: 34,
    tastingNote: 'Roasted Bronte pistachio frangipane glazed with Damask rosewater.',
    description:
      'Crisp cultured-butter pate sucree shells filled with stone-ground pistachio cream, finished with a whisper of Damask rosewater glaze and hand-crushed roasted kernels.',
    ingredients: [
      'Cultured Normandy butter',
      'Bronte green pistachios',
      'Damask rosewater',
      'Organic almond flour',
      'Pasture-raised egg yolks',
      'Unrefined cane sugar',
    ],
    allergens: ['Tree Nuts (Pistachio, Almond)', 'Dairy', 'Wheat', 'Eggs'],
    shelfLife: 'Best enjoyed within 48 hours refrigerated; bring to room temperature 20 min prior.',
    dietaryTags: ['Vegetarian'],
    imageUrl: '/src/assets/images/treat_pistachio_tart_1796151258040.jpg',
    featuredNote: 'House Favorite',
  },
  {
    id: 'saffron-cardamom-fudge',
    name: 'Saffron Cardamom Milk Fudge',
    category: 'Signature Confections',
    portionLabel: '12 Squares',
    servingsPerUnit: 12,
    price: 28,
    tastingNote: 'Slow-reduced whole milk steeped with Kashmiri saffron and green cardamom.',
    description:
      'Our contemporary take on classic milk fudge. Whole grass-fed milk is gently reduced for three hours in copper kettles with hand-crushed Malabar cardamom pods, steeped saffron threads, and toasted almond slivers.',
    ingredients: [
      'Grass-fed whole milk',
      'Kashmiri Mongra saffron',
      'Green Malabar cardamom',
      'Toasted California almonds',
      'Clarified cultured butter',
      'Edible 24k gold leaf',
    ],
    allergens: ['Dairy', 'Tree Nuts (Almond)'],
    shelfLife: '7 days in an airtight tin at cool room temperature or 14 days chilled.',
    dietaryTags: ['Eggless', 'Gluten-Free'],
    imageUrl: '/src/assets/images/treat_saffron_fudge_1796151256329.jpg',
    featuredNote: 'Eggless & Gluten-Free',
  },
  {
    id: 'noisette-sea-salt-bonbons',
    name: 'Noisette & Sea Salt Bonbons',
    category: 'Signature Confections',
    portionLabel: '16 Pieces',
    servingsPerUnit: 16,
    price: 38,
    tastingNote: '70% single-origin dark chocolate shells with Piedmont hazelnut praline.',
    description:
      'Tempered single-origin dark chocolate enrobing slow-caramelized Piedmont hazelnut gianduja alongside salted burnt-sugar caramel truffles dusted with flaky sea salt.',
    ingredients: [
      '70% Ecuadorian dark chocolate',
      'Roasted Piedmont hazelnuts',
      'Heavy whipping cream',
      'Maldon flaky sea salt',
      'Madagascar vanilla bean',
    ],
    allergens: ['Tree Nuts (Hazelnut)', 'Dairy', 'Soy Lecithin'],
    shelfLife: '14 days stored between 60°F and 66°F away from direct sunlight.',
    dietaryTags: ['Eggless', 'Gluten-Free'],
    imageUrl: '/src/assets/images/treat_hazelnut_bonbons_1796151256555.jpg',
  },
  {
    id: 'blackberry-vanilla-millefeuille',
    name: 'Blackberry Vanilla Mille-Feuille',
    category: 'Pastries & Tarts',
    portionLabel: '4 Portions',
    servingsPerUnit: 4,
    price: 32,
    tastingNote: 'Caramelized inverted puff pastry layered with Madagascar vanilla mascarpone.',
    description:
      'Three whisper-thin sheets of caramelized inverted puff pastry baked fresh each morning, piped to order with whipped Madagascar vanilla bean diplomat cream and seasonal Oregon blackberries.',
    ingredients: [
      'French cultured butter',
      'Heirloom pastry flour',
      'Mascarpone & heavy cream',
      'Madagascar Bourbon vanilla pods',
      'Fresh blackberries',
    ],
    allergens: ['Dairy', 'Wheat', 'Eggs'],
    shelfLife: 'Best served the same day within 8 hours of assembly for peak pastry crispness.',
    dietaryTags: ['Vegetarian'],
    imageUrl: '/src/assets/images/treat_berry_millefeuille_1796151258292.jpg',
    featuredNote: 'Made Morning-Of',
  },
  {
    id: 'atelier-tasting-box',
    name: 'The Atelier Tasting Box',
    category: 'Gift Collections',
    portionLabel: '24 Assorted Pieces',
    servingsPerUnit: 24,
    price: 56,
    tastingNote: 'Curated ribboned presentation uniting our fudge, bonbons, and fruit jellies.',
    description:
      'Designed for hosts, executive gifting, and dinner tables. Includes 8 Saffron Cardamom Squares, 8 Noisette & Sea Salt Bonbons, and 8 Passionfruit Pâte de Fruit packed in our matte linen rigid box with custom ribbon note.',
    ingredients: [
      'Assorted signature confections',
      'Passionfruit & Meyer lemon puree',
      'Single-origin dark chocolate',
      'Whole spices & roasted nuts',
    ],
    allergens: ['Dairy', 'Tree Nuts (Almond, Hazelnut, Pistachio)'],
    shelfLife: '10 days at cool room temperature.',
    dietaryTags: ['Eggless', 'Gluten-Free'],
    illustrationType: 'atelier-box',
    featuredNote: 'Custom Ribbon Included',
  },
  {
    id: 'celebration-dessert-tower',
    name: 'Celebration Dessert Tower',
    category: 'Gift Collections',
    portionLabel: 'Serves 25–30',
    servingsPerUnit: 28,
    price: 165,
    tastingNote: 'Three-tier curated display of mini tarts, saffron squares, and truffles.',
    description:
      'Built for intimate weddings, milestone dinners, and studio launches. Arrives ready to display with 12 mini Pistachio Rosewater Tarts, 16 Saffron Cardamom Squares, and 16 Dark Chocolate Bonbons.',
    ingredients: [
      'Mini Pistachio Rosewater Tarts',
      'Saffron Cardamom Milk Fudge',
      'Noisette & Sea Salt Bonbons',
      'Edible seasonal florals',
    ],
    allergens: ['Dairy', 'Wheat', 'Eggs', 'Tree Nuts'],
    shelfLife: 'Delivered or picked up chilled on your celebration morning.',
    dietaryTags: ['Bespoke Centerpiece'],
    illustrationType: 'dessert-tower',
    featuredNote: 'Event Centerpiece',
  },
];

export const CRAFT_PILLARS: CraftPillar[] = [
  {
    number: '01',
    title: 'Single-Origin Botanicals & Cultured Dairy',
    description:
      'We steep whole Kashmiri saffron threads overnight, grind Malabar green cardamom fresh each morning, and laminate with high-fat cultured butter.',
  },
  {
    number: '02',
    title: 'Restrained, Balanced Sweetness',
    description:
      'Every recipe lowers refined sugar by 30% compared to traditional confections so toasted nuts, bright citrus, and floral infusions remain unmistakable.',
  },
  {
    number: '03',
    title: 'Hand-Finished Strictly to Order',
    description:
      'Nothing sits in cold storage for weeks. Custom boxes, celebration towers, and pastries are tempered, piped, and ribboned within hours of pickup.',
  },
];

export const SERVICE_HIGHLIGHTS = [
  { label: '01. Small-Batch Daily', detail: 'Cooked in 4kg copper pans every morning' },
  { label: '02. Real Botanicals', detail: 'Zero artificial extracts or syrups' },
  { label: '03. Dietary Flexibility', detail: 'Eggless and nut-free prep on request' },
  { label: '04. 48-Hour Custom Lead', detail: 'Guaranteed freshness for every event' },
];
