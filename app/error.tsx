"use client";
export default function Error({ reset }: { error: Error; reset: () => void }) {
  return (
    <main className="min-h-screen grid place-items-center bg-porcelain p-6 text-center">
      <div>
        <h1 className="font-display text-4xl mb-4">The show hit a snag</h1>
        <button onClick={reset} className="rounded-full bg-cobalt text-white px-6 py-3 font-bold shadow-theater">Replay the theater</button>
      </div>
    </main>
  );
}
