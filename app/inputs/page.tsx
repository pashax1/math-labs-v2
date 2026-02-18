"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export default function InputsPage() {
  const router = useRouter();
  const [a,setA] = useState("");
  const [b,setB] = useState("");

  function startCompare(){
    localStorage.setItem("valueA", a);
    localStorage.setItem("valueB", b);
    router.push("/systems");
  }

  return (
    <main className="min-h-screen flex flex-col items-center justify-center gap-8">
      
      <h1 className="text-5xl font-bold">Enter Numbers</h1>

      <input
        placeholder="First number"
        value={a}
        onChange={(e)=>setA(e.target.value)}
        className="p-4 rounded-xl text-white w-72"
      />

      <input
        placeholder="Second number"
        value={b}
        onChange={(e)=>setB(e.target.value)}
        className="p-4 rounded-xl text-white w-72"
      />

      <button
        onClick={startCompare}
        className="bg-white text-black px-8 py-4 rounded-xl font-bold hover:scale-105"
      >
        Run Comparison →
      </button>

    </main>
  );
}
