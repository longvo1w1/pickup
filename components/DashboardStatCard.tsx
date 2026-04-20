import type { LucideIcon } from "lucide-react";

export function DashboardStatCard({
  label,
  value,
  icon: Icon
}: {
  label: string;
  value: string | number;
  icon: LucideIcon;
}) {
  return (
    <div className="surface p-5">
      <div className="flex items-center justify-between">
        <p className="text-sm font-semibold text-muted">{label}</p>
        <div className="rounded-lg bg-mint/10 p-2 text-mint">
          <Icon size={18} />
        </div>
      </div>
      <p className="mt-4 text-3xl font-bold">{value}</p>
    </div>
  );
}
