import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";

export default function SettingsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Settings</h1>
        <p className="text-sm text-slate-500">Organization, locations, taxes, and users</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Organization profile</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <input className="h-11 rounded-xl border border-slate-200/70 bg-white px-3 text-sm outline-none transition-base focus:ring-2 focus:ring-[--brand]/30 dark:border-white/10 dark:bg-slate-900" placeholder="Company name" />
            <input className="h-11 rounded-xl border border-slate-200/70 bg-white px-3 text-sm outline-none transition-base focus:ring-2 focus:ring-[--brand]/30 dark:border-white/10 dark:bg-slate-900" placeholder="Email" />
          </div>
          <div className="mt-4">
            <Button>Save changes</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
