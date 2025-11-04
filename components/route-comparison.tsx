"use client"

import { CheckCircle, Clock, Fuel, TrendingDown, AlertCircle } from "lucide-react"

interface RouteComparisonProps {
  selectedRoute: string
  onSelectRoute: (route: string) => void
}

export default function RouteComparison({ selectedRoute, onSelectRoute }: RouteComparisonProps) {
  const routes = [
    {
      id: "route-1",
      name: "Fastest Route",
      distance: "12.5 km",
      time: "18 mins",
      cost: "$2.50",
      emissions: "2.1 kg CO2",
      incidents: 1,
      congestion: "Low",
      score: 95,
      recommended: true,
    },
    {
      id: "route-2",
      name: "Scenic Route",
      distance: "15.2 km",
      time: "22 mins",
      cost: "$3.05",
      emissions: "2.5 kg CO2",
      incidents: 0,
      congestion: "Very Low",
      score: 88,
      recommended: false,
    },
    {
      id: "route-3",
      name: "Eco-Friendly Route",
      distance: "13.8 km",
      time: "20 mins",
      cost: "$2.76",
      emissions: "1.8 kg CO2",
      incidents: 2,
      congestion: "Moderate",
      score: 82,
      recommended: false,
    },
  ]

  return (
    <div className="space-y-4">
      {routes.map((route) => (
        <button
          key={route.id}
          onClick={() => onSelectRoute(route.id)}
          className={`w-full p-6 rounded-xl border-2 transition-all text-left ${
            selectedRoute === route.id ? "border-primary bg-primary/5" : "border-border bg-card hover:border-primary/50"
          }`}
        >
          <div className="flex items-start justify-between mb-4">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <h3 className="text-lg font-bold text-foreground">{route.name}</h3>
                {route.recommended && (
                  <span className="text-xs font-semibold bg-green-500/20 text-green-500 px-2 py-1 rounded">
                    Recommended
                  </span>
                )}
              </div>
              <p className="text-sm text-muted">{route.distance}</p>
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold text-primary">{route.score}</div>
              <p className="text-xs text-muted">Score</p>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-accent" />
              <div>
                <p className="text-xs text-muted">Time</p>
                <p className="font-semibold text-foreground">{route.time}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Fuel className="w-4 h-4 text-yellow-500" />
              <div>
                <p className="text-xs text-muted">Cost</p>
                <p className="font-semibold text-foreground">{route.cost}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <TrendingDown className="w-4 h-4 text-green-500" />
              <div>
                <p className="text-xs text-muted">Emissions</p>
                <p className="font-semibold text-foreground">{route.emissions}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-red-500" />
              <div>
                <p className="text-xs text-muted">Incidents</p>
                <p className="font-semibold text-foreground">{route.incidents}</p>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between pt-4 border-t border-border">
            <span
              className={`text-sm font-semibold ${route.congestion === "Very Low" ? "text-green-500" : route.congestion === "Low" ? "text-yellow-500" : "text-red-500"}`}
            >
              {route.congestion} Traffic
            </span>
            {selectedRoute === route.id && <CheckCircle className="w-5 h-5 text-primary" />}
          </div>
        </button>
      ))}
    </div>
  )
}
