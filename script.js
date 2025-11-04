import { Chart } from "@/components/ui/chart"
// Import Leaflet library
const L = window.L

// Initialize map
let map
let currentLayer = "street"
let trafficVisible = true
const trafficMarkers = []
let routeLayer
let chart

// Map initialization
function initMap() {
  map = L.map("map").setView([40.7128, -74.006], 13)

  // Street layer
  const streetLayer = L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution: "© OpenStreetMap contributors",
    maxZoom: 19,
  })

  // Satellite layer
  const satelliteLayer = L.tileLayer(
    "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
    {
      attribution: "Tiles © Esri",
      maxZoom: 18,
    },
  )

  streetLayer.addTo(map)

  // Store layers
  map.streetLayer = streetLayer
  map.satelliteLayer = satelliteLayer

  // Add traffic events
  addTrafficEvents()

  // Update traffic events every 5 seconds
  setInterval(updateTrafficEvents, 5000)

  // Initialize chart
  initChart()

  // Update metrics
  updateMetrics()
}

// Add traffic events to map
function addTrafficEvents() {
  const events = [
    { lat: 40.758, lng: -73.9855, type: "Accident", severity: "high", description: "Multi-vehicle collision" },
    { lat: 40.7489, lng: -73.968, type: "Construction", severity: "medium", description: "Road work in progress" },
    { lat: 40.7614, lng: -73.9776, type: "Congestion", severity: "medium", description: "Heavy traffic" },
    { lat: 40.7505, lng: -73.9972, type: "Incident", severity: "low", description: "Minor incident" },
    { lat: 40.7282, lng: -73.7949, type: "Delay", severity: "low", description: "Traffic delay" },
  ]

  events.forEach((event) => {
    const color = event.severity === "high" ? "#ff4757" : event.severity === "medium" ? "#ffa500" : "#00d084"
    const marker = L.circleMarker([event.lat, event.lng], {
      radius: 8,
      fillColor: color,
      color: color,
      weight: 2,
      opacity: 0.8,
      fillOpacity: 0.7,
    }).addTo(map)

    marker.bindPopup(`<strong>${event.type}</strong><br>${event.description}`)
    trafficMarkers.push({ marker, event })
  })
}

// Update traffic events
function updateTrafficEvents() {
  const feedContent = document.getElementById("trafficEvents")
  const events = [
    { type: "Accident", severity: "high", description: "Multi-vehicle collision on 5th Ave", time: "now" },
    { type: "Construction", severity: "medium", description: "Road work on Broadway", time: "2 min ago" },
    { type: "Congestion", severity: "medium", description: "Heavy traffic on Park Ave", time: "5 min ago" },
    { type: "Incident", severity: "low", description: "Minor incident on 3rd Ave", time: "10 min ago" },
  ]

  feedContent.innerHTML = events
    .map(
      (event) => `
        <div class="traffic-event">
            <div class="event-header">
                <span class="event-type">${event.type}</span>
                <span class="event-time">${event.time}</span>
            </div>
            <p>${event.description}</p>
            <span class="event-severity severity-${event.severity}">${event.severity.toUpperCase()}</span>
        </div>
    `,
    )
    .join("")
}

// Switch map layer
function switchLayer(layer) {
  currentLayer = layer

  if (layer === "street") {
    map.removeLayer(map.satelliteLayer)
    map.addLayer(map.streetLayer)
  } else if (layer === "satellite") {
    map.removeLayer(map.streetLayer)
    map.addLayer(map.satelliteLayer)
  }

  // Update button states
  document.querySelectorAll(".layer-btn").forEach((btn) => btn.classList.remove("active"))
  event.target.classList.add("active")
}

// Toggle traffic visibility
function toggleTraffic() {
  trafficVisible = !trafficVisible
  trafficMarkers.forEach(({ marker }) => {
    if (trafficVisible) {
      map.addLayer(marker)
    } else {
      map.removeLayer(marker)
    }
  })
}

// Zoom controls
function zoomIn() {
  map.zoomIn()
}

function zoomOut() {
  map.zoomOut()
}

// Get route
function getRoute() {
  const source = document.getElementById("source").value
  const destination = document.getElementById("destination").value

  if (!source || !destination) {
    alert("Please enter both source and destination")
    return
  }

  // Simulate route
  const routeCoords = [
    [40.7128, -74.006],
    [40.758, -73.9855],
    [40.7614, -73.9776],
  ]

  if (routeLayer) {
    map.removeLayer(routeLayer)
  }

  routeLayer = L.polyline(routeCoords, {
    color: "#00d4ff",
    weight: 3,
    opacity: 0.8,
    dashArray: "5, 5",
  }).addTo(map)

  map.fitBounds(routeLayer.getBounds())
}

// Initialize chart
function initChart() {
  const ctx = document.getElementById("predictionChart")
  if (!ctx) return

  const hours = Array.from({ length: 24 }, (_, i) => `${i}:00`)
  const actualData = Array.from({ length: 24 }, () => Math.floor(Math.random() * 100) + 20)
  const predictedData = Array.from({ length: 24 }, () => Math.floor(Math.random() * 100) + 20)

  chart = new Chart(ctx, {
    type: "line",
    data: {
      labels: hours,
      datasets: [
        {
          label: "Actual Traffic",
          data: actualData,
          borderColor: "#ff6b35",
          backgroundColor: "rgba(255, 107, 53, 0.1)",
          tension: 0.4,
          fill: true,
        },
        {
          label: "AI Prediction",
          data: predictedData,
          borderColor: "#00d4ff",
          backgroundColor: "rgba(0, 212, 255, 0.1)",
          tension: 0.4,
          fill: true,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: true,
      plugins: {
        legend: {
          labels: {
            color: "#f5f5f5",
          },
        },
      },
      scales: {
        y: {
          ticks: { color: "#f5f5f5" },
          grid: { color: "rgba(255, 255, 255, 0.1)" },
        },
        x: {
          ticks: { color: "#f5f5f5" },
          grid: { color: "rgba(255, 255, 255, 0.1)" },
        },
      },
    },
  })
}

// Update metrics
function updateMetrics() {
  document.getElementById("avgDelay").textContent = Math.floor(Math.random() * 30) + 10 + " min"
  document.getElementById("congestionLevel").textContent = Math.floor(Math.random() * 100) + "%"
  document.getElementById("activeIncidents").textContent = Math.floor(Math.random() * 10) + 3
  document.getElementById("optimalRoutes").textContent = Math.floor(Math.random() * 5) + 2

  // Add predictions
  const predictionsList = document.getElementById("predictionsList")
  const predictions = [
    { time: "12:00 PM", value: "45 min" },
    { time: "1:00 PM", value: "52 min" },
    { time: "2:00 PM", value: "38 min" },
    { time: "3:00 PM", value: "65 min" },
    { time: "4:00 PM", value: "78 min" },
  ]

  predictionsList.innerHTML = predictions
    .map(
      (p) => `
        <div class="prediction-item">
            <span class="prediction-time">${p.time}</span>
            <span class="prediction-value">${p.value}</span>
        </div>
    `,
    )
    .join("")
}

// Initialize on page load
document.addEventListener("DOMContentLoaded", () => {
  initMap()
  updateTrafficEvents()

  // Smooth scrolling
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      e.preventDefault()
      const target = document.querySelector(this.getAttribute("href"))
      if (target) {
        target.scrollIntoView({ behavior: "smooth" })
      }
    })
  })
})
