import rawCatalog from "../data/catalog.json";

export type CategoryId =
  | "restaurant-pos"
  | "online-ordering"
  | "table-reservations"
  | "kitchen-display"
  | "boh-inventory";

export type PricingModel = "commercial" | "freemium" | "oss" | "quote";
export type BillingCycle = "annual" | "monthly";

export interface RateCard {
  unit: "flat_tier" | "per_location" | "per_terminal";
  planName: string;
  annualMonthly: number;
  monthlyRate: number;
  baseFeeAnnual?: number;
  baseFeeMonthly?: number;
  freeTier?: boolean;
  note: string;
  sourceUrl: string;
  verifiedDate: string;
}

export interface OssInfo {
  repo: string;
  license: string;
  stars: number;
  pushedAt: string;
  archived?: boolean;
}

export interface RestaurantTool {
  slug: string;
  name: string;
  cat: CategoryId;
  model: PricingModel;
  desc: string;
  url: string;
  pricingUrl: string;
  rate: RateCard | null;
  oss?: OssInfo | null;
}

export interface EstimateInputs {
  locations: number;
  terminals: number;
  cycle: BillingCycle;
}

export const CATEGORIES: CategoryId[] = [
  "restaurant-pos",
  "online-ordering",
  "table-reservations",
  "kitchen-display",
  "boh-inventory",
];

const catalogData = rawCatalog as { verifiedDate: string; items: RestaurantTool[] };
export const CATALOG_VERIFIED_DATE = catalogData.verifiedDate;
export const items: RestaurantTool[] = catalogData.items;
export const pricedItems: RestaurantTool[] = items.filter((it) => it.rate !== null || it.model === "oss");
export const bySlug = new Map<string, RestaurantTool>(items.map((it) => [it.slug, it]));

export function estimateMonthly(item: RestaurantTool, input: EstimateInputs): number | null {
  if (item.model === "oss") return 0;
  const r = item.rate;
  if (!r) return null;
  const base = input.cycle === "annual" ? (r.baseFeeAnnual ?? 0) : (r.baseFeeMonthly ?? 0);
  const unitRate = input.cycle === "annual" ? r.annualMonthly : r.monthlyRate;
  if (r.unit === "per_location") {
    return Math.round((base + unitRate * input.locations) * 100) / 100;
  }
  if (r.unit === "per_terminal") {
    return Math.round((base + unitRate * input.terminals) * 100) / 100;
  }
  return Math.round(unitRate * 100) / 100;
}

export function formatMoney(n: number): string {
  return `$${n.toLocaleString("en-US", { maximumFractionDigits: n % 1 === 0 ? 0 : 2 })}`;
}

export function middleRange(input: EstimateInputs): { low: number; high: number; sampleCount: number } {
  const vals = items
    .map((it) => estimateMonthly(it, input))
    .filter((v): v is number => v !== null && v > 0)
    .sort((a, b) => a - b);
  if (vals.length === 0) return { low: 0, high: 0, sampleCount: 0 };
  const lo = vals[Math.floor(vals.length * 0.2)];
  const hi = vals[Math.min(vals.length - 1, Math.floor(vals.length * 0.8))];
  return { low: lo, high: hi, sampleCount: vals.length };
}

export function logoPath(slug: string): string {
  return `/media/items/logos/${slug}.png`;
}

export function previewPath(slug: string): string {
  return `/media/items/previews/${slug}.jpg`;
}
