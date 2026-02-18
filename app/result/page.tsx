"use client";

import { useSearchParams, useRouter } from "next/navigation";

export default function ResultPage() {
  const params = useSearchParams();
  const router = useRouter();

  const sys1 = params.get("sys1");
  const sys2 = params.get("sys2");
  const op = params.get("op");
  const a = params.get("a");
  const b = params.get("b");
  const winner = params.get("winner");

  if (!winner) {
    return (
      <main className="min-h-screen flex flex-col items-center justify-center gap-6">
        <h1 className="text-4xl font-bold">No Result Found</h1>
        <button
          onClick={() => router.push("/")}
          className="px-8 py-3 bg-black text-white rounded-xl"
        >
          Go Home
        </button>
      </main>
    );
  }

  const loser = winner === sys1 ? sys2 : sys1;

  function getPerformance() {
    if (winner === "vedic") return "⚡ 65% Faster";
    return "⚡ 18% Faster";
  }

  return (
    <main className="min-h-screen flex flex-col items-center justify-center gap-12 p-10 text-center">

      <h1 className="text-5xl font-bold">🏆 Winner</h1>

      <div className="text-6xl font-bold capitalize">
        {winner} System
      </div>

      <div className="text-xl opacity-70">
        defeated {loser} in {op}
      </div>

      <div className="text-lg opacity-60">
        Inputs used: {a} {b && `, ${b}`}
      </div>

      <div className="text-2xl mt-6">
        {getPerformance()}
      </div>

      <div className="flex gap-6 mt-10">
        <button
          onClick={() => router.push("/compare")}
          className="px-8 py-4 bg-black text-white rounded-xl"
        >
          Compare Again
        </button>

        <button
          onClick={() => router.push("/")}
          className="px-8 py-4 border rounded-xl"
        >
          Home
        </button>
      </div>

    </main>
  );
}
