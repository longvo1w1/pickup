"use client";

export default function ErrorPage({ error, reset }: { error: Error; reset: () => void }) {
  return (
    <main className="mx-auto flex min-h-screen max-w-xl items-center px-4">
      <div className="surface w-full p-6 text-center">
        <h1 className="text-3xl font-black">Something went wrong</h1>
        <p className="mt-3 text-sm text-muted">{error.message}</p>
        <button className="btn-primary mt-5" onClick={reset}>
          Try again
        </button>
      </div>
    </main>
  );
}
