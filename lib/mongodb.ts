import mongoose from "mongoose";

type CachedConnection = {
  conn: typeof mongoose | null;
  promise: Promise<typeof mongoose> | null;
};

declare global {
  var mongooseCache: CachedConnection | undefined;
}

const cached = global.mongooseCache ?? { conn: null, promise: null };
global.mongooseCache = cached;

export async function connectToDatabase() {
  if (cached.conn) return cached.conn;

  const MONGODB_URI = process.env.MONGODB_URI;
  if (!MONGODB_URI) {
    throw new Error("MONGODB_URI is not set. Copy .env.example to .env.local and add your MongoDB Atlas URI.");
  }

  cached.promise ??= mongoose.connect(MONGODB_URI, {
    dbName: process.env.MONGODB_DB ?? "pickup"
  });

  cached.conn = await cached.promise;
  return cached.conn;
}
