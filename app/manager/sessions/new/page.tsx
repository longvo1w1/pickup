import Link from "next/link";
import { requireManager } from "@/lib/actions";
import { connectToDatabase } from "@/lib/mongodb";
import { Venue } from "@/models/Venue";
import { ManagerNav } from "@/components/ManagerNav";
import { SessionForm } from "@/components/SessionForm";
import { serializeDoc } from "@/lib/utils";

export const dynamic = "force-dynamic";

export default async function NewSessionPage() {
  await requireManager();
  await connectToDatabase();
  const venues: any[] = serializeDoc(await Venue.find().sort({ name: 1 }).lean());

  return (
    <>
      <ManagerNav />
      <main className="mx-auto max-w-3xl px-4 py-8">
        <div className="mb-6">
          <Link href="/manager/dashboard" className="text-sm font-semibold text-muted">
            Back to dashboard
          </Link>
          <h1 className="mt-3 text-4xl font-black">New session</h1>
        </div>
        {venues.length === 0 ? (
          <div className="surface p-6 text-center">
            <p className="font-bold">Add a venue first.</p>
            <Link className="btn-primary mt-4" href="/manager/venues">
              Manage venues
            </Link>
          </div>
        ) : (
          <SessionForm venues={venues} />
        )}
      </main>
    </>
  );
}
