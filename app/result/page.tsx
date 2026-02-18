"use client"
import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"

export default function ResultPage() {
  const router = useRouter()

  const [data, setData] = useState<any>(null)

  useEffect(() => {
    const operation = localStorage.getItem("operation")
    const inputs = JSON.parse(localStorage.getItem("inputs") || "{}")
    const system = localStorage.getItem("system")

    if (!operation || !inputs || !system) {
      router.push("/")
      return
    }

    // 🔥 FAKE CALCULATION ENGINE (temporary)
    const a = Number(inputs.a)
    const b = Number(inputs.b)

    let result = 0

    if (operation === "add") result = a + b
    if (operation === "subtract") result = a - b
    if (operation === "multiply") result = a * b
    if (operation === "divide") result = (a / b).toFixed(2)

    // Fake benchmark result
    const fakeData = {
      result,
      system,
      timeArabic: (Math.random() * 0.003 + 0.002).toFixed(5),
      timeVedic: (Math.random() * 0.001 + 0.0005).toFixed(5),
      winner: "Vedic"
    }

    setTimeout(() => setData(fakeData), 1200) // loading animation feel
  }, [])

  if (!data)
    return (
      <main className="min-h-screen bg-black flex items-center justify-center text-white text-2xl">
        Calculating Magic ✨...
      </main>
    )

  return (
    <main className="min-h-screen bg-gradient-to-br from-black via-slate-900 to-black text-white p-10">
      
      <h1 className="text-5xl font-bold text-center mb-12">
        Calculation Result
      </h1>

      <div className="max-w-4xl mx-auto grid gap-8">

        {/* Result Card */}
        <div className="bg-slate-800 p-10 rounded-3xl text-center shadow-2xl">
          <p className="text-slate-400 text-lg">Final Answer</p>
          <h2 className="text-6xl font-bold mt-4">{data.result}</h2>
          <p className="mt-3 text-green-400">{data.system} System</p>
        </div>

        {/* Benchmark Card */}
        <div className="bg-slate-800 p-10 rounded-3xl shadow-2xl">
          <h3 className="text-3xl mb-6 text-center">Performance Comparison</h3>

          <div className="grid md:grid-cols-2 gap-6 text-center">

            <div className="bg-slate-900 p-6 rounded-xl">
              <p className="text-xl">Arabic System</p>
              <p className="text-3xl mt-2">{data.timeArabic}s</p>
            </div>

            <div className="bg-green-900 p-6 rounded-xl border-2 border-green-400">
              <p className="text-xl">Vedic System 🚀</p>
              <p className="text-3xl mt-2">{data.timeVedic}s</p>
              <p className="mt-2 text-green-300 font-semibold">Winner</p>
            </div>

          </div>
        </div>

        <button
          onClick={() => router.push("/")}
          className="mt-6 bg-white text-black px-8 py-4 rounded-xl text-xl font-semibold hover:scale-105 transition"
        >
          Start New Test
        </button>

      </div>
    </main>
  )
}
