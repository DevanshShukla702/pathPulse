"use client"

import { useState } from "react"
import Navigation from "@/components/navigation"
import RouteComparison from "@/components/route-comparison"
import RouteDetails from "@/components/route-details"
import RouteRecommendations from "@/components/route-recommendations"

export default function RoutesPage() {
  const [selectedRoute, setSelectedRoute] = useState("route-1")
  const [source, setSource] = useState("Downtown")
  const [destination, setDestination] = useState("Airport")

  return (
    <main className="min-h-screen bg-background">
      <Navigation />
      <div className="pt-20 pb-10">
        <div className="max-w-7xl mx-auto px-4">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-foreground mb-2">Route Planning & Analytics</h1>
            <p className="text-muted">Compare routes and get AI-powered recommendations</p>
          </div>

          {/* Route Input */}
          <div className="bg-card border border-border rounded-xl p-6 mb-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">From</label>
                <input
                  type="text"
                  value={source}
                  onChange={(e) => setSource(e.target.value)}
                  className="w-full px-4 py-2 bg-background border border-border rounded-lg text-foreground focus:outline-none focus:border-primary transition-colors"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">To</label>
                <input
                  type="text"
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                  className="w-full px-4 py-2 bg-background border border-border rounded-lg text-foreground focus:outline-none focus:border-primary transition-colors"
                />
              </div>
              <div className="flex items-end">
                <button className="w-full px-6 py-2 bg-gradient-to-r from-primary to-accent text-white rounded-lg font-semibold hover:shadow-lg hover:shadow-primary/50 transition-all">
                  Find Routes
                </button>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Route Comparison */}
            <div className="lg:col-span-2">
              <RouteComparison selectedRoute={selectedRoute} onSelectRoute={setSelectedRoute} />
            </div>

            {/* Route Details */}
            <div>
              <RouteDetails selectedRoute={selectedRoute} />
            </div>
          </div>

          {/* Recommendations */}
          <div className="mt-8">
            <RouteRecommendations source={source} destination={destination} />
          </div>
        </div>
      </div>
    </main>
  )
}
