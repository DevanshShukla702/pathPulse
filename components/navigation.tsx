"use client"
import Link from "next/link"

export default function Navigation() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    element?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <nav className="fixed top-0 w-full bg-card border-b border-border z-50">
      <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
        <Link
          href="/"
          className="text-2xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent"
        >
          TrafficAI
        </Link>
        <div className="flex gap-4">
          <Link href="/" className="px-4 py-2 text-foreground hover:text-primary transition-colors">
            Home
          </Link>
          <Link href="/dashboard" className="px-4 py-2 text-foreground hover:text-primary transition-colors">
            Dashboard
          </Link>
          <Link href="/routes" className="px-4 py-2 text-foreground hover:text-primary transition-colors">
            Routes
          </Link>
        </div>
      </div>
    </nav>
  )
}
