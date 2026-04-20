import { saveSession } from "@/lib/actions";

const sports = ["Badminton", "Football", "Basketball", "Tennis", "Pickleball", "Volleyball"];
const statuses = ["open", "full", "closed", "completed"];

type Venue = { _id: string; name: string; sportType: string; defaultPrice: number };
type Session = {
  _id?: string;
  title?: string;
  sportType?: string;
  date?: string | Date;
  startTime?: string;
  endTime?: string;
  venueId?: string;
  maxPlayers?: number;
  courtFee?: number;
  status?: string;
  notes?: string;
};

function dateInput(value?: string | Date) {
  if (!value) return "";
  return new Date(value).toISOString().slice(0, 10);
}

export function SessionForm({ venues, session }: { venues: Venue[]; session?: Session }) {
  return (
    <form action={saveSession} className="surface space-y-4 p-5">
      <input type="hidden" name="id" value={session?._id ?? ""} />
      <div>
        <label className="label" htmlFor="title">
          Title
        </label>
        <input className="field" id="title" name="title" defaultValue={session?.title} required />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="label" htmlFor="sportType">
            Sport
          </label>
          <select className="field" id="sportType" name="sportType" defaultValue={session?.sportType ?? "Badminton"}>
            {sports.map((sport) => (
              <option key={sport} value={sport}>
                {sport}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="label" htmlFor="venueId">
            Venue
          </label>
          <select className="field" id="venueId" name="venueId" defaultValue={session?.venueId ?? venues[0]?._id} required>
            {venues.map((venue) => (
              <option key={venue._id} value={venue._id}>
                {venue.name}
              </option>
            ))}
          </select>
        </div>
      </div>
      <div className="grid gap-4 sm:grid-cols-3">
        <div>
          <label className="label" htmlFor="date">
            Date
          </label>
          <input className="field" id="date" name="date" type="date" defaultValue={dateInput(session?.date)} required />
        </div>
        <div>
          <label className="label" htmlFor="startTime">
            Start
          </label>
          <input className="field" id="startTime" name="startTime" type="time" defaultValue={session?.startTime ?? "19:00"} required />
        </div>
        <div>
          <label className="label" htmlFor="endTime">
            End
          </label>
          <input className="field" id="endTime" name="endTime" type="time" defaultValue={session?.endTime ?? "21:00"} required />
        </div>
      </div>
      <div className="grid gap-4 sm:grid-cols-3">
        <div>
          <label className="label" htmlFor="maxPlayers">
            Max players
          </label>
          <input className="field" id="maxPlayers" name="maxPlayers" type="number" min="1" defaultValue={session?.maxPlayers ?? 8} required />
        </div>
        <div>
          <label className="label" htmlFor="courtFee">
            Court fee
          </label>
          <input className="field" id="courtFee" name="courtFee" type="number" min="0" step="1000" defaultValue={session?.courtFee ?? 0} />
        </div>
        <div>
          <label className="label" htmlFor="status">
            Status
          </label>
          <select className="field" id="status" name="status" defaultValue={session?.status ?? "open"}>
            {statuses.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>
        </div>
      </div>
      <div>
        <label className="label" htmlFor="notes">
          Notes
        </label>
        <textarea className="field min-h-24" id="notes" name="notes" defaultValue={session?.notes} />
      </div>
      <button className="btn-primary w-full" type="submit" disabled={venues.length === 0}>
        Save session
      </button>
    </form>
  );
}
