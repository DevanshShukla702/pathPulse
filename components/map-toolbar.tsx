"use client"

import { Plus, Minus } from "lucide-react"

interface MapToolbarProps {
  currentZoom: number
  onZoom: (direction: "in" | "out") => void
}

export default function MapToolbar({ currentZoom, onZoom }: MapToolbarProps) {
  return (
    <div className="absolute bottom-6 right-6 flex flex-col gap-2 z-10">
      <button
        onClick={() => onZoom("in")}
        disabled={currentZoom >= 19}
        className="w-10 h-10 bg-white dark:bg-card border border-border rounded-lg flex items-center justify-center hover:bg-primary/10 transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-lg"
        title="Zoom in"
      >
        <Plus className="w-5 h-5 text-foreground" />
      </button>

      <button
        onClick={() => onZoom("out")}
        disabled={currentZoom <= 2}
        className="w-10 h-10 bg-white dark:bg-card border border-border rounded-lg flex items-center justify-center hover:bg-primary/10 transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-lg"
        title="Zoom out"
      >
        <Minus className="w-5 h-5 text-foreground" />
      </button>

      <div className="w-10 h-10 bg-white dark:bg-card border border-border rounded-lg flex items-center justify-center text-xs font-semibold text-foreground shadow-lg">
        {currentZoom}
      </div>
    </div>
  )
}
