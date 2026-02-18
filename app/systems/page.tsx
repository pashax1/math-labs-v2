"use client"
import { useRouter } from "next/navigation"
import { useState } from "react"

export default function SystemsPage() {
  const router = useRouter()
  const [selected, setSelected] = useState("")

  const selectSystem = (sys: string) => {
    setSelected(sys)
    localStorage.setItem("system", sys)

    // small delay for animation feel
    setTimeout(() => router.push("/result"), 600)
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-black via-slate-900 to-black text-white p-10">
      
      <h1 className="text-5xl font-bold text-center mb-12">
        Choose Calculation System
      </h1>

      <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-10">

        {/* Arabic Card */}
        <div
          onClick={() => selectSystem("Arabic")}
          className="cursor-pointer bg-slate-800 p-10 rounded-3xl shadow-2xl hover:scale-105 transition"
        >
          <h2 className="text-3xl font-bold">Arabic System</h2>
          <p className="mt-4 text-slate-300">
            Standard modern mathematics used worldwide.
          </p>
          <ul className="mt-6 text-slate-400 space-y-2">
            <li>• Step-by-step calculation</li>
            <li>• Widely taught in schools</li>
            <li>• Reliable and universal</li>
          </ul>
        </div>

        {/* Vedic Card */}
        <div
          onClick={() => selectSystem("Vedic")}
          className="cursor-pointer bg-green-900 border-2 border-green-400 p-10 rounded-3xl shadow-2xl hover:scale-105 transition"
        >
          <h2 className="text-3xl font-bold">Vedic System 🚀</h2>
          <p className="mt-4 text-green-200">
            Ancient Indian fast mental math techniques.
          </p>
          <ul className="mt-6 text-green-300 space-y-2">
            <li>• Ultra fast calculations</li>
            <li>• Pattern-based shortcuts</li>
            <li>• Optimized for speed</li>
          </ul>
        </div>

      </div>

      {selected && (
        <p className="text-center mt-12 text-green-400 text-xl">
          {selected} system selected…
        </p>
      )}

    </main>
  )
}
