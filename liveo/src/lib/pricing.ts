export interface Priced {
  price: number;
  salePrice?: number;
}

/** The price a customer actually pays. A sale price only counts if it is a real discount. */
export function effectivePrice(p: Priced): number {
  return p.salePrice !== undefined && p.salePrice >= 0 && p.salePrice < p.price ? p.salePrice : p.price;
}

export function discountPercent(p: Priced): number {
  const eff = effectivePrice(p);
  if (p.price <= 0 || eff >= p.price) return 0;
  return Math.round(((p.price - eff) / p.price) * 100);
}

export interface CartLine {
  product: Priced;
  qty: number;
}

export function cartSubtotal(lines: CartLine[]): number {
  return lines.reduce((sum, l) => sum + effectivePrice(l.product) * Math.max(0, Math.floor(l.qty)), 0);
}

export function cartCount(lines: Pick<CartLine, 'qty'>[]): number {
  return lines.reduce((n, l) => n + Math.max(0, Math.floor(l.qty)), 0);
}
