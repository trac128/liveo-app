import React, { createContext, useCallback, useContext, useMemo, useState } from 'react';
import type { Role } from '@/types';
import { getProduct } from '@/data/sample';
import { cartCount, cartSubtotal } from '@/lib/pricing';

/**
 * In-memory app state for Phase 1 (resets on reload).
 * `role` is a DEMO switch; real roles come from Supabase Auth in Phase 2.
 */
interface AppStateValue {
  role: Role;
  setRole: (r: Role) => void;
  wishlist: ReadonlySet<string>;
  toggleWishlist: (productId: string) => void;
  following: ReadonlySet<string>;
  toggleFollow: (profileId: string) => void;
  reminders: ReadonlySet<string>;
  toggleReminder: (streamId: string) => void;
  cart: Readonly<Record<string, number>>;
  addToCart: (productId: string) => boolean;
  cartItemCount: number;
  cartTotal: number;
}

const Ctx = createContext<AppStateValue | null>(null);

function toggled(set: ReadonlySet<string>, id: string): Set<string> {
  const next = new Set(set);
  if (next.has(id)) next.delete(id);
  else next.add(id);
  return next;
}

export function AppStateProvider({ children }: { children: React.ReactNode }) {
  const [role, setRole] = useState<Role>('customer');
  const [wishlist, setWishlist] = useState<ReadonlySet<string>>(new Set(['pr1']));
  const [following, setFollowing] = useState<ReadonlySet<string>>(new Set());
  const [reminders, setReminders] = useState<ReadonlySet<string>>(new Set());
  const [cart, setCart] = useState<Record<string, number>>({});

  const toggleWishlist = useCallback((id: string) => setWishlist((s) => toggled(s, id)), []);
  const toggleFollow = useCallback((id: string) => setFollowing((s) => toggled(s, id)), []);
  const toggleReminder = useCallback((id: string) => setReminders((s) => toggled(s, id)), []);

  /** Returns false when the product is unknown, out of stock, or the cart already holds all stock. */
  const addToCart = useCallback(
    (id: string) => {
      const p = getProduct(id);
      if (!p || p.stock <= 0) return false;
      if ((cart[id] ?? 0) >= p.stock) return false;
      setCart((c) => ({ ...c, [id]: (c[id] ?? 0) + 1 }));
      return true;
    },
    [cart],
  );

  const value = useMemo<AppStateValue>(() => {
    const lines = Object.entries(cart).flatMap(([id, qty]) => {
      const product = getProduct(id);
      return product ? [{ product, qty }] : [];
    });
    return {
      role, setRole, wishlist, toggleWishlist, following, toggleFollow,
      reminders, toggleReminder, cart, addToCart,
      cartItemCount: cartCount(lines),
      cartTotal: cartSubtotal(lines),
    };
  }, [role, wishlist, following, reminders, cart, toggleWishlist, toggleFollow, toggleReminder, addToCart]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useAppState(): AppStateValue {
  const v = useContext(Ctx);
  if (!v) throw new Error('useAppState must be used inside <AppStateProvider>');
  return v;
}
