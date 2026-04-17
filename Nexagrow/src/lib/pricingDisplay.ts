/** Optional label stored on a pricing row (e.g. "60ml bottle") */
export type PricingLike = {
  quantity: number;
  unit: string;
  price: number;
  sizeLabel?: string;
};

const unitShort: Record<string, string> = {
  gm: 'g',
  kg: 'kg',
  piece: 'pc',
  dozen: 'dz',
};

/**
 * Human-readable size line for product cards / PDP / cart.
 * - Uses `sizeLabel` from DB when set.
 * - For single-bottle oils (name contains "oil", unit piece, qty 1), shows "60ml bottle".
 */
export function formatPricingDisplayLabel(pricing: PricingLike, productName?: string): string {
  const label = pricing.sizeLabel?.trim();
  if (label) return label;

  const name = (productName || '').toLowerCase();
  if (pricing.unit === 'piece' && pricing.quantity === 1 && /\boil\b/.test(name)) {
    return '60ml bottle';
  }

  const u = unitShort[pricing.unit] || pricing.unit;
  return `${pricing.quantity} ${u}`;
}
