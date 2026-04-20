import { cancelRegistration, registerForSession } from "@/lib/actions";
import { StatusBadge } from "@/components/StatusBadge";

type Props = {
  sessionId: string;
  player?: {
    playerName: string;
    playerPhone: string;
    status: "confirmed" | "waiting" | "cancelled";
  } | null;
  disabled?: boolean;
};

export function RegistrationForm({ sessionId, player, disabled }: Props) {
  if (player && player.status !== "cancelled") {
    return (
      <div className="surface space-y-4 p-5">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-sm text-muted">Your registration</p>
            <h3 className="text-xl font-bold">{player.playerName}</h3>
          </div>
          <StatusBadge status={player.status} />
        </div>
        <form action={cancelRegistration.bind(null, sessionId)}>
          <input type="hidden" name="playerPhone" value={player.playerPhone} />
          <button className="btn-secondary w-full" type="submit">
            Cancel registration
          </button>
        </form>
      </div>
    );
  }

  return (
    <form action={registerForSession.bind(null, sessionId)} className="surface space-y-4 p-5">
      <div>
        <h3 className="text-xl font-bold">Join this session</h3>
        <p className="mt-1 text-sm text-muted">
          Confirmed spots fill first. Extra players move to the waiting list.
        </p>
      </div>
      <div>
        <label className="label" htmlFor="playerName">
          Player name
        </label>
        <input className="field" id="playerName" name="playerName" placeholder="Nguyen An" required />
      </div>
      <div>
        <label className="label" htmlFor="playerPhone">
          Phone number
        </label>
        <input className="field" id="playerPhone" name="playerPhone" placeholder="090..." required />
      </div>
      <button className="btn-primary w-full" type="submit" disabled={disabled}>
        {disabled ? "Session closed" : "Register"}
      </button>
    </form>
  );
}
