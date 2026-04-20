import Link from "next/link";
import Image from "next/image";
import { MapPin, Users } from "lucide-react";
import { formatDate, formatMoney } from "@/lib/utils";
import { StatusBadge } from "@/components/StatusBadge";
import type { SessionStatus } from "@/types/domain";

type SessionCardProps = {
  session: {
    _id: string;
    title: string;
    sportType: string;
    date: string | Date;
    startTime: string;
    endTime: string;
    venueSnapshot: { name: string; address: string };
    maxPlayers: number;
    courtFee: number;
    status: SessionStatus;
  };
  confirmedCount: number;
};

const sportImages: Record<string, string> = {
  Badminton: "https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?auto=format&fit=crop&w=900&q=80",
  Football: "https://images.unsplash.com/photo-1551958219-acbc608c6377?auto=format&fit=crop&w=900&q=80",
  Basketball: "https://images.unsplash.com/photo-1546519638-68e109498ffc?auto=format&fit=crop&w=900&q=80",
  Tennis: "https://images.unsplash.com/photo-1622279457486-62dcc4a431d6?auto=format&fit=crop&w=900&q=80",
  Pickleball: "https://images.unsplash.com/photo-1612872087720-bb876e2e67d1?auto=format&fit=crop&w=900&q=80",
  Volleyball: "https://images.unsplash.com/photo-1592656094267-764a45160876?auto=format&fit=crop&w=900&q=80"
};

export function SessionCard({ session, confirmedCount }: SessionCardProps) {
  const estimatedFee = confirmedCount > 0 ? session.courtFee / confirmedCount : session.courtFee / session.maxPlayers;

  return (
    <Link href={`/sessions/${session._id}`} className="group block">
      <article className="surface overflow-hidden transition group-hover:-translate-y-0.5 group-hover:shadow-soft">
        <div className="relative h-36 overflow-hidden">
          <Image
            src={sportImages[session.sportType] ?? sportImages.Badminton}
            alt=""
            fill
            sizes="(min-width: 1280px) 33vw, (min-width: 768px) 50vw, 100vw"
            className="object-cover transition duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/55 to-transparent" />
          <div className="absolute left-4 top-4">
            <StatusBadge status={session.status} />
          </div>
          <div className="absolute bottom-4 left-4 right-4 text-white">
            <p className="text-sm font-medium opacity-90">{session.sportType}</p>
            <h2 className="mt-1 text-2xl font-bold leading-tight">{session.title}</h2>
          </div>
        </div>
        <div className="space-y-4 p-5">
          <div className="grid grid-cols-2 gap-3 text-sm">
            <div>
              <p className="text-muted">Date</p>
              <p className="font-semibold">{formatDate(session.date)}</p>
            </div>
            <div>
              <p className="text-muted">Time</p>
              <p className="font-semibold">
                {session.startTime} - {session.endTime}
              </p>
            </div>
          </div>
          <div className="space-y-2 text-sm">
            <p className="flex items-center gap-2 font-semibold">
              <MapPin size={16} className="text-coral" />
              {session.venueSnapshot.name}
            </p>
            <p className="pl-6 text-muted">{session.venueSnapshot.address}</p>
          </div>
          <div className="flex items-center justify-between rounded-lg bg-paper p-3 text-sm">
            <span className="flex items-center gap-2 font-semibold">
              <Users size={16} className="text-mint" />
              {confirmedCount}/{session.maxPlayers}
            </span>
            <span className="font-bold">{formatMoney(estimatedFee)} est.</span>
          </div>
        </div>
      </article>
    </Link>
  );
}
