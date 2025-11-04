"use client"

import { MapPin, Leaf } from "lucide-react"

interface RouteDetailsProps {
  selectedRoute: string
}

export default function RouteDetails({ selectedRoute }: RouteDetailsProps) {
  const routeDetails: Record<string, any> = {
    "route-1": {
      name: "Fastest Route",
      waypoints: ["Downtown", "Main St", "Highway 101", "Airport"],
      speedProfile: [45, 65, 75, 55],
      tollCost: "$0.50",
      parkingCost: "$5.00",
      totalCost: "$8.00",
      fuelConsumption: "1.2 L",
      timeBreakdown: {
        driving: "16 mins",
        waiting: "2 mins",
      },
      safetyRating: 4.8,
      popularity: "Very Popular",
    },
    "route-2": {
      name: "Scenic Route",
      waypoints: ["Downtown", "Park Ave", "Riverside", "Airport"],
      speedProfile: [35, 55, 50, 45],
      tollCost: "$0.00",
      parkingCost: "$5.00",
      totalCost: "$5.00",
      fuelConsumption: "1.4 L",
      timeBreakdown: {
        driving: "20 mins",
        waiting: "2 mins",
      },
      safetyRating: 4.9,
      popularity: "Popular",
    },
    "route-3": {
      name: "Eco-Friendly Route",
      waypoints: ["Downtown", "Green Lane", "Eco Park", "Airport"],
      speedProfile: [40, 60, 55, 50],
      tollCost: "$0.25",
      parkingCost: "$5.00",
      totalCost: "$5.25",
      fuelConsumption: "1.0 L",
      timeBreakdown: {
        driving: "18 mins",
        waiting: "2 mins",
      },
      safetyRating: 4.7,
      popularity: "Moderate",
    },
  }

  const details = routeDetails[selectedRoute]

  return (
    <div className="bg-card border border-border rounded-xl p-6 h-fit sticky top-24 space-y-6">
      <div>
        <h3 className="text-lg font-bold text-foreground mb-4">{details.name}</h3>

        {/* Waypoints */}
        <div className="space-y-2 mb-6">
          <p className="text-xs font-semibold text-muted uppercase">Route Waypoints</p>
          {details.waypoints.map((waypoint: string, i: number) => (
            <div key={i} className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-primary" />
              <span className="text-sm text-foreground">{waypoint}</span>
            </div>
          ))}
        </div>

        {/* Cost Breakdown */}
        <div className="bg-background rounded-lg p-4 mb-6 border border-border">
          <p className="text-xs font-semibold text-muted uppercase mb-3">Cost Breakdown</p>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-muted">Toll</span>
              <span className="font-semibold text-foreground">{details.tollCost}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted">Parking</span>
              <span className="font-semibold text-foreground">{details.parkingCost}</span>
            </div>
            <div className="border-t border-border pt-2 flex justify-between">
              <span className="font-semibold text-foreground">Total</span>
              <span className="font-bold text-primary">{details.totalCost}</span>
            </div>
          </div>
        </div>

        {/* Environmental Impact */}
        <div className="bg-background rounded-lg p-4 border border-border">
          <div className="flex items-center gap-2 mb-3">
            <Leaf className="w-4 h-4 text-green-500" />
            <p className="text-xs font-semibold text-muted uppercase">Environmental</p>
          </div>
          <p className="text-sm text-foreground mb-2">Fuel: {details.fuelConsumption}</p>
          <div className="w-full bg-background rounded-full h-2 border border-border">
            <div
              className="bg-gradient-to-r from-green-500 to-yellow-500 h-2 rounded-full"
              style={{ width: "65%" }}
            ></div>
          </div>
        </div>
      </div>

      {/* Safety Rating */}
      <div className="bg-background rounded-lg p-4 border border-border">
        <div className="flex items-center justify-between mb-2">
          <p className="text-xs font-semibold text-muted uppercase">Safety Rating</p>
          <span className="text-lg font-bold text-yellow-500">{details.safetyRating}</span>
        </div>
        <div className="flex gap-1">
          {[...Array(5)].map((_, i) => (
            <div
              key={i}
              className={`h-2 flex-1 rounded-full ${i < Math.floor(details.safetyRating) ? "bg-yellow-500" : "bg-border"}`}
            ></div>
          ))}
        </div>
      </div>
    </div>
  )
}
