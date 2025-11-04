"use client"

interface HeroProps {
  onStart: () => void
}

export default function Hero({ onStart }: HeroProps) {
  return (
    <section
      id="home"
      className="min-h-screen pt-16 bg-gradient-to-br from-background via-background to-card flex items-center justify-center relative overflow-hidden"
    >
      {/* Background gradient orbs */}
      <div className="absolute top-20 right-10 w-96 h-96 bg-primary/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 left-10 w-96 h-96 bg-secondary/10 rounded-full blur-3xl"></div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 text-center animate-fade-in">
        <div className="inline-block mb-6 px-4 py-2 bg-primary/10 border border-primary/30 rounded-full">
          <span className="text-primary font-semibold text-sm">Powered by Advanced AI</span>
        </div>

        <h1 className="text-5xl md:text-7xl font-bold mb-6 text-balance">
          Smart Traffic{" "}
          <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Prediction</span>
        </h1>

        <p className="text-xl text-muted mb-8 max-w-2xl mx-auto leading-relaxed">
          Plan smarter trips with real-time traffic visualization and AI-powered congestion forecasting. Navigate with
          confidence.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={onStart}
            className="px-8 py-4 bg-gradient-to-r from-primary to-accent text-white rounded-lg font-semibold hover:shadow-lg hover:shadow-primary/50 transition-all duration-300 transform hover:scale-105"
          >
            Start Exploring
          </button>
          <button className="px-8 py-4 border border-border hover:border-primary text-foreground rounded-lg font-semibold transition-colors">
            Learn More
          </button>
        </div>

        {/* Feature highlights */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16">
          {[
            { icon: "📍", title: "Real-Time Data", desc: "Live traffic updates" },
            { icon: "🤖", title: "AI Predictions", desc: "Future congestion forecast" },
            { icon: "🛣️", title: "Smart Routes", desc: "Optimal path planning" },
          ].map((feature, i) => (
            <div
              key={i}
              className="p-4 bg-card/50 border border-border rounded-lg hover:border-primary/50 transition-colors"
            >
              <div className="text-3xl mb-2">{feature.icon}</div>
              <h3 className="font-semibold text-foreground">{feature.title}</h3>
              <p className="text-sm text-muted">{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
