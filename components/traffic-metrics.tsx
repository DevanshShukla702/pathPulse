"use client"

import { TrendingUp, AlertCircle, Clock, Route } from "lucide-react"

export default function TrafficMetrics() {
  const metrics = [
    {
      label: "Average Delay",
      value: "12.5 min",
      change: "+2.3%",
      icon: Clock,
      color: "from-orange-500 to-red-500",
    },
    {
      label: "Congestion Level",
      value: "42%",
      change: "-5.1%",
      icon: TrendingUp,
      color: "from-yellow-500 to-orange-500",
    },
    {
      label: "Active Incidents",
      value: "8",
      change: "+1",
      icon: AlertCircle,
      color: "from-red-500 to-pink-500",
    },
    {
      label: "Optimal Routes",
      value: "156",
      change: "+12",
      icon: Route,
      color: "from-green-500 to-emerald-500",
    },
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
      {metrics.map((metric, index) => {
        const Icon = metric.icon
        return (
          <div
            key={index}
            className="bg-card border border-border rounded-xl p-6 hover:border-primary/50 transition-colors"
          >
            <div className="flex items-start justify-between mb-4">
              <div className={`p-3 rounded-lg bg-gradient-to-br ${metric.color}`}>
                <Icon className="w-6 h-6 text-white" />
              </div>
              <span className="text-xs font-semibold text-green-500 bg-green-500/10 px-2 py-1 rounded">
                {metric.change}
              </span>
            </div>
            <p className="text-muted text-sm mb-1">{metric.label}</p>
            <p className="text-2xl font-bold text-foreground">{metric.value}</p>
          </div>
        )
      })}
    </div>
  )
}
