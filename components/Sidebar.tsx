"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { cn } from "@/lib/cn";
import { LayoutDashboard, Box, ShoppingCart, BarChart3, Settings, PanelLeftClose, PanelLeftOpen, SquareDashedMousePointer } from "lucide-react";

const NAV_ITEMS = [
  { href: "/", label: "Dashboard", icon: LayoutDashboard },
  { href: "/inventory", label: "Inventory", icon: Box },
  { href: "/sales", label: "Sales", icon: ShoppingCart },
  { href: "/reports", label: "Reports", icon: BarChart3 },
  { href: "/settings", label: "Settings", icon: Settings },
  { href: "/pos", label: "POS", icon: SquareDashedMousePointer },
];

export function Sidebar() {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);

  useEffect(() => {
    const saved = window.localStorage.getItem("erp_sidebar_collapsed");
    if (saved) setCollapsed(saved === "1");
  }, []);

  useEffect(() => {
    window.localStorage.setItem("erp_sidebar_collapsed", collapsed ? "1" : "0");
  }, [collapsed]);

  return (
    <aside
      className={cn(
        "h-screen sticky top-0 z-30 border-r border-slate-200/70 bg-white/90 backdrop-blur supports-[backdrop-filter]:bg-white/75 dark:border-white/10 dark:bg-slate-900/70",
        "transition-[width] duration-300",
        collapsed ? "w-[76px]" : "w-72"
      )}
    >
      <div className="flex h-16 items-center justify-between px-4">
        <div className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-lg bg-[--brand] shadow" />
          {!collapsed && (
            <span className="text-lg font-semibold tracking-tight">NovaERP</span>
          )}
        </div>
        <button
          className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 transition-base dark:text-slate-300 dark:hover:bg-white/5"
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          onClick={() => setCollapsed((c) => !c)}
        >
          {collapsed ? <PanelLeftOpen size={18} /> : <PanelLeftClose size={18} />}
        </button>
      </div>
      <nav className="mt-2 px-2">
        {NAV_ITEMS.map((item) => {
          const active = pathname === item.href || (item.href !== "/" && pathname?.startsWith(item.href));
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-100 transition-base dark:text-slate-200 dark:hover:bg-white/5",
                active && "bg-slate-100 text-slate-900 dark:bg-white/10"
              )}
            >
              <Icon size={18} className={cn("shrink-0", active && "text-[--brand]")} />
              {!collapsed && <span className="truncate">{item.label}</span>}
            </Link>
          );
        })}
      </nav>
      <div className="mt-auto hidden sm:block" />
    </aside>
  );
}
