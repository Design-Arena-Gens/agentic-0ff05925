"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/cn";
import { Search, Trash2 } from "lucide-react";

const PRODUCTS = Array.from({ length: 24 }).map((_, i) => ({
  id: i + 1,
  name: `Product ${i + 1}`,
  price: ((i + 1) * 1.25 + 3).toFixed(2),
  color: [
    "from-blue-500 to-cyan-500",
    "from-purple-500 to-pink-500",
    "from-emerald-500 to-lime-500",
    "from-orange-500 to-amber-500",
  ][i % 4],
}));

export default function POSPage() {
  const [query, setQuery] = useState("");
  const [items, setItems] = useState<Array<{ id: number; name: string; price: number; qty: number }>>([]);

  const filtered = PRODUCTS.filter((p) => p.name.toLowerCase().includes(query.toLowerCase()));

  function addItem(p: { id: number; name: string; price: string }) {
    setItems((prev) => {
      const next = [...prev];
      const idx = next.findIndex((x) => x.id === p.id);
      if (idx >= 0) {
        next[idx] = { ...next[idx], qty: next[idx].qty + 1 };
      } else {
        next.push({ id: p.id, name: p.name, price: parseFloat(p.price), qty: 1 });
      }
      return next;
    });
  }

  function removeItem(id: number) {
    setItems((prev) => prev.filter((x) => x.id !== id));
  }

  const subtotal = items.reduce((acc, it) => acc + it.price * it.qty, 0);
  const tax = subtotal * 0.07;
  const total = subtotal + tax;

  return (
    <div className="grid min-h-screen grid-rows-[auto,1fr] bg-white dark:bg-black">
      <header className="flex h-16 items-center gap-3 border-b border-slate-200/70 px-4 dark:border-white/10">
        <div className="text-lg font-semibold">NovaPOS</div>
        <div className="relative ml-auto flex w-full max-w-xl items-center">
          <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="h-10 w-full rounded-xl border border-slate-200/70 bg-white pl-9 pr-3 text-sm text-slate-900 shadow-sm outline-none transition-base placeholder:text-slate-400 focus:ring-2 focus:ring-[--brand]/30 dark:border-white/10 dark:bg-slate-900 dark:text-slate-100"
            placeholder="Search products..."
            aria-label="Search products"
          />
        </div>
        <div className="hidden gap-2 sm:flex">
          <Button variant="secondary">Hold</Button>
          <Button>Charge</Button>
        </div>
      </header>

      <div className="grid grid-cols-1 gap-4 p-4 lg:grid-cols-3">
        <section className="lg:col-span-2">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5">
            {filtered.map((p) => (
              <button
                key={p.id}
                onClick={() => addItem(p)}
                className={cn(
                  "group flex aspect-square flex-col items-center justify-center gap-2 rounded-2xl bg-gradient-to-br p-3 text-white shadow-sm transition-base hover:shadow-md",
                  p.color
                )}
              >
                <div className="text-lg font-semibold">{p.name}</div>
                <div className="text-sm opacity-90">${p.price}</div>
              </button>
            ))}
          </div>
        </section>

        <aside className="flex flex-col rounded-2xl border border-slate-200/70 bg-white p-4 shadow-sm dark:border-white/10 dark:bg-slate-900">
          <h2 className="mb-3 text-lg font-semibold">Cart</h2>
          <div className="flex-1 space-y-3 overflow-auto">
            {items.length === 0 && (
              <div className="rounded-xl border border-dashed border-slate-200/70 p-6 text-center text-sm text-slate-500 dark:border-white/10">
                No items yet. Tap products to add.
              </div>
            )}
            {items.map((it) => (
              <div key={it.id} className="flex items-center justify-between gap-2 rounded-xl bg-slate-50 p-3 dark:bg-white/5">
                <div>
                  <div className="text-sm font-medium">{it.name}</div>
                  <div className="text-xs text-slate-500">${it.price.toFixed(2)}</div>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    className="h-8 w-8 rounded-lg bg-white text-slate-700 shadow-sm ring-1 ring-slate-200/70 transition-base hover:bg-slate-50 dark:bg-slate-900 dark:text-slate-200 dark:ring-white/10"
                    onClick={() =>
                      setItems((prev) =>
                        prev.map((x) => (x.id === it.id ? { ...x, qty: Math.max(1, x.qty - 1) } : x))
                      )
                    }
                    aria-label="Decrease quantity"
                  >
                    ?
                  </button>
                  <div className="w-6 text-center text-sm font-medium">{it.qty}</div>
                  <button
                    className="h-8 w-8 rounded-lg bg-white text-slate-700 shadow-sm ring-1 ring-slate-200/70 transition-base hover:bg-slate-50 dark:bg-slate-900 dark:text-slate-200 dark:ring-white/10"
                    onClick={() =>
                      setItems((prev) => prev.map((x) => (x.id === it.id ? { ...x, qty: x.qty + 1 } : x)))
                    }
                    aria-label="Increase quantity"
                  >
                    +
                  </button>
                  <button
                    className="ml-1 rounded-lg p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-white/5"
                    onClick={() => removeItem(it.id)}
                    aria-label="Remove item"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-4 space-y-1 text-sm text-slate-600 dark:text-slate-300">
            <div className="flex justify-between"><span>Subtotal</span><span>${subtotal.toFixed(2)}</span></div>
            <div className="flex justify-between"><span>Tax</span><span>${tax.toFixed(2)}</span></div>
            <div className="flex justify-between border-t border-slate-200/70 pt-2 text-base font-semibold dark:border-white/10"><span>Total</span><span>${total.toFixed(2)}</span></div>
          </div>

          <div className="mt-4 flex gap-2">
            <Button variant="secondary" className="flex-1">Discount</Button>
            <Button className="flex-1">Charge ${total.toFixed(2)}</Button>
          </div>
        </aside>
      </div>
    </div>
  );
}
