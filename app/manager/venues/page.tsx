import { requireManager } from "@/lib/actions";
import { connectToDatabase } from "@/lib/mongodb";
import { Venue } from "@/models/Venue";
import { ManagerNav } from "@/components/ManagerNav";
import { VenueForm } from "@/components/VenueForm";
import { formatMoney, serializeDoc } from "@/lib/utils";

export const dynamic = "force-dynamic";

export default async function ManagerVenuesPage() {
  await requireManager();
  await connectToDatabase();
  const venues = serializeDoc(await Venue.find().sort({ name: 1 }).lean());

  return (
    <>
      <ManagerNav />
      <main className="mx-auto max-w-6xl px-4 py-8">
        <div className="mb-6">
          <p className="text-sm font-bold uppercase text-mint">Venues</p>
          <h1 className="mt-2 text-4xl font-black">Courts and places</h1>
        </div>
        <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
          <section>
            <h2 className="mb-4 text-2xl font-black">Add venue</h2>
            <VenueForm />
          </section>
          <section>
            <h2 className="mb-4 text-2xl font-black">Saved venues</h2>
            <div className="space-y-4">
              {venues.map((venue: any) => (
                <div key={venue._id} className="surface p-5">
                  <div className="mb-4 flex items-start justify-between gap-3">
                    <div>
                      <p className="font-bold">{venue.name}</p>
                      <p className="text-sm text-muted">{venue.address}</p>
                    </div>
                    <p className="rounded-full bg-paper px-3 py-1 text-xs font-bold">{venue.sportType}</p>
                  </div>
                  <p className="mb-4 text-sm font-semibold text-muted">Default: {formatMoney(venue.defaultPrice)}</p>
                  <VenueForm venue={venue} />
                </div>
              ))}
              {venues.length === 0 ? <div className="surface p-6 text-center text-sm text-muted">No venues yet.</div> : null}
            </div>
          </section>
        </div>
      </main>
    </>
  );
}
