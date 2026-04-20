export default function Loading() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-8">
      <div className="h-10 w-48 animate-pulse rounded-lg bg-line" />
      <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {[1, 2, 3].map((item) => (
          <div key={item} className="surface h-80 animate-pulse bg-white" />
        ))}
      </div>
    </main>
  );
}
