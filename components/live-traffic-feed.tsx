"use client"

import { Clock, TrendingUp } from "lucide-react"

interface TrafficEvent {
  id: string
  lat: number
  lng: number
  type: string
  severity: "high" | "medium" | "low"
  timestamp: number
  description: string
}

interface LiveTrafficFeedProps {
  events: TrafficEvent[]
}

export default function LiveTrafficFeed({ events }: LiveTrafficFeedProps) {
  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "high":
        return "text-red-500 bg-red-500/10"
      case "medium":
        return "text-yellow-500 bg-yellow-500/10"
      case "low":
        return "text-green-500 bg-green-500/10"
      default:
        return "text-muted bg-muted/10"
    }
  }

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "accident":
        return "⚠️"
      case "construction":
        return "🚧"
      case "congestion":
        return "🚗"
      case "roadwork":
        return "🔨"
      default:
        return "📍"
    }
  }

  const formatTime = (timestamp: number) => {
    const now = Date.now()
    const diff = Math.floor((now - timestamp) / 1000)

    if (diff < 60) return "just now"
    if (diff < 3600) return `${Math.floor(diff / 60)}m ago`
    return `${Math.floor(diff / 3600)}h ago`
  }

  return (
    <div className="bg-card border border-border rounded-xl p-6 h-fit sticky top-24">
      <div className="flex items-center gap-2 mb-4">
        <TrendingUp className="w-5 h-5 text-primary" />
        <h3 className="text-lg font-bold text-foreground">Live Traffic Feed</h3>
      </div>

      <div className="space-y-3 max-h-96 overflow-y-auto">
        {events.length === 0 ? (
          <p className="text-muted text-sm text-center py-4">No active incidents</p>
        ) : (
          events.map((event) => (
            <div
              key={event.id}
              className="p-3 bg-background rounded-lg border border-border hover:border-primary/50 transition-colors animate-fade-in"
            >
              <div className="flex items-start gap-3">
                <span className="text-xl">{getTypeIcon(event.type)}</span>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <p className="font-semibold text-foreground text-sm capitalize truncate">{event.type}</p>
                    <span className={`text-xs font-semibold px-2 py-1 rounded ${getSeverityColor(event.severity)}`}>
                      {event.severity}
                    </span>
                  </div>
                  <p className="text-xs text-muted mb-2 line-clamp-2">{event.description}</p>
                  <div className="flex items-center gap-1 text-xs text-muted">
                    <Clock className="w-3 h-3" />
                    {formatTime(event.timestamp)}
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Live Indicator */}
      <div className="mt-4 pt-4 border-t border-border flex items-center gap-2">
        <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
        <p className="text-xs text-muted">Live updates every 5 seconds</p>
      </div>
    </div>
  )
}
