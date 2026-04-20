import { formatMoney } from "@/lib/utils";

export function FeeSummary({
  courtFee,
  confirmedCount,
  amountDue
}: {
  courtFee: number;
  confirmedCount: number;
  amountDue: number;
}) {
  return (
    <div className="surface grid grid-cols-3 gap-2 p-4 text-center">
      <div>
        <p className="text-xs text-muted">Court fee</p>
        <p className="mt-1 font-bold">{formatMoney(courtFee)}</p>
      </div>
      <div>
        <p className="text-xs text-muted">Confirmed</p>
        <p className="mt-1 font-bold">{confirmedCount}</p>
      </div>
      <div>
        <p className="text-xs text-muted">Each pays</p>
        <p className="mt-1 font-bold text-mint">{formatMoney(amountDue)}</p>
      </div>
    </div>
  );
}
