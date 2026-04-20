import Link from "next/link";
import { logoutManager } from "@/lib/actions";

export function ManagerNav() {
  return (
    <header className="sticky top-0 z-20 border-b border-line bg-paper/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link href="/manager/dashboard" className="text-lg font-black">
          Pickup Manager
        </Link>
        <nav className="flex items-center gap-2 text-sm font-semibold">
          <Link className="rounded-lg px-3 py-2 hover:bg-white" href="/manager/dashboard">
            Dashboard
          </Link>
          <Link className="rounded-lg px-3 py-2 hover:bg-white" href="/manager/venues">
            Venues
          </Link>
          <form action={logoutManager}>
            <button className="rounded-lg px-3 py-2 text-muted hover:bg-white" type="submit">
              Logout
            </button>
          </form>
        </nav>
      </div>
    </header>
  );
}
