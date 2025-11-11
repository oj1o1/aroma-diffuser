"use client"

import type React from "react"

import { useState, useRef } from "react"
import { Button } from "@/components/ui/button"

const PLAYLIST = [
  {
    id: 1,
    title: "Lofi Study",
    artist: "Chill Beats",
    duration: "5:30",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
  },
  {
    id: 2,
    title: "Coffee Shop",
    artist: "Ambient Sounds",
    duration: "4:45",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
  },
  {
    id: 3,
    title: "Jazz Night",
    artist: "Smooth Jazz",
    duration: "6:15",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
  },
  {
    id: 4,
    title: "Rain Vibes",
    artist: "Nature Sounds",
    duration: "5:00",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3",
  },
  {
    id: 5,
    title: "Sunset Mood",
    artist: "Relaxation",
    duration: "7:20",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3",
  },
]

export default function MusicPlayer() {
  const audioRef = useRef<HTMLAudioElement>(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTrack, setCurrentTrack] = useState(0)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [volume, setVolume] = useState(80)

  const track = PLAYLIST[currentTrack]

  const handlePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause()
      } else {
        audioRef.current.play()
      }
      setIsPlaying(!isPlaying)
    }
  }

  const handleNext = () => {
    setCurrentTrack((prev) => (prev + 1) % PLAYLIST.length)
    setIsPlaying(false)
  }

  const handlePrev = () => {
    setCurrentTrack((prev) => (prev - 1 + PLAYLIST.length) % PLAYLIST.length)
    setIsPlaying(false)
  }

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      setCurrentTime(audioRef.current.currentTime)
    }
  }

  const handleLoadedMetadata = () => {
    if (audioRef.current) {
      setDuration(audioRef.current.duration)
    }
  }

  const handleProgressChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newTime = Number(e.target.value)
    setCurrentTime(newTime)
    if (audioRef.current) {
      audioRef.current.currentTime = newTime
    }
  }

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newVolume = Number(e.target.value)
    setVolume(newVolume)
    if (audioRef.current) {
      audioRef.current.volume = newVolume / 100
    }
  }

  const handleEnded = () => {
    handleNext()
  }

  const formatTime = (time: number) => {
    if (isNaN(time)) return "0:00"
    const minutes = Math.floor(time / 60)
    const seconds = Math.floor(time % 60)
    return `${minutes}:${seconds.toString().padStart(2, "0")}`
  }

  return (
    <div className="space-y-6">
      <audio
        ref={audioRef}
        src={track.url}
        onTimeUpdate={handleTimeUpdate}
        onLoadedMetadata={handleLoadedMetadata}
        onEnded={handleEnded}
        onVolumeChange={handleVolumeChange}
      />

      <div className="max-w-2xl mx-auto">
        {/* Now Playing Card */}
        <div className="bg-gradient-to-br from-primary/20 to-secondary/20 rounded-2xl p-8 border border-primary/30 shadow-lg">
          <div className="space-y-6">
            {/* Album Art */}
            <div className="w-full aspect-square rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
              <svg className="w-24 h-24 text-white/50" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 3v9.28c-.47-.46-1.1-.72-1.8-.72-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z" />
              </svg>
            </div>

            {/* Track Info */}
            <div className="text-center space-y-2">
              <h2 className="text-2xl font-bold text-foreground">{track.title}</h2>
              <p className="text-muted-foreground">{track.artist}</p>
            </div>

            {/* Progress Bar */}
            <div className="space-y-2">
              <input
                type="range"
                min="0"
                max={duration || 0}
                value={currentTime}
                onChange={handleProgressChange}
                className="w-full h-2 bg-muted/50 rounded-lg appearance-none cursor-pointer accent-primary"
              />
              <div className="flex justify-between text-xs text-muted-foreground">
                <span>{formatTime(currentTime)}</span>
                <span>{formatTime(duration)}</span>
              </div>
            </div>

            {/* Controls */}
            <div className="flex items-center justify-center gap-4">
              <Button
                onClick={handlePrev}
                className="w-12 h-12 rounded-full bg-muted hover:bg-muted/80 text-foreground flex items-center justify-center p-0"
              >
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M6 6h2v12H6zm3.5 6l8.5 6V6z" />
                </svg>
              </Button>

              <Button
                onClick={handlePlay}
                className="w-16 h-16 rounded-full bg-primary hover:bg-primary/90 text-primary-foreground flex items-center justify-center p-0 shadow-lg"
              >
                {isPlaying ? (
                  <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M6 4h4v16H6V4zm8 0h4v16h-4V4z" />
                  </svg>
                ) : (
                  <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                )}
              </Button>

              <Button
                onClick={handleNext}
                className="w-12 h-12 rounded-full bg-muted hover:bg-muted/80 text-foreground flex items-center justify-center p-0"
              >
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M16 18h2V6h-2zm-11-7l8.5-6v12z" />
                </svg>
              </Button>
            </div>

            {/* Volume Control */}
            <div className="flex items-center gap-3">
              <svg className="w-5 h-5 text-muted-foreground" fill="currentColor" viewBox="0 0 24 24">
                <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.3-2.5-4.04v8.08c1.48-.74 2.5-2.27 2.5-4.04zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z" />
              </svg>
              <input
                type="range"
                min="0"
                max="100"
                value={volume}
                onChange={handleVolumeChange}
                className="flex-1 h-1 bg-muted rounded-lg appearance-none cursor-pointer accent-primary"
              />
              <span className="text-xs text-muted-foreground w-8">{volume}%</span>
            </div>
          </div>
        </div>
      </div>

      {/* Playlist */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {PLAYLIST.map((song, index) => (
          <div
            key={song.id}
            onClick={() => {
              setCurrentTrack(index)
              setIsPlaying(false)
            }}
            className={`p-4 rounded-lg border transition cursor-pointer ${
              index === currentTrack
                ? "bg-primary/20 border-primary/50"
                : "bg-card border-border/50 hover:border-primary/30"
            }`}
          >
            <h3 className="font-semibold text-foreground">{song.title}</h3>
            <p className="text-xs text-muted-foreground">{song.artist}</p>
            <p className="text-xs text-muted-foreground mt-2">{song.duration}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
