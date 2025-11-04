"use client"

import { useState } from "react"
import Navigation from "@/components/navigation"
import Hero from "@/components/hero"
import MapSection from "@/components/map-section"
import About from "@/components/about"

export default function Home() {
  const [showApp, setShowApp] = useState(false)

  return (
    <main className="min-h-screen bg-background">
      <Navigation />
      {!showApp ? (
        <Hero onStart={() => setShowApp(true)} />
      ) : (
        <>
          <MapSection />
          <About />
        </>
      )}
    </main>
  )
}
