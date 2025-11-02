"use client";

import { cn } from "@/lib/cn";
import { Search } from "lucide-react";

export function Topbar({ className }: { className?: string }) {
  return (
    <header
      className={cn(
        "sticky top-0 z-20 h-16 border-b border-slate-200/70 bg-white/80 backdrop-blur supports-[backdrop-filter]:bg-white/70 dark:border-white/10 dark:bg-slate-900/50",
        className
      )}
    >
      <div className="mx-auto flex h-full max-w-screen-2xl items-center gap-4 px-4">
        <div className="relative ml-auto flex w-full max-w-lg items-center">
          <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input
            className="h-10 w-full rounded-xl border border-slate-200/70 bg-white pl-9 pr-3 text-sm text-slate-900 shadow-sm outline-none transition-base placeholder:text-slate-400 focus:ring-2 focus:ring-[--brand]/30 dark:border-white/10 dark:bg-slate-900 dark:text-slate-100"
            placeholder="Search products, orders, customers..."
            aria-label="Search"
          />
        </div>
        <div className="hidden items-center gap-3 sm:flex">
          <div className="h-9 w-9 rounded-full bg-gradient-to-tr from-[--brand] to-[--accent] shadow" />
        </div>
      </div>
    </header>
  );
}
