import {
  CostConfig,
  DISTRICT_DISTANCE_MATRIX,
  DISTRICT_ORIGINS,
  DistrictId,
  Lang,
  Mandi,
  VehicleId,
} from '../data/shetkariData';

export type CostKey =
  | 'gross'
  | 'transport'
  | 'hamali'
  | 'commission'
  | 'weighing'
  | 'marketFee'
  | 'other';

export type EditableCostKey = Exclude<CostKey, 'gross'>;

export type CostBreakdownValues = Record<CostKey, number>;

export type CostOverrides = Partial<Record<EditableCostKey, number>>;

export interface MandiCalculation {
  mandi: Mandi;
  distanceKm: number;
  minutes: number;
  quantity: number;
  gross: number;
  net: number;
  netPerQuintal: number;
  costs: CostBreakdownValues;
  price: number;
  priceDate: string;
  ageDays: number;
}

export function haversineKm(lat1: number, lng1: number, lat2: number, lng2: number): number {
  const r = 6371;
  const x = ((lat2 - lat1) * Math.PI) / 180;
  const y = ((lng2 - lng1) * Math.PI) / 180;
  return (
    2 *
    r *
    Math.asin(
      Math.sqrt(
        Math.sin(x / 2) ** 2 +
          Math.cos((lat1 * Math.PI) / 180) *
            Math.cos((lat2 * Math.PI) / 180) *
            Math.sin(y / 2) ** 2,
      ),
    )
  );
}

export function distanceFromOrigin(
  districtId: DistrictId,
  origin: [number, number] | null,
  market: Mandi,
): number {
  if (origin) {
    return Math.max(5, Math.round(haversineKm(origin[0], origin[1], market.lat, market.lng) * 1.28));
  }
  const originCoords = DISTRICT_ORIGINS[districtId];
  return (
    DISTRICT_DISTANCE_MATRIX[districtId]?.[market.id] ??
    Math.max(5, Math.round(haversineKm(originCoords[0], originCoords[1], market.lat, market.lng) * 1.28))
  );
}

export function daysSince(priceDate: string, today: Date = new Date()): number {
  const [year, month, day] = priceDate.split('-').map(Number);
  const date = new Date(year, month - 1, day);
  const todayStart = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  return Math.floor((todayStart.getTime() - date.getTime()) / 86400000);
}

export function calculateMandi({
  mandi,
  cropId,
  quantity,
  distanceKm,
  vehicleId,
  costConfig,
  override = {},
  referenceDate,
}: {
  mandi: Mandi;
  cropId: string;
  quantity: number;
  distanceKm: number;
  vehicleId: VehicleId;
  costConfig: CostConfig;
  override?: CostOverrides;
  referenceDate?: Date;
}): MandiCalculation | null {
  if (!Number.isFinite(quantity) || quantity <= 0) {
    throw new Error('Quantity must be greater than zero.');
  }
  if (!Number.isFinite(distanceKm) || distanceKm < 0) {
    throw new Error('Distance must be a non-negative number.');
  }

  const cropPrice = mandi.prices[cropId];
  if (!cropPrice) return null;

  const rate = costConfig.vehicleRates[vehicleId];
  if (!rate) {
    throw new Error(`Unknown vehicle type: ${vehicleId}`);
  }

  const gross = cropPrice.price * quantity;
  let transport: number;

  if (rate.mode === 'per_km_trip') {
    if (!Number.isFinite(rate.capacityQuintals) || (rate.capacityQuintals ?? 0) <= 0) {
      throw new Error(`A positive vehicle capacity is required for: ${vehicleId}`);
    }
    const trips = Math.ceil(quantity / rate.capacityQuintals!);
    transport = distanceKm * rate.rate * trips;
  } else {
    transport = distanceKm * rate.rate * quantity;
  }

  const costs: CostBreakdownValues = {
    gross,
    transport,
    hamali: mandi.hamaliPerQuintal * quantity,
    commission: (gross * mandi.commissionPercent) / 100,
    weighing: mandi.weighingPerQuintal * quantity,
    marketFee: (gross * mandi.marketFeePercent) / 100,
    other: costConfig.costs.otherPerQuintal * quantity,
  };

  const editableKeys: EditableCostKey[] = [
    'transport',
    'hamali',
    'commission',
    'weighing',
    'marketFee',
    'other',
  ];

  for (const key of editableKeys) {
    const raw = override[key];
    if (raw !== undefined) {
      const amount = Number(raw);
      costs[key] = Number.isFinite(amount) ? Math.max(0, amount) : 0;
    }
  }

  const sellingCosts =
    costs.transport +
    costs.hamali +
    costs.commission +
    costs.weighing +
    costs.marketFee +
    costs.other;
  const net = gross - sellingCosts;
  const minutes = Math.max(10, Math.round((distanceKm / (vehicleId === 'own' ? 42 : 34)) * 60));

  return {
    mandi,
    distanceKm,
    minutes,
    quantity,
    gross,
    net,
    netPerQuintal: net / quantity,
    costs,
    price: cropPrice.price,
    priceDate: cropPrice.date,
    ageDays: daysSince(cropPrice.date, referenceDate),
  };
}

export function rankMandis({
  mandis,
  cropId,
  quantity,
  districtId,
  origin,
  vehicleId,
  costConfig,
  overrides = {},
  referenceDate,
}: {
  mandis: Mandi[];
  cropId: string;
  quantity: number;
  districtId: DistrictId;
  origin: [number, number] | null;
  vehicleId: VehicleId;
  costConfig: CostConfig;
  overrides?: Record<string, CostOverrides>;
  referenceDate?: Date;
}): MandiCalculation[] {
  return mandis
    .map((mandi) =>
      calculateMandi({
        mandi,
        cropId,
        quantity,
        distanceKm: distanceFromOrigin(districtId, origin, mandi),
        vehicleId,
        costConfig,
        override: overrides[mandi.id],
        referenceDate,
      }),
    )
    .filter((row): row is MandiCalculation => row !== null)
    .sort((a, b) => b.net - a.net);
}

export function formatCurrency(value: number, lang: Lang): string {
  const locale = lang === 'en' ? 'en-IN' : lang === 'hi' ? 'hi-IN' : 'mr-IN';
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(Math.round(Number(value) || 0));
}

export function formatNumber(value: number, lang: Lang): string {
  const locale = lang === 'en' ? 'en-IN' : lang === 'hi' ? 'hi-IN' : 'mr-IN';
  return new Intl.NumberFormat(locale).format(value);
}

export function formatShortDate(value: string, lang: Lang): string {
  const [y, m, d] = value.split('-').map(Number);
  const locale = lang === 'mr' ? 'mr-IN' : lang === 'hi' ? 'hi-IN' : 'en-IN';
  return new Intl.DateTimeFormat(locale, { day: 'numeric', month: 'short' }).format(
    new Date(y, m - 1, d),
  );
}
