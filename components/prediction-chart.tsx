"use client"

import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts"

export default function PredictionChart() {
  const data = [
    { time: "6 AM", traffic: 25, prediction: 28 },
    { time: "9 AM", traffic: 65, prediction: 68 },
    { time: "12 PM", traffic: 45, prediction: 42 },
    { time: "3 PM", traffic: 55, prediction: 58 },
    { time: "6 PM", traffic: 85, prediction: 82 },
    { time: "9 PM", traffic: 35, prediction: 38 },
  ]

  return (
    <div className="bg-card border border-border rounded-xl p-6">
      <h3 className="text-lg font-bold text-foreground mb-4">Traffic Prediction vs Actual</h3>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
          <XAxis dataKey="time" stroke="var(--color-muted)" />
          <YAxis stroke="var(--color-muted)" />
          <Tooltip
            contentStyle={{
              backgroundColor: "var(--color-card)",
              border: "1px solid var(--color-border)",
              borderRadius: "8px",
            }}
            labelStyle={{ color: "var(--color-foreground)" }}
          />
          <Legend />
          <Line
            type="monotone"
            dataKey="traffic"
            stroke="var(--color-primary)"
            strokeWidth={2}
            dot={{ fill: "var(--color-primary)", r: 4 }}
            name="Actual Traffic"
          />
          <Line
            type="monotone"
            dataKey="prediction"
            stroke="var(--color-accent)"
            strokeWidth={2}
            dot={{ fill: "var(--color-accent)", r: 4 }}
            name="AI Prediction"
            strokeDasharray="5 5"
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}
