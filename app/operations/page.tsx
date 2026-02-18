"use client";

import { useRouter, useSearchParams } from "next/navigation";


const operations = [
  { name: "Addition", icon: "➕" },
  { name: "Subtraction", icon: "➖" },
  { name: "Multiplication", icon: "✖️" },
  { name: "Division", icon: "➗" },
  { name: "Square Root", icon: "√" },
  { name: "Power", icon: "xʸ" },
];

export default function OperationsPage() {
  const router = useRouter();
  const params = useSearchParams();
const sys1 = params.get("sys1");
const sys2 = params.get("sys2");


  function selectOperation(op: string) {
    localStorage.setItem("operation", op);
    router.push(`/inputs?sys1=${sys1}&sys2=${sys2}&op=${op}`);
  }

  return (
    <main className="min-h-screen flex flex-col items-center justify-center gap-10">
      
      <h1 className="text-5xl font-bold">Choose Operation</h1>

      <div className="grid grid-cols-3 gap-6">
        {operations.map((op) => (
          <div
            key={op.name}
            onClick={() => selectOperation(op.name)}
            className="cursor-pointer p-10 rounded-2xl bg-white/10 backdrop-blur hover:scale-105 transition text-center"
          >
            <div className="text-4xl">{op.icon}</div>
            <div className="mt-3 text-xl">{op.name}</div>
          </div>
        ))}
      </div>

    </main>
  );
}
