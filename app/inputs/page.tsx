"use client"
import { useSearchParams, useRouter } from "next/navigation"
import { useState } from "react"

export default function InputsPage() {
  const router = useRouter()
  const params = useSearchParams()

  const sys1 = params.get("sys1")
  const sys2 = params.get("sys2")   // ✅ FIXED
  const op = params.get("op")

  const [a, setA] = useState("")
  const [b, setB] = useState("")

  // Decide input type based on operation
  function getInputType() {
    switch (op) {
      case "Addition":
      case "Subtraction":
      case "Multiplication":
      case "Division":
      case "Power":
        return "two"

      case "Square":
      case "Square Root":
      case "Factorial":
      case "Prime Check":
        return "one"

      default:
        return "two"
    }
  }

  const inputType = getInputType()

  function goNext() {
    if (!a) return alert("Enter required value")

    if (inputType === "two" && !b) {
      return alert("Enter second value")
    }

    router.push(
      `/processing?sys1=${sys1}&sys2=${sys2}&op=${op}&a=${a}&b=${b}`
    )
  }

  function getPlaceholder1() {
    if (op === "Power") return "Base"
    return "Enter number"
  }

  function getPlaceholder2() {
    if (op === "Power") return "Exponent"
    return "Second number"
  }

  return (
    <main className="min-h-screen flex flex-col items-center justify-center gap-10">
      <h1 className="text-4xl font-bold">{op} Inputs</h1>

      <div className="flex flex-col gap-4 w-72">
        <input
          type="number"
          placeholder={getPlaceholder1()}
          value={a}
          onChange={(e) => setA(e.target.value)}
          className="p-4 border rounded-xl text-lg"
        />

        {inputType === "two" && (
          <input
            type="number"
            placeholder={getPlaceholder2()}
            value={b}
            onChange={(e) => setB(e.target.value)}
            className="p-4 border rounded-xl text-lg"
          />
        )}

        <button
          onClick={goNext}
          className="mt-6 bg-black text-white py-4 rounded-xl text-xl hover:scale-105 transition"
        >
          Start Comparison ⚡
        </button>
      </div>
    </main>
  )
}
