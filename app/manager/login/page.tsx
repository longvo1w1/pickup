import { loginManager } from "@/lib/actions";

export default async function ManagerLoginPage({
  searchParams
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const query = await searchParams;

  return (
    <main className="mx-auto flex min-h-screen max-w-md items-center px-4">
      <form action={loginManager} className="surface w-full space-y-5 p-6">
        <div>
          <p className="text-sm font-bold uppercase text-mint">Manager</p>
          <h1 className="mt-2 text-3xl font-black">Sign in</h1>
          <p className="mt-2 text-sm text-muted">Seed login: manager@pickup.local / pickup123</p>
        </div>
        {query.error ? <p className="rounded-lg bg-coral/10 p-3 text-sm font-semibold text-coral">Invalid login.</p> : null}
        <div>
          <label className="label" htmlFor="email">
            Email
          </label>
          <input className="field" id="email" name="email" type="email" defaultValue="manager@pickup.local" required />
        </div>
        <div>
          <label className="label" htmlFor="password">
            Password
          </label>
          <input className="field" id="password" name="password" type="password" defaultValue="pickup123" required />
        </div>
        <button className="btn-primary w-full" type="submit">
          Enter dashboard
        </button>
      </form>
    </main>
  );
}
