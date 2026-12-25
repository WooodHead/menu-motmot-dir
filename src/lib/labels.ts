import type { CategoryId, PricingModel, RateCard } from "./catalog";
import type { Messages } from "./i18n/en";

export function catLabel(cat: CategoryId, m: Messages): string {
  switch (cat) {
    case "restaurant-pos": return m.catPos;
    case "online-ordering": return m.catOrdering;
    case "table-reservations": return m.catReservations;
    case "kitchen-display": return m.catKds;
    case "boh-inventory": return m.catInventory;
  }
}

export function modelLabel(model: PricingModel, m: Messages): string {
  switch (model) {
    case "commercial": return m.modelCommercial;
    case "freemium": return m.modelFreemium;
    case "oss": return m.modelOss;
    case "quote": return m.modelQuote;
  }
}

export function unitLabel(rate: RateCard | null, model: PricingModel, m: Messages): string {
  if (model === "oss") return m.modelOss;
  if (!rate) return m.unitQuote;
  if (rate.unit === "per_location") return m.unitPerLocation;
  if (rate.unit === "per_terminal") return m.unitPerTerminal;
  return m.unitFlatTier;
}
