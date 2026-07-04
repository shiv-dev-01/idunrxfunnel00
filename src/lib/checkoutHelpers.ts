/** Extract supply length in months from Whitelabel API product_name, e.g. "… - 12  months supply". */
function getSupplyMonthsFromProductName(productName: string): number | null {
  const m = String(productName || "").match(/-\s*(\d+)\s*months?\s+supply/i);
  if (!m) return null;
  const n = parseInt(m[1], 10);
  return Number.isFinite(n) ? n : null;
}

function planTypeToMonths(planType: string): 1 | 3 | 6 | 12 | null {
  switch (planType) {
    case "monthly":
      return 1;
    case "3-month":
      return 3;
    case "6-month":
      return 6;
    case "12-month":
      return 12;
    default:
      return null;
  }
}

/** Product lookup by plan — Whitelabel Nextvial API uses product_name + SKUs like CR1 / MAINT-S3 / *-6M / *-12M. */
export function getProductByPlanFromList(
  medicationProducts: any[],
  planType: string,
): any | null {
  if (!medicationProducts?.length) return null;

  const targetMonths = planTypeToMonths(planType);
  if (targetMonths === null) return null;

  const byName = medicationProducts.find((p) => {
    const months = getSupplyMonthsFromProductName(p.product_name || "");
    return months === targetMonths;
  });
  if (byName) return byName;

  const product = medicationProducts.find((p) => {
    const sku = String(p.sku || "").toLowerCase();

    switch (planType) {
      case "monthly":
        return (
          (sku.includes("cr1") &&
            !sku.includes("6m") &&
            !sku.includes("12m") &&
            !sku.includes("maint")) ||
          (sku.includes("1m") &&
            !sku.includes("3m") &&
            !sku.includes("6m") &&
            !sku.includes("12m"))
        );
      case "3-month":
        return (
          (sku.includes("maint") &&
            (sku.includes("s3") || sku.includes("s2"))) ||
          (sku.includes("3m") && !sku.includes("6m") && !sku.includes("12m"))
        );
      case "6-month":
        return sku.includes("6m") && !sku.includes("12m");
      case "12-month":
        return sku.includes("12m");
      default:
        return false;
    }
  });

  return product || null;
}

/** Monthly "starting at" price from the 12-month plan total (total / 12). */
export function getMonthlyStartingPriceFromProducts(
  medicationProducts: any[],
): number | null {
  const product = getProductByPlanFromList(medicationProducts, "12-month");
  if (!product?.price) return null;
  const total = parseFloat(String(product.price));
  if (!Number.isFinite(total) || total <= 0) return null;
  return total / 12;
}

const STATE_NAME_TO_CODE: Record<string, string> = {
  Alabama: "AL",
  Alaska: "AK",
  Arizona: "AZ",
  Arkansas: "AR",
  California: "CA",
  Colorado: "CO",
  Connecticut: "CT",
  Delaware: "DE",
  Florida: "FL",
  Georgia: "GA",
  Hawaii: "HI",
  Idaho: "ID",
  Illinois: "IL",
  Indiana: "IN",
  Iowa: "IA",
  Kansas: "KS",
  Kentucky: "KY",
  Louisiana: "LA",
  Maine: "ME",
  Maryland: "MD",
  Massachusetts: "MA",
  Michigan: "MI",
  Minnesota: "MN",
  Mississippi: "MS",
  Missouri: "MO",
  Montana: "MT",
  Nebraska: "NE",
  Nevada: "NV",
  "New Hampshire": "NH",
  "New Jersey": "NJ",
  "New Mexico": "NM",
  "New York": "NY",
  "North Carolina": "NC",
  "North Dakota": "ND",
  Ohio: "OH",
  Oklahoma: "OK",
  Oregon: "OR",
  Pennsylvania: "PA",
  "Rhode Island": "RI",
  "South Carolina": "SC",
  "South Dakota": "SD",
  Tennessee: "TN",
  Texas: "TX",
  Utah: "UT",
  Vermont: "VT",
  Virginia: "VA",
  Washington: "WA",
  "West Virginia": "WV",
  Wisconsin: "WI",
  Wyoming: "WY",
};

/** Normalize questionnaire state (full name or 2-letter) to USPS code. */
export function normalizeStateCode(stateName: string): string {
  if (!stateName) return "";
  const t = stateName.trim();
  if (t.length === 2) return t.toUpperCase();
  return STATE_NAME_TO_CODE[t] || t;
}

/** Human-readable state for legacy onboarding URLs, e.g. "California (CA)". */
export function formatStateForOnboardingQuery(stateInput: string): string {
  const code = normalizeStateCode(stateInput);
  if (!code) return "";
  const pair = Object.entries(STATE_NAME_TO_CODE).find(([, c]) => c === code);
  const name = pair?.[0] ?? (stateInput.trim() || code);
  return `${name} (${code})`;
}

export function formatPriceValue(price: number | string): string {
  const numPrice = typeof price === "string" ? parseFloat(price) : price;
  if (Number.isNaN(numPrice)) return "0";
  return numPrice.toFixed(2).replace(/\.00$/, "").replace(/\.0$/, "");
}

/** Marketing “total savings vs monthly” (USD), fixed by medication and plan length. */
export function getMarketingTotalSavingsUsd(
  medicationType: "semaglutide" | "tirzepatide",
  planType: string,
): number {
  if (planType === "monthly") return 0;
  const sema: Record<string, number> = {
    "3-month": 198,
    "6-month": 545,
    "12-month": 1289,
  };
  const tirz: Record<string, number> = {
    "3-month": 198,
    "6-month": 645,
    "12-month": 1689,
  };
  const table = medicationType === "semaglutide" ? sema : tirz;
  return table[planType] ?? 0;
}

/** Whole-dollar display for savings callouts (e.g. 1289 → "1,289"). */
export function formatSavingsUsdDisplay(amount: number): string {
  return Math.max(0, Math.round(amount)).toLocaleString("en-US");
}
