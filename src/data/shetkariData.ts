export type Lang = 'en' | 'mr' | 'hi';
export type VehicleId = 'own' | 'hired' | 'shared';
export type DistrictId = 'pune' | 'nashik' | 'satara' | 'ahilyanagar' | 'solapur';

export interface Crop {
  id: string;
  icon: string;
  mr: string;
  hi: string;
  en: string;
}

export interface District {
  id: DistrictId;
  mr: string;
  hi: string;
  en: string;
}

export interface VehicleRate {
  mode: 'per_km_quintal' | 'per_km_trip';
  rate: number;
  capacityQuintals?: number;
  mr: string;
  hi: string;
  en: string;
  icon: string;
}

export interface CostConfig {
  vehicleRates: Record<VehicleId, VehicleRate>;
  costs: {
    otherPerQuintal: number;
  };
}

export interface CropPrice {
  price: number;
  date: string;
}

export interface Mandi {
  id: string;
  name: string;
  mr: string;
  hi: string;
  district: DistrictId;
  lat: number;
  lng: number;
  distanceKm: number;
  prices: Record<string, CropPrice>;
  commissionPercent: number;
  hamaliPerQuintal: number;
  weighingPerQuintal: number;
  marketFeePercent: number;
}

export interface ShetkariDataset {
  notice: string;
  asOf: string;
  crops: Crop[];
  districts: District[];
  costConfig: CostConfig;
  mandis: Mandi[];
}

export const DISTRICT_ORIGINS: Record<DistrictId, [number, number]> = {
  pune: [18.5204, 73.8567],
  nashik: [20.0059, 73.7897],
  satara: [17.6805, 74.0183],
  ahilyanagar: [19.0948, 74.748],
  solapur: [17.6599, 75.9064],
};

export const DISTRICT_DISTANCE_MATRIX: Record<DistrictId, Record<string, number>> = {
  pune: {
    'pune-market': 18,
    'nashik-apmc': 205,
    'satara-market': 110,
    'ahilyanagar-market': 120,
    'solapur-market': 250,
  },
  nashik: {
    'pune-market': 205,
    'nashik-apmc': 12,
    'satara-market': 175,
    'ahilyanagar-market': 155,
    'solapur-market': 300,
  },
  satara: {
    'pune-market': 110,
    'nashik-apmc': 175,
    'satara-market': 10,
    'ahilyanagar-market': 180,
    'solapur-market': 115,
  },
  ahilyanagar: {
    'pune-market': 120,
    'nashik-apmc': 155,
    'satara-market': 180,
    'ahilyanagar-market': 12,
    'solapur-market': 190,
  },
  solapur: {
    'pune-market': 250,
    'nashik-apmc': 300,
    'satara-market': 115,
    'ahilyanagar-market': 190,
    'solapur-market': 12,
  },
};

export const SHETKARI_DATA: ShetkariDataset = {
  notice:
    'All prices, distances, times and cost rates are illustrative demo assumptions, not live market data.',
  asOf: '2026-12-08',
  crops: [
    { id: 'onion', icon: '🧅', mr: 'कांदा', hi: 'प्याज़', en: 'Onion' },
    { id: 'tomato', icon: '🍅', mr: 'टोमॅटो', hi: 'टमाटर', en: 'Tomato' },
    { id: 'soybean', icon: '🫘', mr: 'सोयाबीन', hi: 'सोयाबीन', en: 'Soybean' },
    { id: 'cotton', icon: '☁️', mr: 'कापूस', hi: 'कपास', en: 'Cotton' },
    { id: 'wheat', icon: '🌾', mr: 'गहू', hi: 'गेहूँ', en: 'Wheat' },
    { id: 'tur', icon: '🫘', mr: 'तूर', hi: 'अरहर', en: 'Tur dal' },
    { id: 'grapes', icon: '🍇', mr: 'द्राक्षे', hi: 'अंगूर', en: 'Grapes' },
  ],
  districts: [
    { id: 'pune', mr: 'पुणे', hi: 'पुणे', en: 'Pune' },
    { id: 'nashik', mr: 'नाशिक', hi: 'नासिक', en: 'Nashik' },
    { id: 'satara', mr: 'सातारा', hi: 'सतारा', en: 'Satara' },
    { id: 'ahilyanagar', mr: 'अहिल्यानगर', hi: 'अहिल्यानगर', en: 'Ahilyanagar' },
    { id: 'solapur', mr: 'सोलापूर', hi: 'सोलापुर', en: 'Solapur' },
  ],
  costConfig: {
    vehicleRates: {
      own: {
        mode: 'per_km_quintal',
        rate: 0.85,
        mr: 'स्वतःचे वाहन',
        hi: 'अपना वाहन',
        en: 'Own vehicle',
        icon: '🚜',
      },
      hired: {
        mode: 'per_km_trip',
        rate: 24,
        capacityQuintals: 25,
        mr: 'भाड्याचा टेम्पो',
        hi: 'किराए का टेम्पो',
        en: 'Hired tempo',
        icon: '🚚',
      },
      shared: {
        mode: 'per_km_quintal',
        rate: 0.48,
        mr: 'शेअर ट्रक',
        hi: 'साझा ट्रक',
        en: 'Shared truck',
        icon: '🚛',
      },
    },
    costs: { otherPerQuintal: 12 },
  },
  mandis: [
    {
      id: 'pune-market',
      name: 'Pune Market Yard',
      mr: 'पुणे मार्केट यार्ड',
      hi: 'पुणे मंडी',
      district: 'pune',
      lat: 18.5018,
      lng: 73.8636,
      distanceKm: 18,
      prices: {
        onion: { price: 1800, date: '2026-12-08' },
        tomato: { price: 2200, date: '2026-12-08' },
        soybean: { price: 4700, date: '2026-12-08' },
        cotton: { price: 7100, date: '2026-12-08' },
        wheat: { price: 2650, date: '2026-12-08' },
        tur: { price: 7600, date: '2026-12-08' },
        grapes: { price: 5200, date: '2026-12-08' },
      },
      commissionPercent: 2.0,
      hamaliPerQuintal: 35,
      weighingPerQuintal: 8,
      marketFeePercent: 0.5,
    },
    {
      id: 'nashik-apmc',
      name: 'Nashik APMC',
      mr: 'नाशिक कृषी उत्पन्न बाजार समिती',
      hi: 'नासिक कृषि उपज मंडी',
      district: 'nashik',
      lat: 19.9975,
      lng: 73.7898,
      distanceKm: 205,
      prices: {
        onion: { price: 2050, date: '2026-12-05' },
        tomato: { price: 2700, date: '2026-12-05' },
        soybean: { price: 4600, date: '2026-12-05' },
        cotton: { price: 7250, date: '2026-12-05' },
        wheat: { price: 2750, date: '2026-12-05' },
        tur: { price: 7800, date: '2026-12-05' },
        grapes: { price: 5800, date: '2026-12-05' },
      },
      commissionPercent: 2.0,
      hamaliPerQuintal: 38,
      weighingPerQuintal: 10,
      marketFeePercent: 0.5,
    },
    {
      id: 'satara-market',
      name: 'Satara Market',
      mr: 'सातारा बाजार समिती',
      hi: 'सतारा मंडी',
      district: 'satara',
      lat: 17.6805,
      lng: 74.0183,
      distanceKm: 110,
      prices: {
        onion: { price: 1900, date: '2026-12-07' },
        tomato: { price: 2400, date: '2026-12-07' },
        soybean: { price: 4850, date: '2026-12-07' },
        cotton: { price: 7000, date: '2026-12-07' },
        wheat: { price: 2600, date: '2026-12-07' },
        tur: { price: 7700, date: '2026-12-07' },
        grapes: { price: 5500, date: '2026-12-07' },
      },
      commissionPercent: 1.5,
      hamaliPerQuintal: 30,
      weighingPerQuintal: 8,
      marketFeePercent: 0.5,
    },
    {
      id: 'ahilyanagar-market',
      name: 'Ahilyanagar APMC',
      mr: 'अहिल्यानगर बाजार समिती',
      hi: 'अहिल्यानगर मंडी',
      district: 'ahilyanagar',
      lat: 19.0948,
      lng: 74.748,
      distanceKm: 120,
      prices: {
        onion: { price: 1980, date: '2026-12-08' },
        tomato: { price: 2500, date: '2026-12-08' },
        soybean: { price: 4750, date: '2026-12-08' },
        cotton: { price: 7350, date: '2026-12-08' },
        wheat: { price: 2800, date: '2026-12-08' },
        tur: { price: 7900, date: '2026-12-08' },
        grapes: { price: 5400, date: '2026-12-08' },
      },
      commissionPercent: 2.0,
      hamaliPerQuintal: 32,
      weighingPerQuintal: 8,
      marketFeePercent: 0.5,
    },
    {
      id: 'solapur-market',
      name: 'Solapur APMC',
      mr: 'सोलापूर बाजार समिती',
      hi: 'सोलापुर मंडी',
      district: 'solapur',
      lat: 17.6599,
      lng: 75.9064,
      distanceKm: 250,
      prices: {
        onion: { price: 2150, date: '2026-12-03' },
        tomato: { price: 2600, date: '2026-12-03' },
        soybean: { price: 4900, date: '2026-12-03' },
        cotton: { price: 7450, date: '2026-12-03' },
        wheat: { price: 2720, date: '2026-12-03' },
        tur: { price: 8050, date: '2026-12-03' },
        grapes: { price: 5600, date: '2026-12-03' },
      },
      commissionPercent: 2.0,
      hamaliPerQuintal: 40,
      weighingPerQuintal: 10,
      marketFeePercent: 0.5,
    },
  ],
};
