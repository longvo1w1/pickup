# Pickup Sports Manager

Mobile-first pickup sports registration and court-fee management built with Next.js App Router, TypeScript, Tailwind CSS, MongoDB Atlas, and Mongoose.

## Setup

1. Install dependencies:

```bash
npm install
```

2. Create `.env.local` from `.env.example` and set `MONGODB_URI`.

3. Seed sample data:

```bash
npm run seed
```

4. Start the app:

```bash
npm run dev
```

Manager login after seeding:

```text
manager@pickup.local
pickup123
```

## Routes

- `/` upcoming sessions
- `/sessions/[id]` session detail and player registration
- `/manager/dashboard` manager dashboard
- `/manager/sessions/new` create session
- `/manager/sessions/[id]` edit session, manage players and payments
- `/manager/venues` venue management

## Business Rules

- Players are confirmed until `maxPlayers` is reached.
- Extra registrations go to the waiting list.
- When a confirmed player cancels, the first waiting player is promoted.
- Confirmed players split `courtFee`.
- `amountDue` rounds up to the nearest 1000 VND.
