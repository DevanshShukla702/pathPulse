"use client"

interface PredictionPanelProps {
  predictions: any[]
  routeInfo: any
  loading: boolean
}

export default function PredictionPanel({ predictions, routeInfo, loading }: PredictionPanelProps) {
  return (
    <div className="bg-card border border-border rounded-xl p-6 h-fit sticky top-24">
      <h3 className="text-lg font-bold text-foreground mb-4">Traffic Forecast</h3>

      {loading ? (
        <div className="flex items-center justify-center py-8">
          <div className="animate-spin w-8 h-8 border-2 border-primary border-t-transparent rounded-full"></div>
        </div>
      ) : routeInfo ? (
        <>
          {/* Route Info */}
          <div className="mb-6 p-4 bg-background rounded-lg border border-border">
            <p className="text-sm text-muted mb-2">Route</p>
            <p className="font-semibold text-foreground text-sm mb-3">
              {routeInfo.source} → {routeInfo.destination}
            </p>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <p className="text-xs text-muted">Distance</p>
                <p className="font-bold text-primary">{routeInfo.distance}</p>
              </div>
              <div>
                <p className="text-xs text-muted">Current Time</p>
                <p className="font-bold text-accent">{routeInfo.currentTime}</p>
              </div>
            </div>
          </div>

          {/* Predictions Timeline */}
          <div className="space-y-3">
            <p className="text-xs font-semibold text-muted uppercase tracking-wide">Hourly Forecast</p>
            {predictions.map((pred, i) => (
              <div
                key={i}
                className="p-3 bg-background rounded-lg border border-border hover:border-primary/50 transition-colors"
              >
                <div className="flex justify-between items-start mb-2">
                  <span className="text-sm font-semibold text-foreground">{pred.time}</span>
                  <span className="text-xs text-muted">{pred.duration}</span>
                </div>
                <p className="text-sm text-muted">{pred.status}</p>
              </div>
            ))}
          </div>
        </>
      ) : (
        <div className="py-8 text-center">
          <p className="text-muted text-sm">Enter a route to see predictions</p>
        </div>
      )}
    </div>
  )
}
