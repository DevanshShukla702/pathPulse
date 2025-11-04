"use client"
import { MapPin, Clock, Zap, TrendingDown } from "lucide-react"

interface RouteAnalyticsProps {
  selectedRoute: string
  onRouteChange: (route: string) => void
}

export default function RouteAnalytics({ selectedRoute, onRouteChange }: RouteAnalyticsProps) {
  const routes = [
    {
      id: "route-1",
      name: "Route A - Downtown Express",
      distance: "12.5 km",
      avgTime: "18 mins",
      peakTime: "5-7 PM",
      efficiency: "94%",
      incidents: 2,
    },
    {
      id: "route-2",
      name: "Route B - Highway 101",
      distance: "15.2 km",
      avgTime: "22 mins",
      peakTime: "6-8 PM",
      efficiency: "87%",
      incidents: 4,
    },
    {
      id: "route-3",
      name: "Route C - Scenic Bypass",
      distance: "18.8 km",
      avgTime: "25 mins",
      peakTime: "7-9 PM",
      efficiency: "91%",
      incidents: 1,
    },
  ]

  const currentRoute = routes.find((r) => r.id === selectedRoute) || routes[0]

  return (
    <div className="bg-card border border-border rounded-xl p-6">
      <h3 className="text-lg font-bold text-foreground mb-6">Route Analytics</h3>

      {/* Route Selector */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        {routes.map((route) => (
          <button
            key={route.id}
            onClick={() => onRouteChange(route.id)}
            className={`p-4 rounded-lg border-2 transition-all text-left ${
              selectedRoute === route.id
                ? "border-primary bg-primary/10"
                : "border-border bg-background hover:border-primary/50"
            }`}
          >
            <p className="font-semibold text-foreground text-sm mb-1">{route.name}</p>
            <p className="text-xs text-muted">{route.distance}</p>
          </button>
        ))}
      </div>

      {/* Selected Route Details */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-background rounded-lg p-4 border border-border">
          <div className="flex items-center gap-2 mb-2">
            <MapPin className="w-4 h-4 text-primary" />
            <p className="text-xs text-muted">Distance</p>
          </div>
          <p className="text-xl font-bold text-foreground">{currentRoute.distance}</p>
        </div>

        <div className="bg-background rounded-lg p-4 border border-border">
          <div className="flex items-center gap-2 mb-2">
            <Clock className="w-4 h-4 text-accent" />
            <p className="text-xs text-muted">Avg Time</p>
          </div>
          <p className="text-xl font-bold text-foreground">{currentRoute.avgTime}</p>
        </div>

        <div className="bg-background rounded-lg p-4 border border-border">
          <div className="flex items-center gap-2 mb-2">
            <Zap className="w-4 h-4 text-yellow-500" />
            <p className="text-xs text-muted">Efficiency</p>
          </div>
          <p className="text-xl font-bold text-foreground">{currentRoute.efficiency}</p>
        </div>

        <div className="bg-background rounded-lg p-4 border border-border">
          <div className="flex items-center gap-2 mb-2">
            <TrendingDown className="w-4 h-4 text-red-500" />
            <p className="text-xs text-muted">Incidents</p>
          </div>
          <p className="text-xl font-bold text-foreground">{currentRoute.incidents}</p>
        </div>
      </div>

      {/* Additional Info */}
      <div className="mt-6 p-4 bg-background rounded-lg border border-border">
        <p className="text-sm text-muted mb-2">Peak Traffic Time</p>
        <p className="text-lg font-semibold text-foreground">{currentRoute.peakTime}</p>
      </div>
    </div>
  )
}
