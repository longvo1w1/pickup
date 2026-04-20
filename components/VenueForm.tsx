import { saveVenue } from "@/lib/actions";

const sports = ["Badminton", "Football", "Basketball", "Tennis", "Pickleball", "Volleyball"];

type Venue = {
  _id?: string;
  name?: string;
  address?: string;
  sportType?: string;
  defaultPrice?: number;
};

export function VenueForm({ venue }: { venue?: Venue }) {
  return (
    <form action={saveVenue} className="surface space-y-4 p-5">
      <input type="hidden" name="id" value={venue?._id ?? ""} />
      <div>
        <label className="label" htmlFor="name">
          Venue name
        </label>
        <input className="field" id="name" name="name" defaultValue={venue?.name} required />
      </div>
      <div>
        <label className="label" htmlFor="address">
          Address
        </label>
        <input className="field" id="address" name="address" defaultValue={venue?.address} required />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="label" htmlFor="sportType">
            Sport
          </label>
          <select className="field" id="sportType" name="sportType" defaultValue={venue?.sportType ?? "Badminton"}>
            {sports.map((sport) => (
              <option key={sport} value={sport}>
                {sport}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="label" htmlFor="defaultPrice">
            Default price
          </label>
          <input
            className="field"
            id="defaultPrice"
            name="defaultPrice"
            type="number"
            min="0"
            step="1000"
            defaultValue={venue?.defaultPrice ?? 0}
          />
        </div>
      </div>
      <button className="btn-primary w-full" type="submit">
        Save venue
      </button>
    </form>
  );
}
