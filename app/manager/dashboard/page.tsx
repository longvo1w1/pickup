import Link from "next/link";
import { CalendarDays, CircleDollarSign, Users, Volleyball } from "lucide-react";
import { requireManager } from "@/lib/actions";
import { connectToDatabase } from "@/lib/mongodb";
import { Registration } from "@/models/Registration";
import { Session } from "@/models/Session";
import { Venue } from "@/models/Venue";
import { DashboardStatCard } from "@/components/DashboardStatCard";
import { ManagerNav } from "@/components/ManagerNav";
import { ManagerSessionTable } from "@/components/ManagerSessionTable";
import { formatMoney, serializeDoc } from "@/lib/utils";

export const dynamic = "force-dynamic";

async function getDashboardData() {
  await connectToDatabase();
  const today = new Date(new Date().toDateString());
  const [sessions, venueCount, confirmedCount, unpaid] = await Promise.all([
    Session.find({ date: { $gte: today } }).sort({ date: 1, startTime: 1 }).lean(),
    Venue.countDocuments(),
    Registration.countDocuments({ status: "confirmed" }),
    Registration.aggregate([
      { $match: { status: "confirmed", paymentStatus: "unpaid" } },
      { $group: { _id: null, amount: { $sum: "$amountDue" } } }
    ])
  ]);

  const counts = await Registration.aggregate([
    { $match: { status: { $in: ["confirmed", "waiting"] } } },
    { $group: { _id: { sessionId: "$sessionId", status: "$status" }, count: { $sum: 1 } } }
  ]);

  const countMap = new Map<string, { confirmedCount: number; waitingCount: number }>();
  counts.forEach((row) => {
    const key = String(row._id.sessionId);
    const current = countMap.get(key) ?? { confirmedCount: 0, waitingCount: 0 };
    if (row._id.status === "confirmed") current.confirmedCount = row.count;
    if (row._id.status === "waiting") current.waitingCount = row.count;
    countMap.set(key, current);
  });

  return {
    sessions: (serializeDoc(sessions) as any[]).map((session: any) => ({
      ...session,
      ...(countMap.get(String(session._id)) ?? { confirmedCount: 0, waitingCount: 0 })
    })),
    venueCount,
    confirmedCount,
    unpaidAmount: unpaid[0]?.amount ?? 0
  };
}

export default async function ManagerDashboardPage() {
  await requireManager();
  const data = await getDashboardData();

  return (
    <>
      <ManagerNav />
      <main className="mx-auto max-w-6xl px-4 py-8">
        <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-sm font-bold uppercase text-mint">Dashboard</p>
            <h1 className="mt-2 text-4xl font-black">Sessions and payments</h1>
          </div>
          <Link href="/manager/sessions/new" className="btn-primary">
            New session
          </Link>
        </div>

        <section className="mb-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <DashboardStatCard label="Upcoming sessions" value={data.sessions.length} icon={CalendarDays} />
          <DashboardStatCard label="Confirmed players" value={data.confirmedCount} icon={Users} />
          <DashboardStatCard label="Venues" value={data.venueCount} icon={Volleyball} />
          <DashboardStatCard label="Unpaid amount" value={formatMoney(data.unpaidAmount)} icon={CircleDollarSign} />
        </section>

        <ManagerSessionTable sessions={data.sessions} />
      </main>
    </>
  );
}
