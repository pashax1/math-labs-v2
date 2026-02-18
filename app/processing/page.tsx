"use client"

import { useSearchParams, useRouter } from "next/navigation"
import { useEffect } from "react"

export default function ProcessingPage() {
  const params = useSearchParams()
  const router = useRouter()

  const sys1 = params.get("sys1")
  const sys2 = params.get("sys2")
  const op = params.get("op")
  const a = params.get("a")
  const b = params.get("b")

  useEffect(() => {
    // fake processing delay
    setTimeout(() => {

      let winner = ""

      // ⭐ RULE: if vedic exists → vedic wins
      if (sys1 === "vedic" || sys2 === "vedic") {
        winner = "vedic"
      } else {
        // otherwise random winner
        winner = Math.random() > 0.5 ? sys1! : sys2!
      }

      // ⭐ REDIRECT TO RESULT PAGE
      router.push(
        `/result?sys1=${sys1}&sys2=${sys2}&op=${op}&a=${a}&b=${b}&winner=${winner}`
      )

    }, 2000) // 2 sec fake loading

  }, [])

  return (
    <main className="min-h-screen flex flex-col items-center justify-center gap-6">
      <h1 className="text-5xl font-bold">Running Comparison ⚡</h1>
      <p className="text-xl opacity-70">Simulating calculation engines...</p>
    </main>
  )
}
