"use client"

import { useEffect, useState } from "react"

interface RealTimeStatsProps {
  events: any[]
}

export default function RealTimeStats({ events }: RealTimeStatsProps) {
  const [stats, setStats] = useState({
    highSeverity: 0,
    mediumSeverity: 0,
    lowSeverity: 0,
    avgCongestion: 0,
  })

  useEffect(() => {
    const high = events.filter((e) => e.severity === "high").length
    const medium = events.filter((e) => e.severity === "medium").length
    const low = events.filter((e) => e.severity === "low").length

    setStats({
      highSeverity: high,
      mediumSeverity: medium,
      lowSeverity: low,
      avgCongestion: Math.round(((high * 3 + medium * 2 + low) / (events.length * 3)) * 100),
    })
  }, [events])

  return (
    <div className="grid grid-cols-2 gap-2">
      <div className="bg-red-500/10 rounded-lg p-3 border border-red-500/20">
        <p className="text-xs text-muted mb-1">High Severity</p>
        <p className="text-2xl font-bold text-red-500">{stats.highSeverity}</p>
      </div>
      <div className="bg-yellow-500/10 rounded-lg p-3 border border-yellow-500/20">
        <p className="text-xs text-muted mb-1">Medium Severity</p>
        <p className="text-2xl font-bold text-yellow-500">{stats.mediumSeverity}</p>
      </div>
      <div className="bg-green-500/10 rounded-lg p-3 border border-green-500/20">
        <p className="text-xs text-muted mb-1">Low Severity</p>
        <p className="text-2xl font-bold text-green-500">{stats.lowSeverity}</p>
      </div>
      <div className="bg-primary/10 rounded-lg p-3 border border-primary/20">
        <p className="text-xs text-muted mb-1">Avg Congestion</p>
        <p className="text-2xl font-bold text-primary">{stats.avgCongestion}%</p>
      </div>
    </div>
  )
}
