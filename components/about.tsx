"use client"

export default function About() {
  return (
    <section id="about" className="py-20 bg-gradient-to-b from-background to-card">
      <div className="max-w-4xl mx-auto px-4 text-center">
        <h2 className="text-4xl font-bold text-foreground mb-6">About TrafficAI</h2>
        <p className="text-lg text-muted leading-relaxed mb-8">
          Our AI-powered traffic prediction system combines real-time data analysis with machine learning to forecast
          congestion patterns. We help commuters and logistics professionals make smarter routing decisions, saving time
          and reducing emissions.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
          {[
            { number: "50K+", label: "Daily Users" },
            { number: "99.9%", label: "Uptime" },
            { number: "2.5M", label: "Routes Analyzed" },
          ].map((stat, i) => (
            <div key={i} className="p-6 bg-card border border-border rounded-lg">
              <p className="text-3xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent mb-2">
                {stat.number}
              </p>
              <p className="text-muted">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
