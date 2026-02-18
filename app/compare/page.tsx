"use client";

import { useState } from "react";
import { systems } from "@/data/systems";
import SystemCard from "@/app/components/SystemCard";
import { useRouter } from "next/navigation";
//import { useMathStore } from "@/store/useMathStore";

export default function ComparePage() {
  const [selected, setSelected] = useState<string[]>([]);
  const router = useRouter();

  const toggleSystem = (id: string) => {
    if (selected.includes(id)) {
      setSelected(selected.filter((s) => s !== id));
      return;
    }

    if (selected.length === 2) return;
    setSelected([...selected, id]);
  };

  return (
    <main className="min-h-screen p-10">
      <h1 className="text-5xl font-bold mb-10 text-center">
        Choose Two Systems
      </h1>

      <div className="grid md:grid-cols-3 gap-6">
        {systems.map((sys) => (
          <SystemCard
            key={sys.id}
            id={sys.id}
            name={sys.name}
            origin={sys.origin}
            description={sys.description}
            gradient={sys.color}
            selected={selected.includes(sys.id)}
            onSelect={() => toggleSystem(sys.id)}
          />
        ))}
      </div>

      {selected.length === 2 && (
        <div className="text-center mt-12">
         
          <button
  onClick={() => {
    router.push(`/operations?sys1=${selected[0]}&sys2=${selected[1]}`);
  }}
  className="px-10 py-4 bg-white text-black rounded-full text-xl font-bold"
>
  Continue →
</button>


        </div>
      )}
    </main>
  );
}
