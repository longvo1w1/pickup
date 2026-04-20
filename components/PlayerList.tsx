import { updatePayment } from "@/lib/actions";
import { formatMoney } from "@/lib/utils";
import { StatusBadge } from "@/components/StatusBadge";

type Player = {
  _id: string;
  playerName: string;
  playerPhone: string;
  status: "confirmed" | "waiting" | "cancelled";
  paymentStatus: "paid" | "unpaid";
  amountDue: number;
};

export function PlayerList({ players, sessionId }: { players: Player[]; sessionId: string }) {
  if (players.length === 0) {
    return <div className="surface p-6 text-center text-sm text-muted">No registrations yet.</div>;
  }

  return (
    <div className="space-y-3">
      {players.map((player) => (
        <div key={player._id} className="surface p-4">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="font-bold">{player.playerName}</p>
              <p className="text-sm text-muted">{player.playerPhone}</p>
            </div>
            <StatusBadge status={player.status} />
          </div>
          <div className="mt-4 flex items-center justify-between gap-3">
            <div>
              <p className="text-xs text-muted">Amount due</p>
              <p className="font-semibold">{formatMoney(player.amountDue)}</p>
            </div>
            {player.status === "confirmed" ? (
              <form action={updatePayment.bind(null, player._id, sessionId)} className="flex items-center gap-2">
                <select className="field py-2" name="paymentStatus" defaultValue={player.paymentStatus}>
                  <option value="unpaid">Unpaid</option>
                  <option value="paid">Paid</option>
                </select>
                <button className="btn-secondary py-2" type="submit">
                  Save
                </button>
              </form>
            ) : (
              <StatusBadge status={player.paymentStatus} />
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
