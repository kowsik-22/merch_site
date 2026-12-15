import { products } from "@/lib/products";

export type PricedLine = {
  productId: string;
  quantity: number;
  priceInRupees: number;
};

type Combo = { quantity: number; priceInRupees: number };

// Works out what the customer actually pays. Combo offers (e.g. "any 2 for
// ₹969") are counted per product across ALL sizes, so one M and one L T-shirt
// still count as 2. Used by the cart, checkout, and the server, so the number
// the customer sees is the number that gets charged. If a product has no
// comboOffer in lib/products.ts, it is simply price x quantity.
export function calculateOrderTotal(lines: PricedLine[]) {
  const groups = new Map<string, { quantity: number; unit: number }>();
  for (const line of lines) {
    const g = groups.get(line.productId);
    if (g) g.quantity += line.quantity;
    else groups.set(line.productId, { quantity: line.quantity, unit: line.priceInRupees });
  }

  let subtotal = 0;
  let total = 0;
  groups.forEach(({ quantity, unit }, productId) => {
    subtotal += unit * quantity;

    const product = products.find((p) => p.id === productId);
    const combo = (product as unknown as { comboOffer?: Combo } | undefined)?.comboOffer;
    if (combo && combo.quantity > 1) {
      const bundles = Math.floor(quantity / combo.quantity);
      const rest = quantity % combo.quantity;
      // never charge more for a bundle than buying the items one by one
      const bundlePrice = Math.min(combo.priceInRupees, unit * combo.quantity);
      total += bundles * bundlePrice + rest * unit;
    } else {
      total += unit * quantity;
    }
  });

  return { subtotal, total, savings: subtotal - total };
}
