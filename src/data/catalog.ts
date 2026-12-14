export type ProductCategory = 'all' | 'pantry' | 'breakfast' | 'beverages' | 'household';

export type PackTypeFilter = 'all' | 'single' | 'bulk';

export type ProductVisualKind =
  | 'cooking-oil'
  | 'sugar'
  | 'roller-meal'
  | 'rice'
  | 'cereal-box'
  | 'milk-powder'
  | 'tea-box'
  | 'beans-can'
  | 'noodles'
  | 'jam-jar'
  | 'chips'
  | 'biscuits'
  | 'milk-sachet'
  | 'juice-pack'
  | 'soda-bottle'
  | 'maheu'
  | 'washing-powder'
  | 'soap'
  | 'toothpaste';

export interface ProductVariant {
  id: string;
  label: string;
  price: number;
  isBulk: boolean;
}

export interface Product {
  id: string;
  name: string;
  brand: string;
  category: Exclude<ProductCategory, 'all'>;
  description: string;
  visualKind: ProductVisualKind;
  accentColor: string;
  imageUrl?: string;
  featured?: boolean;
  inStock: boolean;
  variants: ProductVariant[];
}

export const CATEGORY_LABELS: Record<ProductCategory, string> = {
  all: 'All Aisles',
  pantry: 'Pantry & Cooking',
  breakfast: 'Breakfast & Cereal',
  beverages: 'Drinks & Snacks',
  household: 'Household & Care',
};

export const PRODUCTS: Product[] = [
  {
    id: 'pure-drop-oil',
    name: 'Pure Drop Cooking Oil',
    brand: 'Pure Drop',
    category: 'pantry',
    description: 'Triple-refined pure vegetable cooking oil for daily family meals and bulk kitchens.',
    visualKind: 'cooking-oil',
    accentColor: '#CA8A04',
    imageUrl: '/assets/aistudio/images__2__7504e641.jpg',
    featured: true,
    inStock: true,
    variants: [
      { id: 'pure-drop-case', label: 'Case (8 × 2L)', price: 28.0, isBulk: true },
      { id: 'pure-drop-2l', label: 'Single 2L Bottle', price: 3.75, isBulk: false },
    ],
  },
  {
    id: 'golden-glow-oil',
    name: 'Golden Glow Cooking Oil',
    brand: 'Golden Glow',
    category: 'pantry',
    description: 'Cholesterol-free refined cooking oil stocked in single 2L bottles and full 8-pack cases.',
    visualKind: 'cooking-oil',
    accentColor: '#D97706',
    inStock: true,
    variants: [
      { id: 'golden-glow-case', label: 'Case (8 × 2L)', price: 27.7, isBulk: true },
      { id: 'golden-glow-2l', label: 'Single 2L Bottle', price: 3.65, isBulk: false },
    ],
  },
  {
    id: 'raha-star-oil',
    name: 'Raha Star Cooking Oil',
    brand: 'Raha Star',
    category: 'pantry',
    description: 'Trusted cooking oil in heavy-duty 12-bottle wholesale cartons or single 2L bottles.',
    visualKind: 'cooking-oil',
    accentColor: '#DC2626',
    inStock: true,
    variants: [
      { id: 'raha-case', label: 'Case (12 × 2L)', price: 41.5, isBulk: true },
      { id: 'raha-2l', label: 'Single 2L Bottle', price: 3.65, isBulk: false },
    ],
  },
  {
    id: 'huletts-sugar',
    name: 'Huletts SunSweet Brown Sugar',
    brand: 'Huletts',
    category: 'pantry',
    description: 'Fortified natural brown sugar for tea, baking, and everyday household pantry use.',
    visualKind: 'sugar',
    accentColor: '#1D4ED8',
    imageUrl: '/assets/aistudio/images__3__f8c2d610.jpg',
    featured: true,
    inStock: true,
    variants: [
      { id: 'huletts-2kg', label: 'Family Pack (2kg)', price: 2.75, isBulk: false },
      { id: 'huletts-10kg', label: 'Bale (5 × 2kg)', price: 18.0, isBulk: true },
      { id: 'huletts-bale-lg', label: 'Bulk Bale (12.5kg)', price: 25.5, isBulk: true },
    ],
  },
  {
    id: 'pearlenta-maize-meal',
    name: 'Pearlenta Super Refined Maize Meal',
    brand: 'Pearlenta',
    category: 'pantry',
    description: 'Red Seal super refined white maize meal in 10kg family bags and bulk multi-bag orders.',
    visualKind: 'roller-meal',
    accentColor: '#0284C7',
    imageUrl: '/assets/aistudio/images__4__cb8a4d27.jpg',
    featured: true,
    inStock: true,
    variants: [
      { id: 'pearlenta-10kg', label: '10kg Bag', price: 7.2, isBulk: false },
      { id: 'pearlenta-50kg-bale', label: 'Bulk (5 × 10kg)', price: 35.0, isBulk: true },
    ],
  },
  {
    id: 'silo-roller-meal',
    name: 'Silo Super Roller Meal',
    brand: 'Silo',
    category: 'pantry',
    description: 'Fortified white maize roller meal milled for smooth, rich daily sadza.',
    visualKind: 'roller-meal',
    accentColor: '#15803D',
    featured: true,
    inStock: true,
    variants: [
      { id: 'silo-10kg', label: '10kg Bag', price: 6.5, isBulk: false },
      { id: 'silo-50kg-bale', label: 'Bulk (5 × 10kg)', price: 31.5, isBulk: true },
    ],
  },
  {
    id: 'white-rice',
    name: 'White Long Grain Rice',
    brand: 'Cook More',
    category: 'pantry',
    description: 'Clean, non-sticky long grain white rice available in 2kg family packs and full bales.',
    visualKind: 'rice',
    accentColor: '#0F766E',
    inStock: true,
    variants: [
      { id: 'rice-2kg', label: '2kg Pack', price: 2.3, isBulk: false },
      { id: 'rice-bale-19', label: '10kg Bale', price: 19.0, isBulk: true },
      { id: 'rice-cookmore-bale', label: 'Cook More Bale', price: 20.5, isBulk: true },
    ],
  },
  {
    id: 'montys-baked-beans',
    name: "Monty's Baked Beans in Tomato Sauce",
    brand: "Monty's",
    category: 'pantry',
    description: 'Hearty baked beans in rich tomato sauce—perfect for quick breakfasts and stews.',
    visualKind: 'beans-can',
    accentColor: '#EA580C',
    inStock: true,
    variants: [
      { id: 'montys-case', label: 'Tray (12 × 410g)', price: 8.75, isBulk: true },
      { id: 'montys-single', label: 'Single 410g Tin', price: 0.85, isBulk: false },
    ],
  },
  {
    id: 'kelloggs-noodles',
    name: "Kellogg's Beef Instant Noodles",
    brand: "Kellogg's",
    category: 'pantry',
    description: 'Quick-cook beef flavored instant noodles stocked in convenient 8-pack cartons.',
    visualKind: 'noodles',
    accentColor: '#B45309',
    inStock: true,
    variants: [
      { id: 'noodles-box', label: 'Carton (8 × 70g)', price: 4.5, isBulk: false },
      { id: 'noodles-master', label: 'Master (5 Cartons)', price: 21.5, isBulk: true },
    ],
  },
  {
    id: 'boom-instant-pasta',
    name: 'Boom Instant Pasta',
    brand: 'Boom',
    category: 'pantry',
    description: 'Fast, flavorful pantry pasta packs ideal for students, families, and tuckshops.',
    visualKind: 'noodles',
    accentColor: '#1E40AF',
    inStock: true,
    variants: [
      { id: 'boom-pasta-box', label: 'Box (20 × 150g)', price: 8.8, isBulk: true },
      { id: 'boom-pasta-pack', label: 'Single 150g Pack', price: 0.55, isBulk: false },
    ],
  },
  {
    id: 'nestle-everyday',
    name: 'Nestlé EveryDay Milk Powder',
    brand: 'Nestlé',
    category: 'breakfast',
    description: 'Creamy instant dairy creamer and milk powder for rich tea, coffee, and porridge.',
    visualKind: 'milk-powder',
    accentColor: '#B91C1C',
    featured: true,
    inStock: true,
    variants: [
      { id: 'everyday-half', label: 'Half Box (12 × 400g)', price: 38.0, isBulk: true },
      { id: 'everyday-full', label: 'Full Box (24 × 400g)', price: 76.0, isBulk: true },
      { id: 'everyday-single', label: 'Single 400g Pack', price: 3.45, isBulk: false },
    ],
  },
  {
    id: 'nestle-cerevita',
    name: 'Nestlé Cerevita Instant Cereal',
    brand: 'Nestlé',
    category: 'breakfast',
    description: 'Nutritious multi-grain instant breakfast cereal fortified with iron and vitamins.',
    visualKind: 'cereal-box',
    accentColor: '#C2410C',
    featured: true,
    inStock: true,
    variants: [
      { id: 'cerevita-half', label: 'Half Box', price: 32.5, isBulk: true },
      { id: 'cerevita-full', label: 'Full Box', price: 65.0, isBulk: true },
      { id: 'cerevita-single', label: 'Single 500g Box', price: 3.1, isBulk: false },
    ],
  },
  {
    id: 'nestle-cerelac',
    name: 'Nestlé Cerelac Wheat Infant Cereal',
    brand: 'Nestlé',
    category: 'breakfast',
    description: 'Smooth wheat baby cereal with milk—gentle, nourishing first food for toddlers.',
    visualKind: 'cereal-box',
    accentColor: '#DC2626',
    inStock: true,
    variants: [
      { id: 'cerelac-pack', label: 'Twin Pack', price: 11.0, isBulk: false },
      { id: 'cerelac-case', label: 'Wholesale Case', price: 64.0, isBulk: true },
    ],
  },
  {
    id: 'quick-brew-tea',
    name: 'Quick Brew Tea Bags',
    brand: 'Quick Brew',
    category: 'breakfast',
    description: 'Strong, full-bodied black tea bags packed for rich everyday morning brews.',
    visualKind: 'tea-box',
    accentColor: '#B91C1C',
    inStock: true,
    variants: [
      { id: 'quickbrew-100', label: 'Box (100 Tea Bags)', price: 2.75, isBulk: false },
      { id: 'quickbrew-case', label: 'Outer Case (12 Boxes)', price: 31.5, isBulk: true },
    ],
  },
  {
    id: 'sun-jam',
    name: 'Sun Mixed Fruit Jam',
    brand: 'Sun Jam',
    category: 'breakfast',
    description: 'Sweet spreadable fruit jam stocked in family jars and 12-jar wholesale trays.',
    visualKind: 'jam-jar',
    accentColor: '#D97706',
    inStock: true,
    variants: [
      { id: 'sun-jam-single', label: 'Single 900g Jar', price: 1.6, isBulk: false },
      { id: 'sun-jam-tray', label: 'Wholesale Tray (12)', price: 17.0, isBulk: true },
    ],
  },
  {
    id: 'dendairy-milk',
    name: 'Dendairy Full Cream Milk',
    brand: 'Dendairy',
    category: 'beverages',
    description: 'Long-life UHT full cream milk in convenient 250ml sachets and 1L cartons.',
    visualKind: 'milk-sachet',
    accentColor: '#1D4ED8',
    featured: true,
    inStock: true,
    variants: [
      { id: 'dendairy-24', label: 'Case (24 × 250ml)', price: 8.0, isBulk: true },
      { id: 'dendairy-1l', label: 'Single 1L Carton', price: 1.65, isBulk: false },
    ],
  },
  {
    id: 'revive-fruit-mix',
    name: 'Revive Dairy Fruit Mix',
    brand: 'Revive',
    category: 'beverages',
    description: 'Chilled tropical dairy fruit blend ready for school lunches and road trips.',
    visualKind: 'juice-pack',
    accentColor: '#EA580C',
    inStock: true,
    variants: [
      { id: 'revive-6pack', label: '6-Pack (500ml)', price: 5.0, isBulk: false },
      { id: 'revive-case', label: 'Case (24 × 500ml)', price: 19.2, isBulk: true },
    ],
  },
  {
    id: 'bally-cream-soda',
    name: 'Bally House Cream Soda',
    brand: 'Bally House',
    category: 'beverages',
    description: 'Crisp sparkling green cream soda bottled in 2-litre family sharing sizes.',
    visualKind: 'soda-bottle',
    accentColor: '#16A34A',
    inStock: true,
    variants: [
      { id: 'bally-6x2l', label: 'Pack (6 × 2L)', price: 10.8, isBulk: true },
      { id: 'bally-single', label: 'Single 2L Bottle', price: 1.95, isBulk: false },
    ],
  },
  {
    id: 'maheu-tray',
    name: 'Traditional Creamy Maheu',
    brand: 'Pfuko / Revive',
    category: 'beverages',
    description: 'Wholesome, filling fermented maize beverage in easy-carry 250ml cartons.',
    visualKind: 'maheu',
    accentColor: '#DB2777',
    inStock: true,
    variants: [
      { id: 'maheu-24', label: 'Tray (24 × 250ml)', price: 7.85, isBulk: true },
      { id: 'maheu-6', label: '6-Pack (250ml)', price: 2.2, isBulk: false },
    ],
  },
  {
    id: 'frimax-chips',
    name: 'Frimax Potato Crisps',
    brand: 'Frimax',
    category: 'beverages',
    description: 'Crunchy golden potato chips stocked fresh in full retail display boxes.',
    visualKind: 'chips',
    accentColor: '#9F1239',
    inStock: true,
    variants: [
      { id: 'frimax-box', label: 'Full Box (24 Packs)', price: 17.0, isBulk: true },
      { id: 'frimax-4pack', label: '4-Pack Bundle', price: 3.0, isBulk: false },
    ],
  },
  {
    id: 'chefkams-biscuits',
    name: 'Chef Kams Chocolate Coated Biscuits',
    brand: 'Chef Kams',
    category: 'beverages',
    description: 'Rich cocoa-coated crunch biscuits ideal for tea time, lunchboxes, and resale.',
    visualKind: 'biscuits',
    accentColor: '#7C2D12',
    inStock: true,
    variants: [
      { id: 'chefkams-box', label: 'Master Box', price: 16.5, isBulk: true },
      { id: 'chefkams-pack', label: 'Family Pack', price: 1.5, isBulk: false },
    ],
  },
  {
    id: 'maq-washing-powder',
    name: 'MAQ Laundry Washing Powder',
    brand: 'MAQ',
    category: 'household',
    description: 'Deep-cleaning stain removal washing powder in value family bags and bulk cartons.',
    visualKind: 'washing-powder',
    accentColor: '#1D4ED8',
    featured: true,
    inStock: true,
    variants: [
      { id: 'maq-box', label: 'Wholesale Box', price: 42.0, isBulk: true },
      { id: 'maq-2kg', label: '2kg Family Bag', price: 5.25, isBulk: false },
    ],
  },
  {
    id: 'aloha-washing-powder',
    name: 'Aloha Hand Washing Powder',
    brand: 'Aloha',
    category: 'household',
    description: 'Gentle-on-hands high-foam laundry detergent packed in 8 × 2kg bales or single bags.',
    visualKind: 'washing-powder',
    accentColor: '#0284C7',
    inStock: true,
    variants: [
      { id: 'aloha-bale', label: 'Bale (8 × 2kg)', price: 34.5, isBulk: true },
      { id: 'aloha-2kg', label: 'Single 2kg Bag', price: 4.5, isBulk: false },
    ],
  },
  {
    id: 'boom-washing-powder',
    name: 'Boom Force Washing Powder',
    brand: 'Boom',
    category: 'household',
    description: 'Tough grease-cutting washing powder with fresh citrus scent for hand & machine wash.',
    visualKind: 'washing-powder',
    accentColor: '#047857',
    inStock: true,
    variants: [
      { id: 'boom-bale', label: 'Bale (8 × 2kg)', price: 34.5, isBulk: true },
      { id: 'boom-2kg', label: 'Single 2kg Bag', price: 4.5, isBulk: false },
    ],
  },
  {
    id: 'hilife-beauty-soap',
    name: 'Hi-Life Beauty Bath Soap',
    brand: 'Hi-Life',
    category: 'household',
    description: 'Long-lasting moisturizing bath soap bars in 200g family size or 20-bar boxes.',
    visualKind: 'soap',
    accentColor: '#E11D48',
    inStock: true,
    variants: [
      { id: 'hilife-box', label: 'Box (20 × 200g)', price: 9.0, isBulk: true },
      { id: 'hilife-4pack', label: '4-Bar Pack', price: 2.0, isBulk: false },
    ],
  },
  {
    id: 'colgate-toothpaste',
    name: 'Colgate Maximum Cavity Protection',
    brand: 'Colgate',
    category: 'household',
    description: 'Fresh mint fluoride toothpaste for everyday family dental protection.',
    visualKind: 'toothpaste',
    accentColor: '#DC2626',
    inStock: true,
    variants: [
      { id: 'colgate-6pack', label: '6-Pack (100ml)', price: 5.75, isBulk: true },
      { id: 'colgate-single', label: 'Single 100ml Tube', price: 1.1, isBulk: false },
    ],
  },
];
