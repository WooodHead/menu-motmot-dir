import { CATEGORIES, items, type EstimateInputs, type RestaurantTool } from "./catalog";
import { buildXlsxBytes, type Cell, type Sheet } from "./xlsx";

const cellStr = (v: string, style?: number): Cell => ({ v, s: style });
const cellNum = (v: number, style?: number): Cell => ({ v, s: style });
const cellFormula = (f: string, style?: number): Cell => ({ f, s: style });

function rowFormulaForTool(t: RestaurantTool, row: number): string | null {
  if (t.model === "oss") return "0";
  const r = t.rate;
  if (!r) return null;
  if (r.unit === "per_location") {
    return `IF(Inputs!$B$5="annual",F${row}+D${row}*Inputs!$B$3,G${row}+E${row}*Inputs!$B$3)`;
  }
  if (r.unit === "per_terminal") {
    return `IF(Inputs!$B$5="annual",F${row}+D${row}*Inputs!$B$4,G${row}+E${row}*Inputs!$B$4)`;
  }
  return `IF(Inputs!$B$5="annual",D${row},E${row})`;
}

export function buildRestaurantWorkbook(opts: { mode: "sample" | "pro"; inputs: EstimateInputs }): Uint8Array {
  const { mode, inputs } = opts;
  const priced = items.filter((it) => it.rate !== null);
  const oss = items.filter((it) => it.model === "oss");
  const modelRows = mode === "pro" ? [...priced, ...oss] : priced.slice(0, 12);

  const inputsSheet: Sheet = {
    name: "Inputs",
    widths: [30, 20, 62],
    rows: [
      [cellStr("MenuMotmot 2026 Restaurant Software Cost Model", 1), cellStr("", 1), cellStr("", 1)],
      [cellStr("Parameter", 2), cellStr("Value", 2), cellStr("Notes", 2)],
      [cellStr("Locations / venues"), cellNum(inputs.locations), cellStr("Active dining rooms, cafes, bars, or ghost kitchens")],
      [cellStr("POS / KDS terminals"), cellNum(inputs.terminals), cellStr("Total registers, handhelds, or kitchen screens across group")],
      [cellStr("Billing cycle"), cellStr(inputs.cycle), cellStr("annual or monthly")],
      [cellStr("Modeled platforms"), cellFormula(`COUNTA('Model'!A3:A${modelRows.length + 2})`), cellStr(mode === "pro" ? "Full verified catalog" : "Sample preview (12 rate cards)")],
      [cellStr("Median monthly estimate"), cellFormula(`MEDIAN('Model'!H3:H${modelRows.length + 2})`, 3), cellStr("Per-location, per-terminal, or flat monthly plan")],
      [cellStr("Lowest monthly estimate"), cellFormula(`MIN('Model'!H3:H${modelRows.length + 2})`, 3), cellStr("USD per month (includes $0 OSS if Pro)")],
      [cellStr("Highest monthly estimate"), cellFormula(`MAX('Model'!H3:H${modelRows.length + 2})`, 3), cellStr("USD per month")],
      [cellStr("Notice"), cellStr("Informational only"), cellStr("No food-safety/HACCP certification, liquor-licensing, tip-credit tax, or PCI-DSS sign-off.")],
    ],
  };

  const mRows: Cell[][] = [
    [cellStr("Platform Monthly Total Estimate (Per-Location, Per-Terminal & Flat Tier)", 1), cellStr("", 1), cellStr("", 1), cellStr("", 1), cellStr("", 1), cellStr("", 1), cellStr("", 1), cellStr("", 1)],
    [cellStr("Platform", 2), cellStr("Category", 2), cellStr("Unit", 2), cellStr("Annual Rate", 2), cellStr("Monthly Rate", 2), cellStr("Base Ann.", 2), cellStr("Base Mo.", 2), cellStr("Est. / mo", 2)],
  ];
  modelRows.forEach((it, idx) => {
    const row = idx + 3;
    const f = rowFormulaForTool(it, row);
    mRows.push([
      cellStr(it.name),
      cellStr(it.cat),
      cellStr(it.rate ? it.rate.unit : "oss"),
      cellNum(it.rate ? it.rate.annualMonthly : 0, 3),
      cellNum(it.rate ? it.rate.monthlyRate : 0, 3),
      cellNum(it.rate?.baseFeeAnnual ?? 0, 3),
      cellNum(it.rate?.baseFeeMonthly ?? 0, 3),
      f ? cellFormula(f, 3) : cellNum(0, 3),
    ]);
  });
  const modelSheet: Sheet = { name: "Model", widths: [24, 22, 14, 13, 13, 12, 12, 15], rows: mRows };

  const cRows: Cell[][] = [
    [cellStr("Complete Verified Directory Catalog", 1), cellStr("", 1), cellStr("", 1), cellStr("", 1), cellStr("", 1)],
    [cellStr("Platform", 2), cellStr("Category", 2), cellStr("Model", 2), cellStr("Official URL", 2), cellStr("Notes", 2)],
  ];
  for (const it of items) {
    cRows.push([
      cellStr(it.name),
      cellStr(it.cat),
      cellStr(it.model),
      cellStr(it.url),
      cellStr(it.rate ? it.rate.note : it.oss ? `${it.oss.repo} (${it.oss.license}, ${it.oss.stars} stars)` : "Custom sales quote"),
    ]);
  }
  const catalogSheet: Sheet = { name: "Catalog", widths: [24, 22, 14, 34, 62], rows: cRows };

  const oRows: Cell[][] = [
    [cellStr("Clean-SPDX Open-Source Restaurant & Hospitality Repositories", 1), cellStr("", 1), cellStr("", 1), cellStr("", 1), cellStr("", 1)],
    [cellStr("Repository", 2), cellStr("SPDX", 2), cellStr("Stars", 2), cellStr("Last Push", 2), cellStr("Archived", 2)],
  ];
  for (const it of oss) {
    if (!it.oss) continue;
    oRows.push([cellStr(it.oss.repo), cellStr(it.oss.license), cellNum(it.oss.stars), cellStr(it.oss.pushedAt), cellStr(it.oss.archived ? "YES" : "NO")]);
  }
  oRows.push([cellStr("Total Stars", 2), cellStr("", 2), cellFormula(`SUM(C3:C${oRows.length})`), cellStr("", 2), cellStr("", 2)]);
  const ossSheet: Sheet = { name: "OSS", widths: [38, 14, 12, 14, 10], rows: oRows };

  const sRows: Cell[][] = [
    [cellStr("Category Summary", 1), cellStr("", 1), cellStr("", 1)],
    [cellStr("Category", 2), cellStr("Total Platforms", 2), cellStr("Modeled Rate/OSS", 2)],
  ];
  for (const c of CATEGORIES) {
    sRows.push([cellStr(c), cellFormula(`COUNTIF(Catalog!B3:B${items.length + 2},"${c}")`), cellFormula(`COUNTIF(Model!B3:B${modelRows.length + 2},"${c}")`)]);
  }
  sRows.push([cellStr("Grand Total", 2), cellFormula(`SUM(B3:B${CATEGORIES.length + 2})`), cellFormula(`SUM(C3:C${CATEGORIES.length + 2})`)]);
  const summarySheet: Sheet = { name: "Summary", widths: [26, 18, 20], rows: sRows };

  return buildXlsxBytes([inputsSheet, modelSheet, catalogSheet, ossSheet, summarySheet]);
}
