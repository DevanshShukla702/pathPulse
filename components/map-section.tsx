"use client"

import { useEffect, useRef, useState } from "react"
import MapControls from "./map-controls"
import PredictionPanel from "./prediction-panel"
import MapToolbar from "./map-toolbar"
import LiveTrafficFeed from "./live-traffic-feed"

declare global {
  interface Window {
    L: any
  }
}

interface TrafficEvent {
  id: string
  lat: number
  lng: number
  type: string
  severity: "high" | "medium" | "low"
  timestamp: number
  description: string
}

export default function MapSection() {
  const mapContainer = useRef<HTMLDivElement>(null)
  const mapRef = useRef<any>(null)
  const markersRef = useRef<any[]>([])
  const [predictions, setPredictions] = useState<any[]>([])
  const [loading, setLoading] = useState(false)
  const [routeInfo, setRouteInfo] = useState<any>(null)
  const [currentZoom, setCurrentZoom] = useState(12)
  const [trafficVisible, setTrafficVisible] = useState(true)
  const [selectedLayer, setSelectedLayer] = useState("street")
  const [liveEvents, setLiveEvents] = useState<TrafficEvent[]>([])

  // Simulate real-time traffic updates
  useEffect(() => {
    const interval = setInterval(() => {
      setLiveEvents((prev) => {
        const events: TrafficEvent[] = [
          {
            id: "evt-1",
            lat: 28.6139,
            lng: 77.209,
            type: "construction",
            severity: "high",
            timestamp: Date.now(),
            description: "Road construction on Main Street",
          },
          {
            id: "evt-2",
            lat: 28.7041,
            lng: 77.1025,
            type: "accident",
            severity: "medium",
            timestamp: Date.now(),
            description: "Minor accident on Highway 101",
          },
          {
            id: "evt-3",
            lat: 28.5355,
            lng: 77.391,
            type: "congestion",
            severity: "low",
            timestamp: Date.now(),
            description: "Heavy traffic near downtown",
          },
          {
            id: "evt-4",
            lat: 28.65,
            lng: 77.23,
            type: "roadwork",
            severity: "medium",
            timestamp: Date.now(),
            description: "Lane closure for maintenance",
          },
          {
            id: "evt-5",
            lat: 28.59,
            lng: 77.18,
            type: "congestion",
            severity: "high",
            timestamp: Date.now(),
            description: "Peak hour congestion",
          },
        ]
        return events
      })
    }, 5000)

    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    // Load Leaflet dynamically
    const loadLeaflet = async () => {
      if (!window.L) {
        const link = document.createElement("link")
        link.rel = "stylesheet"
        link.href = "https://unpkg.com/leaflet/dist/leaflet.css"
        document.head.appendChild(link)

        const script = document.createElement("script")
        script.src = "https://unpkg.com/leaflet/dist/leaflet.js"
        script.onload = initMap
        document.body.appendChild(script)
      } else {
        initMap()
      }
    }

    const initMap = () => {
      if (mapContainer.current && !mapRef.current) {
        mapRef.current = window.L.map(mapContainer.current).setView([28.6139, 77.209], 12)

        const streetLayer = window.L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
          attribution: "© OpenStreetMap contributors",
          maxZoom: 19,
        })

        const satelliteLayer = window.L.tileLayer(
          "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
          {
            attribution: "© Esri",
            maxZoom: 18,
          },
        )

        const terrainLayer = window.L.tileLayer("https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png", {
          attribution: "© OpenTopoMap",
          maxZoom: 17,
        })

        streetLayer.addTo(mapRef.current)

        // Store layers for switching
        mapRef.current.layers = {
          street: streetLayer,
          satellite: satelliteLayer,
          terrain: terrainLayer,
        }

        mapRef.current.on("zoomend", () => {
          setCurrentZoom(mapRef.current.getZoom())
        })
      }
    }

    loadLeaflet()
  }, [])

  // Update markers when live events change
  useEffect(() => {
    if (!mapRef.current || !trafficVisible) return

    // Clear existing markers
    markersRef.current.forEach((marker) => {
      mapRef.current.removeLayer(marker)
    })
    markersRef.current = []

    // Add new markers
    liveEvents.forEach((event) => {
      const color = event.severity === "high" ? "#ff6b35" : event.severity === "medium" ? "#f59e0b" : "#10b981"
      const icon = window.L.divIcon({
        className: "custom-marker",
        html: `<div style="background:${color}; width:16px; height:16px; border-radius:50%; border:3px solid white; box-shadow: 0 0 12px ${color}99; animation: pulse 2s infinite;"></div>`,
      })
      const marker = window.L.marker([event.lat, event.lng], { icon }).addTo(mapRef.current)
      marker.bindPopup(
        `<div style="font-size: 12px;"><strong>${event.type}</strong><br>${event.description}<br><span style="color: ${color}; font-weight: bold;">Severity: ${event.severity}</span></div>`,
      )
      markersRef.current.push(marker)
    })
  }, [liveEvents, trafficVisible])

  const handlePlanTrip = async (source: string, destination: string) => {
    setLoading(true)
    // Simulate API call
    setTimeout(() => {
      setPredictions([
        { time: "Now", status: "🟢 Light traffic", duration: "15 mins" },
        { time: "2 PM", status: "🟡 Moderate traffic", duration: "22 mins" },
        { time: "5 PM", status: "🔴 Heavy congestion", duration: "45 mins" },
        { time: "8 PM", status: "🟢 Light traffic", duration: "18 mins" },
      ])
      setRouteInfo({
        source,
        destination,
        distance: "12.5 km",
        currentTime: "15 mins",
      })
      setLoading(false)
    }, 800)
  }

  const handleLayerChange = (layer: string) => {
    if (mapRef.current && mapRef.current.layers) {
      // Remove all layers
      Object.values(mapRef.current.layers).forEach((l: any) => {
        mapRef.current.removeLayer(l)
      })
      // Add selected layer
      mapRef.current.layers[layer].addTo(mapRef.current)
      setSelectedLayer(layer)
    }
  }

  const handleTrafficToggle = (enabled: boolean) => {
    setTrafficVisible(enabled)
    if (!enabled) {
      markersRef.current.forEach((marker) => {
        mapRef.current.removeLayer(marker)
      })
    }
  }

  const handleZoom = (direction: "in" | "out") => {
    if (mapRef.current) {
      const newZoom = direction === "in" ? currentZoom + 1 : currentZoom - 1
      mapRef.current.setZoom(newZoom)
    }
  }

  return (
    <section id="app" className="min-h-screen bg-background pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-foreground mb-2">Traffic Prediction Map</h2>
          <p className="text-muted">Enter your route to see real-time traffic and AI predictions</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Map */}
          <div className="lg:col-span-2">
            <div className="bg-card border border-border rounded-xl overflow-hidden shadow-xl">
              <MapControls
                onPlanTrip={handlePlanTrip}
                loading={loading}
                onLayerChange={handleLayerChange}
                onTrafficToggle={handleTrafficToggle}
              />
              <div className="relative">
                <div ref={mapContainer} className="w-full h-96 md:h-[500px] bg-card"></div>
                <MapToolbar currentZoom={currentZoom} onZoom={handleZoom} />
              </div>
            </div>
          </div>

          {/* Right Sidebar */}
          <div className="space-y-6">
            {/* Prediction Panel */}
            <div>
              <PredictionPanel predictions={predictions} routeInfo={routeInfo} loading={loading} />
            </div>

            {/* Live Traffic Feed */}
            <LiveTrafficFeed events={liveEvents} />
          </div>
        </div>
      </div>

      <style>{`
        @keyframes pulse {
          0%, 100% {
            opacity: 1;
          }
          50% {
            opacity: 0.7;
          }
        }
      `}</style>
    </section>
  )
}
