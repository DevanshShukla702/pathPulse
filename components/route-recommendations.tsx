"use client"

import { Lightbulb, Clock, Leaf, DollarSign } from "lucide-react"

interface RouteRecommendationsProps {
  source: string
  destination: string
}

export default function RouteRecommendations({ source, destination }: RouteRecommendationsProps) {
  const recommendations = [
    {
      id: 1,
      title: "Avoid Peak Hours",
      description: "Travel between 10 AM - 3 PM to save 8-12 minutes on your journey",
      icon: Clock,
      color: "from-blue-500 to-cyan-500",
    },
    {
      id: 2,
      title: "Go Green",
      description: "The eco-friendly route reduces emissions by 14% with minimal time increase",
      icon: Leaf,
      color: "from-green-500 to-emerald-500",
    },
    {
      id: 3,
      title: "Save Money",
      description: "Skip tolls on the scenic route and save $0.50 per trip",
      icon: DollarSign,
      color: "from-yellow-500 to-orange-500",
    },
    {
      id: 4,
      title: "Smart Timing",
      description: "Leave 5 minutes earlier to avoid the 5 PM traffic surge",
      icon: Lightbulb,
      color: "from-purple-500 to-pink-500",
    },
  ]

  return (
    <div className="bg-card border border-border rounded-xl p-6">
      <h3 className="text-lg font-bold text-foreground mb-6">AI-Powered Recommendations</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {recommendations.map((rec) => {
          const Icon = rec.icon
          return (
            <div
              key={rec.id}
              className="bg-background rounded-lg p-4 border border-border hover:border-primary/50 transition-colors"
            >
              <div
                className={`w-10 h-10 rounded-lg bg-gradient-to-br ${rec.color} flex items-center justify-center mb-3`}
              >
                <Icon className="w-5 h-5 text-white" />
              </div>
              <h4 className="font-semibold text-foreground text-sm mb-2">{rec.title}</h4>
              <p className="text-xs text-muted">{rec.description}</p>
            </div>
          )
        })}
      </div>
    </div>
  )
}
