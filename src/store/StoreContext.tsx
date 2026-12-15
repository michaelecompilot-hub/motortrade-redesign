"use client";
import { createContext, useCallback, useContext, useMemo, useRef, useState, type ReactNode } from "react";
import type { Bike } from "@/data/bikes";

export interface CartItem { bike: Bike; qty: number }
export interface ShopFilter { brand: string; type: string; query: string }

interface StoreCtx {
  cart: CartItem[];
  cartCount: number;
  cartOpen: boolean; setCartOpen: (v: boolean) => void;
  addToCart: (b: Bike) => void;
  removeFromCart: (id: string) => void;
  setQty: (id: string, qty: number) => void;
  clearCart: () => void;
  favorites: string[]; toggleFav: (id: string) => void;
  selected: Bike | null; setSelected: (b: Bike | null) => void;
  filter: ShopFilter; setFilter: (f: Partial<ShopFilter>) => void;
  toast: string | null;
  showToast: (msg: string) => void;
}

const Ctx = createContext<StoreCtx | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [selected, setSelected] = useState<Bike | null>(null);
  const [filter, setFilterState] = useState<ShopFilter>({ brand: "All", type: "All", query: "" });
  const [toast, setToast] = useState<string | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const showToast = useCallback((msg: string) => {
    setToast(msg);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setToast(null), 2800);
  }, []);

  const addToCart = useCallback((bike: Bike) => {
    setCart((c) => {
      const ex = c.find((i) => i.bike.id === bike.id);
      if (ex) return c.map((i) => (i.bike.id === bike.id ? { ...i, qty: i.qty + 1 } : i));
      return [...c, { bike, qty: 1 }];
    });
    showToast(`${bike.name} added to your reservation`);
  }, [showToast]);

  const value = useMemo<StoreCtx>(() => ({
    cart, cartCount: cart.reduce((s, i) => s + i.qty, 0), cartOpen, setCartOpen,
    addToCart,
    removeFromCart: (id) => setCart((c) => c.filter((i) => i.bike.id !== id)),
    setQty: (id, qty) => setCart((c) => qty <= 0 ? c.filter((i) => i.bike.id !== id) : c.map((i) => i.bike.id === id ? { ...i, qty } : i)),
    clearCart: () => setCart([]),
    favorites,
    toggleFav: (id) => setFavorites((f) => f.includes(id) ? f.filter((x) => x !== id) : [...f, id]),
    selected, setSelected,
    filter,
    setFilter: (f) => setFilterState((s) => ({ ...s, ...f })),
    toast, showToast,
  }), [cart, cartOpen, favorites, selected, filter, toast, addToCart, showToast]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useStore() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useStore must be used within StoreProvider");
  return ctx;
}

export function scrollToShop() {
  document.getElementById("shop")?.scrollIntoView({ behavior: "smooth", block: "start" });
}
