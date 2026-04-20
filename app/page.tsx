import Link from "next/link";
import { CalendarPlus } from "lucide-react";
import { connectToDatabase } from "@/lib/mongodb";
import { Registration } from "@/models/Registration";
import { Session } from "@/models/Session";
import { SessionCard } from "@/components/SessionCard";
import { serializeDoc } from "@/lib/utils";

export const dynamic = "force-dynamic";

async function getUpcomingSessions() {
  await connectToDatabase();
  const today = new Date(new Date().toDateString());
  const sessions = await Session.find({ date: { $gte: today }, status: { $ne: "completed" } })
    .sort({ date: 1, startTime: 1 })
    .lean();
  const counts = await Registration.aggregate([
    { $match: { status: { $in: ["confirmed", "waiting"] } } },
    { $group: { _id: { sessionId: "$sessionId", status: "$status" }, count: { $sum: 1 } } }
  ]);

  const countMap = new Map<string, number>();
  counts.forEach((row) => {
    if (row._id.status === "confirmed") countMap.set(String(row._id.sessionId), row.count);
  });

  return serializeDoc(sessions).map((session: any) => ({
    ...session,
    confirmedCount: countMap.get(String(session._id)) ?? 0
  }));
}

export default async function HomePage() {
  const sessions = await getUpcomingSessions();

  return (
    <main className="mx-auto max-w-6xl px-4 pb-24 pt-6 sm:pt-10">
      <header className="mb-8 flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-bold uppercase text-mint">Pickup</p>
          <h1 className="mt-2 max-w-2xl text-4xl font-black leading-tight sm:text-5xl">
            Join the next game without Messenger chaos.
          </h1>
          <p className="mt-4 max-w-xl text-base leading-7 text-muted">
            Register, see your spot, and know the estimated court fee before game day.
          </p>
        </div>
        <Link className="btn-secondary hidden sm:inline-flex" href="/manager/dashboard">
          Manager
        </Link>
      </header>

      {sessions.length === 0 ? (
        <section className="surface p-8 text-center">
          <CalendarPlus className="mx-auto text-mint" size={36} />
          <h2 className="mt-4 text-2xl font-bold">No upcoming sessions</h2>
          <p className="mt-2 text-muted">Check back when your manager opens the next game.</p>
        </section>
      ) : (
        <section className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {sessions.map((session: any) => (
            <SessionCard key={session._id} session={session} confirmedCount={session.confirmedCount} />
          ))}
        </section>
      )}

      <Link className="btn-primary fixed bottom-4 left-4 right-4 sm:hidden" href="/manager/dashboard">
        Manager area
      </Link>
    </main>
  );
}
