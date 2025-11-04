"use client"

import type React from "react"
import { useState } from "react"
import { ChevronDown, MapPin, Navigation2 } from "lucide-react"

interface MapControlsProps {
  onPlanTrip: (source: string, destination: string) => void
  loading: boolean
  onLayerChange?: (layer: string) => void
  onTrafficToggle?: (enabled: boolean) => void
}

export default function MapControls({ onPlanTrip, loading, onLayerChange, onTrafficToggle }: MapControlsProps) {
  const [source, setSource] = useState("")
  const [destination, setDestination] = useState("")
  const [showLayerMenu, setShowLayerMenu] = useState(false)
  const [selectedLayer, setSelectedLayer] = useState("street")
  const [trafficEnabled, setTrafficEnabled] = useState(true)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (source && destination) {
      onPlanTrip(source, destination)
    }
  }

  const handleLayerChange = (layer: string) => {
    setSelectedLayer(layer)
    setShowLayerMenu(false)
    onLayerChange?.(layer)
  }

  const handleTrafficToggle = () => {
    const newState = !trafficEnabled
    setTrafficEnabled(newState)
    onTrafficToggle?.(newState)
  }

  const layerOptions = [
    { id: "street", label: "Street Map" },
    { id: "satellite", label: "Satellite" },
    { id: "terrain", label: "Terrain" },
  ]

  return (
    <div className="p-4 bg-card border-b border-border space-y-4">
      <form onSubmit={handleSubmit} className="space-y-3">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="flex-1 relative">
            <MapPin className="absolute left-3 top-3 w-4 h-4 text-muted pointer-events-none" />
            <input
              type="text"
              placeholder="Enter source location..."
              value={source}
              onChange={(e) => setSource(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-background border border-border rounded-lg text-foreground placeholder-muted focus:outline-none focus:border-primary transition-colors"
            />
          </div>
          <div className="flex-1 relative">
            <Navigation2 className="absolute left-3 top-3 w-4 h-4 text-muted pointer-events-none" />
            <input
              type="text"
              placeholder="Enter destination..."
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-background border border-border rounded-lg text-foreground placeholder-muted focus:outline-none focus:border-primary transition-colors"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="px-6 py-2 bg-gradient-to-r from-primary to-accent text-white rounded-lg font-semibold hover:shadow-lg hover:shadow-primary/50 transition-all disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap"
          >
            {loading ? "Planning..." : "Plan Trip"}
          </button>
        </div>
      </form>

      <div className="flex flex-wrap gap-2 items-center">
        {/* Layer Selector */}
        <div className="relative">
          <button
            onClick={() => setShowLayerMenu(!showLayerMenu)}
            className="px-4 py-2 bg-background border border-border rounded-lg text-foreground text-sm font-medium hover:border-primary transition-colors flex items-center gap-2"
          >
            {layerOptions.find((l) => l.id === selectedLayer)?.label}
            <ChevronDown className="w-4 h-4" />
          </button>
          {showLayerMenu && (
            <div className="absolute top-full left-0 mt-2 bg-card border border-border rounded-lg shadow-lg z-10 min-w-40">
              {layerOptions.map((layer) => (
                <button
                  key={layer.id}
                  onClick={() => handleLayerChange(layer.id)}
                  className={`w-full text-left px-4 py-2 text-sm transition-colors ${
                    selectedLayer === layer.id
                      ? "bg-primary/20 text-primary font-semibold"
                      : "text-foreground hover:bg-background"
                  }`}
                >
                  {layer.label}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Traffic Toggle */}
        <button
          onClick={handleTrafficToggle}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
            trafficEnabled
              ? "bg-primary/20 text-primary border border-primary/50"
              : "bg-background border border-border text-foreground hover:border-primary"
          }`}
        >
          {trafficEnabled ? "🚗 Traffic On" : "🚗 Traffic Off"}
        </button>
      </div>
    </div>
  )
}
