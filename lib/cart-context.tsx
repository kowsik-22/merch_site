"use client";

import {
  createContext,
  useContext,
  useState,
  useMemo,
  ReactNode,
} from "react";
import { Product } from "@/lib/products";
import { calculateOrderTotal } from "@/lib/pricing";

export type CartItem = {
  cartItemId: string; // unique per product+size+color combo
  product: Product;
  size: string;
  quantity: number;
};

export type CartNotification = {
  id: number;
  productName: string;
};

type CartContextValue = {
  items: CartItem[];
  addItem: (product: Product, size: string, quantity: number) => void;
  removeItem: (cartItemId: string) => void;
  updateQuantity: (cartItemId: string, quantity: number) => void;
  itemCount: number;
  subtotal: number; // before any combo offer
  savings: number; // saved through combo offers
  total: number; // what the customer pays
  notification: CartNotification | null;
  dismissNotification: () => void;
};

const CartContext = createContext<CartContextValue | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [notification, setNotification] = useState<CartNotification | null>(null);

  function addItem(product: Product, size: string, quantity: number) {
    const cartItemId = `${product.id}-${size}`;
    setItems((prev) => {
      const existing = prev.find((i) => i.cartItemId === cartItemId);
      if (existing) {
        return prev.map((i) =>
          i.cartItemId === cartItemId
            ? { ...i, quantity: i.quantity + quantity }
            : i
        );
      }
      return [...prev, { cartItemId, product, size, quantity }];
    });

    // id = timestamp, so the toast component can detect a fresh "add" even
    // if the same product is added twice in a row.
    setNotification({ id: Date.now(), productName: product.name });
  }

  function dismissNotification() {
    setNotification(null);
  }

  function removeItem(cartItemId: string) {
    setItems((prev) => prev.filter((i) => i.cartItemId !== cartItemId));
  }

  function updateQuantity(cartItemId: string, quantity: number) {
    if (quantity < 1) return;
    setItems((prev) =>
      prev.map((i) => (i.cartItemId === cartItemId ? { ...i, quantity } : i))
    );
  }

  const itemCount = useMemo(
    () => items.reduce((sum, i) => sum + i.quantity, 0),
    [items]
  );

  const { subtotal, savings, total } = useMemo(
    () =>
      calculateOrderTotal(
        items.map((i) => ({
          productId: i.product.id,
          quantity: i.quantity,
          priceInRupees: i.product.priceInRupees,
        }))
      ),
    [items]
  );

  return (
    <CartContext.Provider
      value={{
        items,
        addItem,
        removeItem,
        updateQuantity,
        itemCount,
        subtotal,
        savings,
        total,
        notification,
        dismissNotification,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within a CartProvider");
  return ctx;
}