import Link from "next/link";
import { formatDate, formatMoney } from "@/lib/utils";
import { StatusBadge } from "@/components/StatusBadge";
import type { SessionStatus } from "@/types/domain";

type Row = {
  _id: string;
  title: string;
  sportType: string;
  date: string | Date;
  startTime: string;
  venueSnapshot: { name: string };
  maxPlayers: number;
  courtFee: number;
  status: SessionStatus;
  confirmedCount: number;
  waitingCount: number;
};

export function ManagerSessionTable({ sessions }: { sessions: Row[] }) {
  if (sessions.length === 0) {
    return <div className="surface p-8 text-center text-sm text-muted">No sessions yet.</div>;
  }

  return (
    <div className="surface overflow-hidden">
      <div className="hidden grid-cols-[1.5fr_1fr_1fr_1fr_auto] gap-4 border-b border-line px-5 py-3 text-xs font-bold uppercase text-muted md:grid">
        <span>Session</span>
        <span>Date</span>
        <span>Players</span>
        <span>Fee</span>
        <span>Status</span>
      </div>
      <div className="divide-y divide-line">
        {sessions.map((session) => (
          <Link
            key={session._id}
            href={`/manager/sessions/${session._id}`}
            className="grid gap-3 px-5 py-4 transition hover:bg-paper md:grid-cols-[1.5fr_1fr_1fr_1fr_auto] md:items-center"
          >
            <div>
              <p className="font-bold">{session.title}</p>
              <p className="text-sm text-muted">
                {session.sportType} at {session.venueSnapshot.name}
              </p>
            </div>
            <p className="text-sm">
              {formatDate(session.date)} · {session.startTime}
            </p>
            <p className="text-sm font-semibold">
              {session.confirmedCount}/{session.maxPlayers}
              {session.waitingCount > 0 ? <span className="text-gold"> +{session.waitingCount} waiting</span> : null}
            </p>
            <p className="text-sm font-semibold">{formatMoney(session.courtFee)}</p>
            <StatusBadge status={session.status} />
          </Link>
        ))}
      </div>
    </div>
  );
}
