"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { runBattle } from "@/lib/fakeEngine";
import { useMathStore } from "@/store/useMathStore";

export default function BattlePage() {
  const router = useRouter();
  const setWinner = useMathStore((s) => s.setWinner);

  useEffect(() => {
    runBattle().then((res) => {
      setWinner(res.winner);
      router.push("/result");
    });
  }, []);

  return (
    <main className="min-h-screen flex items-center justify-center text-4xl">
      ⚡ Systems Calculating...
    </main>
  );
}
