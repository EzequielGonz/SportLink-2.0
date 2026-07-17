"use client"

import { useState } from "react"
import Link from "next/link"
import { UserPlus, CheckCircle2, Users, Globe, Trophy } from "lucide-react"
import { mockPlayers, mockClubs, mockNationalTeams, mockScouts, currentUser } from "@/lib/mock-data"
import { cn, formatFollowers, getAccountTypeLabel, getAccountTypeBadgeColor } from "@/lib/utils"

type UserEntry = {
  id: string
  name: string
  username: string
  avatar: string
  type: string
  subtitle: string
  verified: boolean
  followers: number
}

function buildEntries(): UserEntry[] {
  const players: UserEntry[] = mockPlayers
    .filter((p) => p.id !== currentUser.id)
    .map((p) => ({
      id: p.id,
      name: p.name,
      username: p.username,
      avatar: p.avatar,
      type: "player",
      subtitle: `${p.position} · ${p.nationality}`,
      verified: p.verified,
      followers: p.followers,
    }))

  const clubs: UserEntry[] = mockClubs.map((c) => ({
    id: c.id,
    name: c.name,
    username: c.username,
    avatar: c.avatar,
    type: "club",
    subtitle: `${c.league ?? "Club"} · ${c.country}`,
    verified: c.verified,
    followers: c.followers,
  }))

  const nats: UserEntry[] = mockNationalTeams.map((n) => ({
    id: n.id,
    name: n.name,
    username: n.username,
    avatar: n.avatar,
    type: "national_team",
    subtitle: `Selección nacional · ${n.country}`,
    verified: n.verified,
    followers: n.followers,
  }))

  const scouts: UserEntry[] = mockScouts.map((s) => ({
    id: s.id,
    name: s.name,
    username: s.username,
    avatar: s.avatar,
    type: "scout",
    subtitle: `${s.agency} · ${s.country}`,
    verified: s.verified,
    followers: s.followers,
  }))

  return [...players, ...clubs, ...nats, ...scouts]
}

const allEntries = buildEntries()

const filterOptions = [
  { key: "all", label: "Todos", icon: Globe },
  { key: "player", label: "Jugadores", icon: Users },
  { key: "club", label: "Clubes", icon: Trophy },
  { key: "national_team", label: "Selecciones", icon: Globe },
  { key: "scout", label: "Scouts", icon: Users },
] as const

type FilterKey = (typeof filterOptions)[number]["key"]

export default function NetworkPage() {
  const [filter, setFilter] = useState<FilterKey>("all")
  const [connected, setConnected] = useState<string[]>([])

  const displayed = allEntries.filter((e) => filter === "all" || e.type === filter)

  const toggle = (id: string) =>
    setConnected((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]))

  const getProfileHref = (entry: UserEntry) => {
    if (entry.type === "club" || entry.type === "national_team") return `/club/${entry.id}`
    return `/profile/${entry.username}`
  }

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="rounded-xl border border-border bg-card px-5 py-5">
        <h1 className="text-2xl font-black text-foreground mb-1">Tu Red</h1>
        <p className="text-sm text-muted-foreground mb-4">
          Conecta con jugadores, clubes, selecciones y scouts de todo el mundo.
        </p>

        {/* Stats row */}
        <div className="grid grid-cols-3 gap-3 mb-4">
          {[
            { label: "Conexiones", value: currentUser.connections, color: "text-lime" },
            { label: "Seguidores", value: formatFollowers(currentUser.followers), color: "text-foreground" },
            { label: "Siguiendo", value: currentUser.following, color: "text-foreground" },
          ].map(({ label, value, color }) => (
            <div key={label} className="rounded-xl bg-surface-2 border border-border px-3 py-3 text-center">
              <p className={cn("text-xl font-black", color)}>{value}</p>
              <p className="text-[11px] text-muted-foreground">{label}</p>
            </div>
          ))}
        </div>

        {/* Filter tabs */}
        <div className="flex items-center gap-2 flex-wrap" role="tablist" aria-label="Filtrar red">
          {filterOptions.map(({ key, label }) => (
            <button
              key={key}
              role="tab"
              aria-selected={filter === key}
              onClick={() => setFilter(key)}
              className={cn(
                "px-3 py-1.5 rounded-full text-xs font-medium border transition-all",
                filter === key
                  ? "bg-lime text-lime-foreground border-lime"
                  : "border-border text-muted-foreground hover:border-lime/50 hover:text-foreground"
              )}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Suggested connections */}
      <div className="rounded-xl border border-border bg-card overflow-hidden">
        <div className="px-5 py-4 border-b border-border">
          <h2 className="font-bold text-sm text-foreground">
            Personas que podrías conocer
          </h2>
          <p className="text-xs text-muted-foreground mt-0.5">{displayed.length} sugerencias</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-0">
          {displayed.map((entry, idx) => {
            const isConnected = connected.includes(entry.id)
            const isEven = idx % 2 === 0
            return (
              <div
                key={entry.id}
                className={cn(
                  "flex items-start gap-3 p-4 border-b border-border",
                  isEven && displayed.length > 1 ? "sm:border-r" : ""
                )}
              >
                {/* Avatar */}
                <Link href={getProfileHref(entry)} className="shrink-0">
                  <div className="w-12 h-12 rounded-full border border-border bg-surface overflow-hidden hover:border-lime transition-colors">
                    <img
                      src={entry.avatar}
                      alt={entry.name}
                      className="w-full h-full object-cover"
                      onError={(e) => { (e.target as HTMLImageElement).src = `https://api.dicebear.com/9.x/initials/svg?seed=${entry.name}` }}
                    />
                  </div>
                </Link>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-1 mb-0.5">
                    <Link href={getProfileHref(entry)} className="font-semibold text-sm text-foreground hover:text-lime transition-colors truncate">
                      {entry.name}
                    </Link>
                    {entry.verified && <CheckCircle2 className="w-3.5 h-3.5 text-lime shrink-0" />}
                  </div>
                  <p className="text-xs text-muted-foreground truncate mb-1">{entry.subtitle}</p>
                  <div className="flex items-center gap-2 mb-2">
                    <span className={cn("text-[10px] px-1.5 py-0.5 rounded-full font-medium", getAccountTypeBadgeColor(entry.type))}>
                      {getAccountTypeLabel(entry.type)}
                    </span>
                    <span className="text-[10px] text-muted-foreground">{formatFollowers(entry.followers)} seguidores</span>
                  </div>
                  <button
                    onClick={() => toggle(entry.id)}
                    className={cn(
                      "flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold transition-all",
                      isConnected
                        ? "bg-surface-2 text-muted-foreground border border-border hover:border-red-500/50 hover:text-red-400"
                        : "bg-lime/10 text-lime border border-lime/30 hover:bg-lime hover:text-lime-foreground"
                    )}
                    aria-pressed={isConnected}
                    aria-label={isConnected ? `Desconectar de ${entry.name}` : `Conectar con ${entry.name}`}
                  >
                    {isConnected ? (
                      <>
                        <CheckCircle2 className="w-3 h-3" />
                        Conectado
                      </>
                    ) : (
                      <>
                        <UserPlus className="w-3 h-3" />
                        Conectar
                      </>
                    )}
                  </button>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
