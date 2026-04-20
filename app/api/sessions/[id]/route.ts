import { NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/mongodb";
import { Registration } from "@/models/Registration";
import { Session } from "@/models/Session";
import { serializeDoc } from "@/lib/utils";

export const dynamic = "force-dynamic";

export async function GET(_: Request, { params }: { params: Promise<{ id: string }> }) {
  await connectToDatabase();
  const { id } = await params;
  const session = await Session.findById(id).lean();
  const registrations = await Registration.find({ sessionId: id, status: { $ne: "cancelled" } })
    .sort({ status: 1, joinedAt: 1 })
    .lean();

  if (!session) {
    return NextResponse.json({ error: "Session not found" }, { status: 404 });
  }

  return NextResponse.json({ session: serializeDoc(session), registrations: serializeDoc(registrations) });
}
