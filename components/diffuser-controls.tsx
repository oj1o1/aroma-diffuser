"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"

const AROMAS = [
  { id: 1, name: "Lavender", emoji: "💜", color: "from-purple-300 to-purple-400" },
  { id: 2, name: "Eucalyptus", emoji: "🌿", color: "from-green-300 to-green-400" },
  { id: 3, name: "Lemon", emoji: "🍋", color: "from-yellow-300 to-yellow-400" },
  { id: 4, name: "Rose", emoji: "🌹", color: "from-pink-300 to-pink-400" },
  { id: 5, name: "Vanilla", emoji: "🧡", color: "from-orange-300 to-orange-400" },
  { id: 6, name: "Mint", emoji: "🌊", color: "from-cyan-300 to-cyan-400" },
]

export default function DiffuserControls() {
  const [isActive, setIsActive] = useState(true)
  const [selectedAroma, setSelectedAroma] = useState(0)
  const [intensity, setIntensity] = useState(75)
  const [misting, setMisting] = useState(true)

  return (
    <div className="space-y-6">
      {/* Main Status */}
      <div className="max-w-2xl mx-auto">
        <div
          className={`rounded-2xl p-8 border shadow-lg transition ${
            isActive
              ? "bg-gradient-to-br from-primary/30 to-secondary/20 border-primary/50"
              : "bg-card border-border/50"
          }`}
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-foreground">Diffuser Status</h2>
            <Button
              onClick={() => setIsActive(!isActive)}
              className={`rounded-full px-6 font-semibold transition ${
                isActive
                  ? "bg-accent hover:bg-accent/90 text-accent-foreground"
                  : "bg-primary hover:bg-primary/90 text-primary-foreground"
              }`}
            >
              {isActive ? "Turn Off" : "Turn On"}
            </Button>
          </div>

          <div className="grid grid-cols-2 gap-4 mb-6">
            <div className="bg-background/50 rounded-lg p-4">
              <p className="text-xs text-muted-foreground mb-1">Status</p>
              <p className="text-2xl font-bold text-primary">{isActive ? "Active" : "Inactive"}</p>
            </div>
            <div className="bg-background/50 rounded-lg p-4">
              <p className="text-xs text-muted-foreground mb-1">Misting</p>
              <p className="text-2xl font-bold text-primary">{misting ? "On" : "Off"}</p>
            </div>
          </div>

          {isActive && (
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium text-foreground block mb-3">Intensity: {intensity}%</label>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={intensity}
                  onChange={(e) => setIntensity(Number(e.target.value))}
                  className="w-full h-3 bg-muted rounded-lg appearance-none cursor-pointer accent-primary"
                />
              </div>

              <Button
                onClick={() => setMisting(!misting)}
                className={`w-full rounded-lg py-2 font-semibold transition ${
                  misting
                    ? "bg-secondary hover:bg-secondary/90 text-secondary-foreground"
                    : "bg-muted hover:bg-muted/80 text-foreground"
                }`}
              >
                {misting ? "Stop Misting" : "Start Misting"}
              </Button>
            </div>
          )}
        </div>
      </div>

      {/* Aroma Selection */}
      <div>
        <h3 className="text-lg font-bold text-foreground mb-4">Select Aroma</h3>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {AROMAS.map((aroma, index) => (
            <div
              key={aroma.id}
              onClick={() => setSelectedAroma(index)}
              className={`p-6 rounded-xl border-2 transition cursor-pointer ${
                index === selectedAroma
                  ? `bg-gradient-to-br ${aroma.color} border-primary/50 shadow-lg`
                  : "bg-card border-border/50 hover:border-primary/30"
              }`}
            >
              <p className="text-4xl mb-2">{aroma.emoji}</p>
              <p className="font-semibold text-foreground">{aroma.name}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Info */}
      <div className="bg-card rounded-xl p-6 border border-border/50">
        <h3 className="font-semibold text-foreground mb-3">Current Setup</h3>
        <div className="space-y-2 text-sm text-muted-foreground">
          <p>
            Aroma: <span className="text-foreground font-medium">{AROMAS[selectedAroma].name}</span>
          </p>
          <p>
            Intensity: <span className="text-foreground font-medium">{intensity}%</span>
          </p>
          <p>
            Misting: <span className="text-foreground font-medium">{misting ? "Active" : "Inactive"}</span>
          </p>
          <p>
            Status:{" "}
            <span className={`font-medium ${isActive ? "text-primary" : "text-muted-foreground"}`}>
              {isActive ? "Running" : "Standby"}
            </span>
          </p>
        </div>
      </div>
    </div>
  )
}
