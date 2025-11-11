"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import MusicPlayer from "./music-player"
import DiffuserControls from "./diffuser-controls"
import TimerComponent from "./timer"
import MoodLifter from "./mood-lifter"
import { Menu } from "lucide-react"

export default function Dashboard({ userName, onLogout }: { userName: string; onLogout: () => void }) {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [activeTab, setActiveTab] = useState("home")

  return (
    <div className="flex h-screen bg-gradient-to-br from-background via-secondary/20 to-background">
      {/* Sidebar */}
      <div
        className={`${sidebarOpen ? "w-64" : "w-0"} md:w-64 bg-card border-r border-border/50 transition-all duration-300 overflow-hidden flex flex-col`}
      >
        <div className="p-6 border-b border-border/30">
          <h2 className="text-xl font-bold text-primary">Aroma Diffuser</h2>
          <p className="text-xs text-muted-foreground mt-1">IoT Control Panel</p>
        </div>

        <nav className="flex-1 p-4 space-y-2">
          <NavItem
            icon="🏠"
            label="Home"
            active={activeTab === "home"}
            onClick={() => {
              setActiveTab("home")
              setSidebarOpen(false)
            }}
          />
          <NavItem
            icon="🎵"
            label="Music Player"
            active={activeTab === "music"}
            onClick={() => {
              setActiveTab("music")
              setSidebarOpen(false)
            }}
          />
          <NavItem
            icon="💨"
            label="Diffuser"
            active={activeTab === "diffuser"}
            onClick={() => {
              setActiveTab("diffuser")
              setSidebarOpen(false)
            }}
          />
          <NavItem
            icon="⏱️"
            label="Timer"
            active={activeTab === "timer"}
            onClick={() => {
              setActiveTab("timer")
              setSidebarOpen(false)
            }}
          />
          <NavItem
            icon="✨"
            label="Mood Lifter"
            active={activeTab === "mood"}
            onClick={() => {
              setActiveTab("mood")
              setSidebarOpen(false)
            }}
          />
          <NavItem
            icon="⚙️"
            label="Settings"
            active={activeTab === "settings"}
            onClick={() => {
              setActiveTab("settings")
              setSidebarOpen(false)
            }}
          />
        </nav>

        <div className="p-4 border-t border-border/30">
          <div className="bg-primary/10 rounded-lg p-3 mb-3 text-center">
            <p className="text-sm font-medium text-foreground">{userName}</p>
            <p className="text-xs text-muted-foreground">Welcome back</p>
          </div>
          <Button
            onClick={onLogout}
            className="w-full bg-accent hover:bg-accent/90 text-accent-foreground font-semibold py-2 rounded-lg transition"
          >
            Logout
          </Button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <div className="bg-card border-b border-border/50 px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="md:hidden p-2 hover:bg-muted rounded-lg transition"
            >
              <Menu size={24} />
            </button>
            <div>
              <h1 className="text-2xl font-bold text-foreground text-balance">Welcome, {userName}</h1>
              <p className="text-sm text-muted-foreground">Enhance your mood with aroma and music</p>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-auto p-6">
          {activeTab === "home" && <HomeTab />}
          {activeTab === "music" && <MusicPlayer />}
          {activeTab === "diffuser" && <DiffuserControls />}
          {activeTab === "timer" && <TimerComponent />}
          {activeTab === "mood" && <MoodLifter />}
          {activeTab === "settings" && <SettingsTab />}
        </div>
      </div>
    </div>
  )
}

function HomeTab() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-card rounded-xl p-6 border border-border/50 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-foreground">Diffuser Status</h3>
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary/30 to-secondary/20 flex items-center justify-center">
              <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </div>
          </div>
          <p className="text-3xl font-bold text-primary mb-2">Active</p>
          <p className="text-sm text-muted-foreground">Running for 2 hours</p>
        </div>

        <div className="bg-card rounded-xl p-6 border border-border/50 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-foreground">Music Playing</h3>
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-secondary/30 to-primary/20 flex items-center justify-center">
              <svg className="w-6 h-6 text-secondary" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 22C6.48 22 2 17.52 2 12s4.48-10 10-10 10 4.48 10 10-4.48 10-10 10zm-2-15v6l5.25 3.15.75-1.23-4-2.42v-5.5z" />
              </svg>
            </div>
          </div>
          <p className="text-3xl font-bold text-secondary mb-2">Jazz Lofi</p>
          <p className="text-sm text-muted-foreground">2:45 / 5:30</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <QuickStat label="Intensity" value="75%" icon="💪" />
        <QuickStat label="Duration" value="120 min" icon="⏱️" />
        <QuickStat label="Aroma Level" value="Medium" icon="🌿" />
      </div>
    </div>
  )
}

function QuickStat({ label, value, icon }: { label: string; value: string; icon: string }) {
  return (
    <div className="bg-card rounded-lg p-4 border border-border/50 shadow-sm">
      <p className="text-sm text-muted-foreground mb-2">{label}</p>
      <div className="flex items-center justify-between">
        <p className="text-2xl font-bold text-primary">{value}</p>
        <span className="text-2xl">{icon}</span>
      </div>
    </div>
  )
}

function NavItem({
  icon,
  label,
  active,
  onClick,
}: {
  icon: string
  label: string
  active: boolean
  onClick: () => void
}) {
  return (
    <button
      onClick={onClick}
      className={`w-full px-4 py-3 rounded-lg transition text-left font-medium ${
        active ? "bg-primary/20 text-primary border-l-4 border-primary" : "text-muted-foreground hover:bg-muted/50"
      }`}
    >
      <span className="text-lg mr-3">{icon}</span>
      {label}
    </button>
  )
}

function SettingsTab() {
  const [brightness, setBrightness] = useState(70)
  const [intensity, setIntensity] = useState(75)

  return (
    <div className="max-w-2xl space-y-6">
      <div className="bg-card rounded-xl p-6 border border-border/50 shadow-sm">
        <h2 className="text-xl font-bold text-foreground mb-6">Device Settings</h2>

        <div className="space-y-6">
          <div>
            <label className="text-sm font-medium text-foreground mb-3 block">Brightness: {brightness}%</label>
            <input
              type="range"
              min="0"
              max="100"
              value={brightness}
              onChange={(e) => setBrightness(Number(e.target.value))}
              className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer accent-primary"
            />
          </div>

          <div>
            <label className="text-sm font-medium text-foreground mb-3 block">Intensity: {intensity}%</label>
            <input
              type="range"
              min="0"
              max="100"
              value={intensity}
              onChange={(e) => setIntensity(Number(e.target.value))}
              className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer accent-primary"
            />
          </div>

          <div className="pt-6 border-t border-border/30">
            <h3 className="font-semibold text-foreground mb-4">About</h3>
            <div className="space-y-2 text-sm text-muted-foreground">
              <p>Device Model: Aroma IoT v2.0</p>
              <p>Firmware: 1.2.3</p>
              <p>Connected: Yes</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
