import Link from "next/link";
import { ArrowLeft, MapPin, Users } from "lucide-react";
import { notFound } from "next/navigation";
import { connectToDatabase } from "@/lib/mongodb";
import { Registration } from "@/models/Registration";
import { Session } from "@/models/Session";
import { FeeSummary } from "@/components/FeeSummary";
import { RegistrationForm } from "@/components/RegistrationForm";
import { StatusBadge } from "@/components/StatusBadge";
import { formatDate, formatMoney, roundUpToNearestThousand, serializeDoc } from "@/lib/utils";

export const dynamic = "force-dynamic";

export default async function SessionDetailPage({
  params,
  searchParams
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ phone?: string; error?: string }>;
}) {
  await connectToDatabase();
  const { id } = await params;
  const query = await searchParams;
  const session: any = serializeDoc(await Session.findById(id).lean());

  if (!session) notFound();

  const registrations: any[] = serializeDoc(
    await Registration.find({ sessionId: id, status: { $ne: "cancelled" } }).sort({ status: 1, joinedAt: 1 }).lean()
  );
  const confirmed = registrations.filter((item: any) => item.status === "confirmed");
  const waiting = registrations.filter((item: any) => item.status === "waiting");
  const player = query.phone
    ? registrations.find((item: any) => item.playerPhone === query.phone)
    : null;
  const amountDue = roundUpToNearestThousand(
    confirmed.length > 0 ? session.courtFee / confirmed.length : 0
  );
  const closed = session.status === "closed" || session.status === "completed";

  return (
    <main className="mx-auto max-w-5xl px-4 pb-28 pt-5">
      <Link href="/" className="mb-5 inline-flex items-center gap-2 text-sm font-semibold text-muted">
        <ArrowLeft size={16} /> Sessions
      </Link>

      <section className="grid gap-5 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="space-y-5">
          <div className="surface overflow-hidden">
            <div className="bg-ink p-6 text-white">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-semibold text-mint">{session.sportType}</p>
                  <h1 className="mt-2 text-4xl font-black leading-tight">{session.title}</h1>
                </div>
                <StatusBadge status={session.status} />
              </div>
            </div>
            <div className="space-y-5 p-5">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-muted">Date</p>
                  <p className="font-bold">{formatDate(session.date)}</p>
                </div>
                <div>
                  <p className="text-sm text-muted">Time</p>
                  <p className="font-bold">
                    {session.startTime} - {session.endTime}
                  </p>
                </div>
              </div>
              <div className="flex gap-3">
                <MapPin className="mt-1 shrink-0 text-coral" size={18} />
                <div>
                  <p className="font-bold">{session.venueSnapshot.name}</p>
                  <p className="text-sm leading-6 text-muted">{session.venueSnapshot.address}</p>
                </div>
              </div>
              <div className="flex gap-3">
                <Users className="mt-1 shrink-0 text-mint" size={18} />
                <div>
                  <p className="font-bold">
                    {confirmed.length}/{session.maxPlayers} confirmed
                  </p>
                  <p className="text-sm text-muted">
                    {waiting.length} waiting · {formatMoney(amountDue)} due when confirmed
                  </p>
                </div>
              </div>
              {session.notes ? <p className="rounded-lg bg-paper p-4 text-sm text-muted">{session.notes}</p> : null}
            </div>
          </div>

          <FeeSummary courtFee={session.courtFee} confirmedCount={confirmed.length} amountDue={amountDue} />

          <div className="surface p-5">
            <h2 className="text-xl font-bold">Players</h2>
            <div className="mt-4 space-y-3">
              {[...confirmed, ...waiting].map((item: any) => (
                <div key={item._id} className="flex items-center justify-between gap-3 rounded-lg bg-paper p-3">
                  <div>
                    <p className="font-semibold">{item.playerName}</p>
                    <p className="text-sm text-muted">{item.status === "confirmed" ? "Confirmed" : "Waiting list"}</p>
                  </div>
                  <StatusBadge status={item.status} />
                </div>
              ))}
              {registrations.length === 0 ? <p className="text-sm text-muted">Be the first player in.</p> : null}
            </div>
          </div>
        </div>

        <aside className="lg:sticky lg:top-5 lg:self-start">
          {query.error ? (
            <div className="mb-4 rounded-lg border border-coral/20 bg-coral/10 p-4 text-sm font-semibold text-coral">
              Registration could not be completed. Check the details and try again.
            </div>
          ) : null}
          <RegistrationForm sessionId={id} player={player} disabled={closed} />
        </aside>
      </section>
    </main>
  );
}
