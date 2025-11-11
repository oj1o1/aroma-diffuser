"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"

const AFFIRMATIONS = [
  "You are capable of achieving great things",
  "Every moment is a fresh beginning",
  "Your potential is limitless",
  "You deserve kindness and love",
  "Today brings new opportunities",
  "You are stronger than you think",
  "Your voice matters",
  "You are worthy of success",
  "Challenges make you grow",
  "You radiate positive energy",
]

const MOOD_SUGGESTIONS = [
  { mood: "Stressed", suggestion: "Try deep breathing - inhale for 4, hold for 4, exhale for 4", icon: "😰" },
  { mood: "Tired", suggestion: "Energize with Lemon or Mint aroma + upbeat music", icon: "😴" },
  { mood: "Sad", suggestion: "Vanilla aroma + positive affirmations + warm lighting", icon: "😔" },
  { mood: "Anxious", suggestion: "Lavender aroma + slow breathing exercise + gentle music", icon: "😟" },
  { mood: "Unfocused", suggestion: "Eucalyptus aroma + lofi music + light activity", icon: "🤔" },
  { mood: "Energetic", suggestion: "Rose aroma + upbeat playlist + bright environment", icon: "🚀" },
]

const BREATHING_EXERCISES = [
  {
    name: "4-7-8 Breathing",
    description: "Breathe in for 4, hold for 7, exhale for 8",
    benefits: "Reduces anxiety and stress",
    cycles: 4,
  },
  {
    name: "Box Breathing",
    description: "Inhale, hold, exhale, hold - all for 4 seconds each",
    benefits: "Calms nervous system",
    cycles: 5,
  },
  {
    name: "Belly Breathing",
    description: "Deep breathing from your diaphragm",
    benefits: "Increases oxygen flow",
    cycles: 6,
  },
]

export default function MoodLifter() {
  const [activeSection, setActiveSection] = useState<"mood" | "affirmations" | "breathing">("mood")
  const [currentAffirmation, setCurrentAffirmation] = useState(0)
  const [selectedExercise, setSelectedExercise] = useState(0)
  const [breathingCycle, setBreathingCycle] = useState(0)
  const [isBreathing, setIsBreathing] = useState(false)

  const getRandomAffirmation = () => {
    setCurrentAffirmation(Math.floor(Math.random() * AFFIRMATIONS.length))
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Section Tabs */}
      <div className="flex gap-2 flex-wrap">
        <Button
          onClick={() => setActiveSection("mood")}
          className={`px-4 py-2 rounded-lg transition font-medium ${
            activeSection === "mood"
              ? "bg-primary text-primary-foreground"
              : "bg-card border border-border/50 text-foreground hover:bg-muted"
          }`}
        >
          Mood Guide
        </Button>
        <Button
          onClick={() => setActiveSection("affirmations")}
          className={`px-4 py-2 rounded-lg transition font-medium ${
            activeSection === "affirmations"
              ? "bg-primary text-primary-foreground"
              : "bg-card border border-border/50 text-foreground hover:bg-muted"
          }`}
        >
          Affirmations
        </Button>
        <Button
          onClick={() => setActiveSection("breathing")}
          className={`px-4 py-2 rounded-lg transition font-medium ${
            activeSection === "breathing"
              ? "bg-primary text-primary-foreground"
              : "bg-card border border-border/50 text-foreground hover:bg-muted"
          }`}
        >
          Breathing
        </Button>
      </div>

      {/* Mood Guide Section */}
      {activeSection === "mood" && (
        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-foreground">How are you feeling?</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {MOOD_SUGGESTIONS.map((item, index) => (
              <div
                key={index}
                className="bg-card rounded-xl p-6 border border-border/50 hover:border-primary/30 transition"
              >
                <div className="flex items-start gap-3 mb-3">
                  <span className="text-3xl">{item.icon}</span>
                  <h3 className="text-lg font-semibold text-foreground">{item.mood}</h3>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">{item.suggestion}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Affirmations Section */}
      {activeSection === "affirmations" && (
        <div className="space-y-6">
          <h2 className="text-2xl font-bold text-foreground">Daily Affirmations</h2>
          <div className="bg-gradient-to-br from-primary/20 to-secondary/20 rounded-2xl p-8 border border-primary/30 shadow-lg">
            <div className="text-center space-y-6">
              <div className="text-4xl">✨</div>
              <p className="text-2xl md:text-3xl font-semibold text-foreground text-balance leading-relaxed">
                "{AFFIRMATIONS[currentAffirmation]}"
              </p>
              <p className="text-sm text-muted-foreground">Believe in yourself today</p>
            </div>
          </div>
          <Button
            onClick={getRandomAffirmation}
            className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold py-3 rounded-lg transition"
          >
            Get Another Affirmation
          </Button>

          {/* Quick affirmation list */}
          <div className="bg-card rounded-xl p-6 border border-border/50">
            <h3 className="font-semibold text-foreground mb-4">Affirmation Library</h3>
            <div className="grid grid-cols-1 gap-3">
              {AFFIRMATIONS.slice(0, 5).map((aff, idx) => (
                <div
                  key={idx}
                  className="p-3 rounded-lg bg-background/50 border border-border/30 hover:border-primary/50 cursor-pointer transition"
                >
                  <p className="text-sm text-foreground">{aff}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Breathing Exercises Section */}
      {activeSection === "breathing" && (
        <div className="space-y-6">
          <h2 className="text-2xl font-bold text-foreground">Breathing Exercises</h2>

          {/* Exercise selector */}
          <div className="flex gap-2 flex-wrap">
            {BREATHING_EXERCISES.map((exercise, idx) => (
              <Button
                key={idx}
                onClick={() => {
                  setSelectedExercise(idx)
                  setBreathingCycle(0)
                  setIsBreathing(false)
                }}
                className={`px-3 py-2 rounded-lg text-sm transition ${
                  selectedExercise === idx
                    ? "bg-primary text-primary-foreground"
                    : "bg-card border border-border/50 text-foreground hover:bg-muted"
                }`}
              >
                {exercise.name}
              </Button>
            ))}
          </div>

          {/* Exercise details */}
          <div className="bg-card rounded-xl p-8 border border-border/50 space-y-6">
            <div>
              <h3 className="text-xl font-bold text-foreground mb-2">{BREATHING_EXERCISES[selectedExercise].name}</h3>
              <p className="text-muted-foreground mb-4">{BREATHING_EXERCISES[selectedExercise].description}</p>
              <div className="bg-primary/10 rounded-lg p-3 border border-primary/20">
                <p className="text-sm text-foreground">
                  <span className="font-semibold">Benefits:</span> {BREATHING_EXERCISES[selectedExercise].benefits}
                </p>
              </div>
            </div>

            {/* Breathing animation */}
            <div className="flex flex-col items-center space-y-6">
              <div
                className={`w-32 h-32 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center transition-all duration-1000 ${
                  isBreathing ? "scale-110" : "scale-100"
                }`}
              >
                <span className="text-4xl">🌬️</span>
              </div>

              {isBreathing && (
                <div className="text-center">
                  <p className="text-lg font-semibold text-primary">
                    Cycle {breathingCycle + 1} of {BREATHING_EXERCISES[selectedExercise].cycles}
                  </p>
                  <p className="text-sm text-muted-foreground mt-1">Follow the circle's expansion and contraction</p>
                </div>
              )}

              <Button
                onClick={() => {
                  if (!isBreathing) {
                    setIsBreathing(true)
                    setBreathingCycle(0)
                    // Simple breathing cycle - can be animated with better timing
                    let cycle = 0
                    const interval = setInterval(() => {
                      if (cycle < BREATHING_EXERCISES[selectedExercise].cycles) {
                        setBreathingCycle(cycle)
                        cycle++
                      } else {
                        setIsBreathing(false)
                        clearInterval(interval)
                      }
                    }, 4000) // 4 seconds per cycle
                  } else {
                    setIsBreathing(false)
                  }
                }}
                className={`font-semibold py-3 px-8 rounded-lg transition ${
                  isBreathing
                    ? "bg-accent hover:bg-accent/90 text-accent-foreground"
                    : "bg-primary hover:bg-primary/90 text-primary-foreground"
                }`}
              >
                {isBreathing ? "Stop Exercise" : "Start Exercise"}
              </Button>
            </div>

            {/* Tips */}
            <div className="bg-secondary/10 rounded-lg p-4 border border-secondary/20">
              <p className="text-xs text-muted-foreground">
                💡 <span className="font-semibold">Tip:</span> Do this exercise in a quiet space with your favorite
                aroma diffuser running for best results.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
