import "dotenv/config";
import bcrypt from "bcryptjs";
import { connectToDatabase } from "@/lib/mongodb";
import { syncSessionFinance } from "@/lib/business";
import { Registration } from "@/models/Registration";
import { Session } from "@/models/Session";
import { User } from "@/models/User";
import { Venue } from "@/models/Venue";

function addDays(days: number) {
  const date = new Date();
  date.setDate(date.getDate() + days);
  date.setHours(0, 0, 0, 0);
  return date;
}

async function main() {
  await connectToDatabase();

  await Promise.all([
    User.deleteMany({}),
    Venue.deleteMany({}),
    Session.deleteMany({}),
    Registration.deleteMany({})
  ]);

  const passwordHash = await bcrypt.hash(process.env.MANAGER_PASSWORD ?? "pickup123", 10);
  const manager = await User.create({
    name: "Pickup Manager",
    email: process.env.MANAGER_EMAIL ?? "manager@pickup.local",
    passwordHash,
    role: "manager"
  });

  const venues = await Venue.insertMany([
    {
      name: "Saigon Smash Club",
      address: "12 Nguyen Van Huong, Thao Dien, Ho Chi Minh City",
      sportType: "Badminton",
      defaultPrice: 480000
    },
    {
      name: "District 7 Arena",
      address: "88 Nguyen Thi Thap, District 7, Ho Chi Minh City",
      sportType: "Football",
      defaultPrice: 900000
    },
    {
      name: "Riverside Court",
      address: "5 Ton Duc Thang, District 1, Ho Chi Minh City",
      sportType: "Basketball",
      defaultPrice: 650000
    }
  ]);

  const sessions = await Session.insertMany([
    {
      title: "Tuesday Badminton",
      sportType: "Badminton",
      date: addDays(2),
      startTime: "19:00",
      endTime: "21:00",
      venueId: venues[0]._id,
      venueSnapshot: { name: venues[0].name, address: venues[0].address },
      maxPlayers: 8,
      courtFee: 480000,
      status: "open",
      notes: "Bring your own racket. Shuttle fee is included.",
      createdBy: manager._id
    },
    {
      title: "Sunday 5v5 Football",
      sportType: "Football",
      date: addDays(5),
      startTime: "17:30",
      endTime: "19:00",
      venueId: venues[1]._id,
      venueSnapshot: { name: venues[1].name, address: venues[1].address },
      maxPlayers: 10,
      courtFee: 900000,
      status: "open",
      notes: "Teams are split at the field.",
      createdBy: manager._id
    },
    {
      title: "Friday Hoops",
      sportType: "Basketball",
      date: addDays(4),
      startTime: "20:00",
      endTime: "22:00",
      venueId: venues[2]._id,
      venueSnapshot: { name: venues[2].name, address: venues[2].address },
      maxPlayers: 6,
      courtFee: 650000,
      status: "open",
      notes: "Half-court runs, first six are confirmed.",
      createdBy: manager._id
    }
  ]);

  await Registration.insertMany([
    { sessionId: sessions[0]._id, playerName: "Minh Tran", playerPhone: "0901000001", status: "confirmed", paymentStatus: "paid" },
    { sessionId: sessions[0]._id, playerName: "Linh Pham", playerPhone: "0901000002", status: "confirmed", paymentStatus: "unpaid" },
    { sessionId: sessions[0]._id, playerName: "Bao Nguyen", playerPhone: "0901000003", status: "confirmed", paymentStatus: "unpaid" },
    { sessionId: sessions[1]._id, playerName: "An Le", playerPhone: "0902000001", status: "confirmed", paymentStatus: "unpaid" },
    { sessionId: sessions[1]._id, playerName: "Khoa Vu", playerPhone: "0902000002", status: "confirmed", paymentStatus: "paid" },
    { sessionId: sessions[2]._id, playerName: "Duc Ho", playerPhone: "0903000001", status: "confirmed", paymentStatus: "unpaid" },
    { sessionId: sessions[2]._id, playerName: "Mai Do", playerPhone: "0903000002", status: "waiting", paymentStatus: "unpaid" }
  ]);

  await Promise.all(sessions.map((session) => syncSessionFinance(String(session._id))));

  console.log("Seed complete");
  console.log(`Manager: ${process.env.MANAGER_EMAIL ?? "manager@pickup.local"} / ${process.env.MANAGER_PASSWORD ?? "pickup123"}`);
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    const mongoose = await import("mongoose");
    await mongoose.default.disconnect();
  });
