"use client";

import { usePathname } from "next/navigation";
import { Sidebar } from "@/components/Sidebar";
import { Topbar } from "@/components/Topbar";
import { cn } from "@/lib/cn";

export default function Shell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isPOS = pathname?.startsWith("/pos");

  if (isPOS) {
    return (
      <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-black dark:text-slate-100">
        {children}
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-slate-50 text-slate-900 dark:bg-black dark:text-slate-100">
      <Sidebar />
      <div className={cn("flex min-h-screen flex-1 flex-col")}>
        <Topbar />
        <main className="mx-auto w-full max-w-screen-2xl flex-1 p-4 sm:p-6">
          {children}
        </main>
      </div>
    </div>
  );
}
