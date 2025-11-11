"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"

export default function TimerComponent() {
  const [timerMinutes, setTimerMinutes] = useState(30)
  const [timerSeconds, setTimerSeconds] = useState(0)
  const [isRunning, setIsRunning] = useState(false)
  const [isCompleted, setIsCompleted] = useState(false)

  useEffect(() => {
    let interval: NodeJS.Timeout
    if (isRunning && (timerMinutes > 0 || timerSeconds > 0)) {
      interval = setInterval(() => {
        if (timerSeconds > 0) {
          setTimerSeconds(timerSeconds - 1)
        } else if (timerMinutes > 0) {
          setTimerMinutes(timerMinutes - 1)
          setTimerSeconds(59)
        } else {
          setIsRunning(false)
          setIsCompleted(true)
          // Play notification sound
          playNotification()
        }
      }, 1000)
    }
    return () => clearInterval(interval)
  }, [isRunning, timerMinutes, timerSeconds])

  const playNotification = () => {
    const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)()
    const oscillator = audioContext.createOscillator()
    const gainNode = audioContext.createGain()
    oscillator.connect(gainNode)
    gainNode.connect(audioContext.destination)
    oscillator.frequency.value = 800
    oscillator.type = "sine"
    gainNode.gain.setValueAtTime(0.3, audioContext.currentTime)
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5)
    oscillator.start(audioContext.currentTime)
    oscillator.stop(audioContext.currentTime + 0.5)
  }

  const handleStartStop = () => {
    if (timerMinutes === 0 && timerSeconds === 0) return
    setIsRunning(!isRunning)
    setIsCompleted(false)
  }

  const handleReset = () => {
    setIsRunning(false)
    setTimerMinutes(30)
    setTimerSeconds(0)
    setIsCompleted(false)
  }

  const handleAddMinutes = (mins: number) => {
    if (!isRunning) {
      setTimerMinutes(Math.max(0, timerMinutes + mins))
    }
  }

  const displayTime = `${timerMinutes.toString().padStart(2, "0")}:${timerSeconds.toString().padStart(2, "0")}`

  return (
    <div className="max-w-md mx-auto">
      <div className="bg-card rounded-2xl p-8 border border-border/50 shadow-sm space-y-6">
        <h2 className="text-2xl font-bold text-foreground text-center">Countdown Timer</h2>

        <div
          className={`rounded-full w-56 h-56 mx-auto flex items-center justify-center transition ${
            isCompleted
              ? "bg-gradient-to-br from-accent/30 to-primary/20"
              : "bg-gradient-to-br from-primary/10 to-secondary/10"
          }`}
        >
          <div className="text-center">
            <p className={`text-6xl font-bold transition ${isCompleted ? "text-accent" : "text-primary"}`}>
              {displayTime}
            </p>
            {isCompleted && <p className="text-sm text-accent mt-2">Time's up!</p>}
          </div>
        </div>

        {/* Info text */}
        <div className="text-center">
          <p className="text-sm text-muted-foreground">
            {isRunning ? "Timer running..." : isCompleted ? "Session completed!" : "Ready to start"}
          </p>
        </div>

        <div className="space-y-3">
          {!isRunning && !isCompleted && (
            <div className="flex gap-2">
              <Button
                onClick={() => handleAddMinutes(-5)}
                className="flex-1 bg-muted hover:bg-muted/80 text-foreground"
              >
                - 5 min
              </Button>
              <Button onClick={() => handleAddMinutes(5)} className="flex-1 bg-muted hover:bg-muted/80 text-foreground">
                + 5 min
              </Button>
            </div>
          )}

          <Button
            onClick={handleStartStop}
            disabled={timerMinutes === 0 && timerSeconds === 0 && !isRunning}
            className={`w-full font-semibold py-3 rounded-lg transition ${
              isRunning
                ? "bg-accent hover:bg-accent/90 text-accent-foreground"
                : "bg-primary hover:bg-primary/90 text-primary-foreground"
            }`}
          >
            {isRunning ? "Pause Timer" : "Start Timer"}
          </Button>

          {(isRunning || isCompleted) && (
            <Button
              onClick={handleReset}
              className="w-full bg-muted hover:bg-muted/80 text-foreground font-semibold py-2 rounded-lg"
            >
              Reset
            </Button>
          )}
        </div>

        {/* Tips */}
        <div className="bg-primary/5 rounded-lg p-4 border border-primary/20">
          <p className="text-xs text-muted-foreground">
            💡 <span className="font-semibold">Pro tip:</span> Use this timer with your favorite aroma and music for the
            perfect relaxation session!
          </p>
        </div>
      </div>
    </div>
  )
}
