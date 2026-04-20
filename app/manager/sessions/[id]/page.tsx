import Link from "next/link";
import { notFound } from "next/navigation";
import { closeSession, requireManager } from "@/lib/actions";
import { connectToDatabase } from "@/lib/mongodb";
import { Registration } from "@/models/Registration";
import { Session } from "@/models/Session";
import { Venue } from "@/models/Venue";
import { FeeSummary } from "@/components/FeeSummary";
import { ManagerNav } from "@/components/ManagerNav";
import { PlayerList } from "@/components/PlayerList";
import { SessionForm } from "@/components/SessionForm";
import { StatusBadge } from "@/components/StatusBadge";
import { roundUpToNearestThousand, serializeDoc } from "@/lib/utils";

export const dynamic = "force-dynamic";

export default async function ManagerSessionPage({ params }: { params: Promise<{ id: string }> }) {
  await requireManager();
  await connectToDatabase();
  const { id } = await params;
  const [sessionRaw, venuesRaw, playersRaw] = await Promise.all([
    Session.findById(id).lean(),
    Venue.find().sort({ name: 1 }).lean(),
    Registration.find({ sessionId: id, status: { $ne: "cancelled" } }).sort({ status: 1, joinedAt: 1 }).lean()
  ]);

  if (!sessionRaw) notFound();

  const session: any = serializeDoc(sessionRaw);
  const venues: any[] = serializeDoc(venuesRaw);
  const players: any[] = serializeDoc(playersRaw);
  const confirmedCount = players.filter((player: any) => player.status === "confirmed").length;
  const amountDue = roundUpToNearestThousand(
    confirmedCount > 0 ? session.courtFee / confirmedCount : 0
  );

  async function lockCurrentSession() {
    "use server";
    await closeSession(id, "closed");
  }

  async function completeCurrentSession() {
    "use server";
    await closeSession(id, "completed");
  }

  return (
    <>
      <ManagerNav />
      <main className="mx-auto max-w-6xl px-4 py-8">
        <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
          <div>
            <Link href="/manager/dashboard" className="text-sm font-semibold text-muted">
              Back to dashboard
            </Link>
            <div className="mt-3 flex items-center gap-3">
              <h1 className="text-4xl font-black">{session.title}</h1>
              <StatusBadge status={session.status} />
            </div>
          </div>
          <div className="flex gap-2">
            <form action={lockCurrentSession}>
              <button className="btn-secondary" type="submit">
                Lock
              </button>
            </form>
            <form action={completeCurrentSession}>
              <button className="btn-primary" type="submit">
                Complete
              </button>
            </form>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <section className="space-y-5">
            <FeeSummary courtFee={session.courtFee} confirmedCount={confirmedCount} amountDue={amountDue} />
            <SessionForm
              venues={venues}
              session={{
                ...session,
                venueId: String(session.venueId)
              }}
            />
          </section>
          <section>
            <h2 className="mb-4 text-2xl font-black">Registrations</h2>
            <PlayerList players={players} sessionId={id} />
          </section>
        </div>
      </main>
    </>
  );
}
