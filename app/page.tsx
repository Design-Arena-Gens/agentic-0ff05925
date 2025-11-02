import { Button } from "@/components/ui/Button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { ArrowUpRight, Package, ShoppingBag, Users } from "lucide-react";

export default function Home() {
  return (
    <div className="space-y-6">
      <div className="flex items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Overview</h1>
          <p className="text-sm text-slate-500">Today&apos;s snapshot across your business</p>
        </div>
        <div className="flex gap-2">
          <Button variant="secondary">Export</Button>
          <Button>New Order</Button>
        </div>
      </div>

      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex items-center justify-between">
            <CardTitle>Revenue</CardTitle>
            <ArrowUpRight className="text-[--brand]" size={18} />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-semibold">$24,920</div>
            <div className="text-xs text-slate-500">+8.2% from last week</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex items-center justify-between">
            <CardTitle>Orders</CardTitle>
            <ShoppingBag className="text-[--brand]" size={18} />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-semibold">1,284</div>
            <div className="text-xs text-slate-500">+3.5% from last week</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex items-center justify-between">
            <CardTitle>Customers</CardTitle>
            <Users className="text-[--brand]" size={18} />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-semibold">7,641</div>
            <div className="text-xs text-slate-500">+1.2% from last week</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex items-center justify-between">
            <CardTitle>Low Stock</CardTitle>
            <Package className="text-[--brand]" size={18} />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-semibold">12</div>
            <div className="text-xs text-slate-500">Reorder recommended</div>
          </CardContent>
        </Card>
      </section>

      <section className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Sales performance</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64 w-full rounded-xl bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-800 dark:to-slate-900" />
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Recent orders</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-3 text-sm">
              {[
                ["#10284", "$129.00", "Paid"],
                ["#10283", "$54.50", "Paid"],
                ["#10282", "$340.10", "Refunded"],
                ["#10281", "$87.20", "Pending"],
              ].map(([id, amount, status]) => (
                <li key={id} className="flex items-center justify-between">
                  <span className="font-medium">{id}</span>
                  <span className="text-slate-500">{amount}</span>
                  <span className="rounded-md bg-slate-100 px-2 py-0.5 text-xs text-slate-700 dark:bg-white/10 dark:text-slate-200">
                    {status}
                  </span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
