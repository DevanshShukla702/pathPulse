"use client"

import { useState } from "react"
import Navigation from "@/components/navigation"
import TrafficMetrics from "@/components/traffic-metrics"
import PredictionChart from "@/components/prediction-chart"
import RouteAnalytics from "@/components/route-analytics"
import TrafficTrends from "@/components/traffic-trends"

export default function DashboardPage() {
  const [selectedRoute, setSelectedRoute] = useState("route-1")

  return (
    <main className="min-h-screen bg-background">
      <Navigation />
      <div className="pt-20 pb-10">
        <div className="max-w-7xl mx-auto px-4">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-foreground mb-2">Traffic Analytics Dashboard</h1>
            <p className="text-muted">Real-time traffic predictions and route analytics</p>
          </div>

          {/* Key Metrics */}
          <TrafficMetrics />

          {/* Charts Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
            <PredictionChart />
            <TrafficTrends />
          </div>

          {/* Route Analytics */}
          <RouteAnalytics selectedRoute={selectedRoute} onRouteChange={setSelectedRoute} />
        </div>
      </div>
    </main>
  )
}
