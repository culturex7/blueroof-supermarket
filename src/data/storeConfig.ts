export interface DeliveryZone {
  id: string;
  name: string;
  eta: string;
  fee: number;
  freeThreshold: number;
}

export const STORE_CONFIG = {
  name: 'BlueRoof',
  fullName: 'BlueRoof Supermarket',
  tagline: "We're Here To Feed The Nation",
  whatsappNumberRaw: '263772489100',
  whatsappDisplay: '+263 77 248 9100',
  openingHours: 'Mon – Sun · 7:00 AM – 8:00 PM',
  locationSummary: 'BlueRoof Corner Store & Wholesale Depot',
  freeDeliveryMinOrder: 50,
};

export const DELIVERY_ZONES: DeliveryZone[] = [
  {
    id: 'local-neighborhood',
    name: 'Local Neighborhood (Within 5 km)',
    eta: '45 – 90 mins',
    fee: 2.5,
    freeThreshold: 50,
  },
  {
    id: 'city-wide',
    name: 'Greater Town & Suburbs (5 – 15 km)',
    eta: 'Same-day (2 – 4 hrs)',
    fee: 5.0,
    freeThreshold: 90,
  },
  {
    id: 'bulk-fleet',
    name: 'Bulk / Tuckshop Van Drop (15+ km)',
    eta: 'Scheduled Same / Next Day',
    fee: 8.0,
    freeThreshold: 150,
  },
];

export const PAYMENT_METHODS = [
  'Cash on Delivery (USD)',
  'EcoCash / Mobile Money',
  'USD Cash at Store Counter',
] as const;

export type PaymentMethod = (typeof PAYMENT_METHODS)[number];

export const STORE_IMAGES = {
  wholeStore: '/assets/aistudio/20261208_154029_66d92665.jpg',
  heroExterior: '/assets/aistudio/20261212_104824_18b54e2a.jpg',
  storeAngle: '/assets/aistudio/20261212_104816_0fd13099.jpg',
  storeFront: '/assets/aistudio/20261212_104736_b0da3eb8.jpg',
  interiorCounter: '/assets/aistudio/20261212_105001_cb18d204.jpg',
  pantryShelves: '/assets/aistudio/20261212_104715_bda7893f.jpg',
  deliveryForecourt: '/assets/aistudio/20261208_154029_66d92665.jpg',
} as const;
