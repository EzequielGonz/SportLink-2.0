"use client"

import { useState } from "react"
import Link from "next/link"
import { useParams } from "next/navigation"
import {
  CheckCircle2,
  UserPlus,
  MessageSquare,
  Share2,
  Star,
  MapPin,
  Activity,
  Briefcase,
  MoreHorizontal,
  TrendingUp,
  Shield,
  Zap,
  Clock,
} from "lucide-react"
import { mockPlayers, mockPosts, currentUser } from "@/lib/mock-data"
import { cn, formatFollowers, formatNumber, formatRelativeTime } from "@/lib/utils"
import { PostCard } from "@/components/feed/post-card"

const statColors = ["text-lime", "text-blue-400", "text-yellow-400", "text-pink-400"]

export default function PlayerProfilePage() {
  const { username } = useParams<{ username: string }>()
  const player = mockPlayers.find((p) => p.username === username) ?? mockPlayers[0]
  const isOwnProfile = player.username === currentUser.username
  const [following, setFollowing] = useState(false)
  const [connected, setConnected] = useState(false)
  const [activeTab, setActiveTab] = useState<"activity" | "stats" | "career">("activity")

  const playerPosts = mockPosts.filter((p) => p.authorUsername === player.username)

  return (
    <div className="space-y-4">
      {/* Cover + Avatar */}
      <div className="rounded-xl border border-border bg-card overflow-hidden">
        <div className="h-40 md:h-52 relative">
          <img
            src={player.coverImage}
            alt="Portada"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-card/80 to-transparent" />
        </div>

        <div className="px-6 pb-6 -mt-12 relative">
          <div className="flex items-end justify-between mb-4">
            <div className="w-20 h-20 md:w-24 md:h-24 rounded-full border-4 border-lime overflow-hidden lime-glow shrink-0">
              <img
                src={player.avatar}
                alt={player.name}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Actions */}
            <div className="flex items-center gap-2 mt-14">
              {!isOwnProfile && (
                <>
                  <button
                    onClick={() => setConnected((p) => !p)}
                    className={cn(
                      "flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-semibold border transition-all duration-150",
                      connected
                        ? "bg-lime text-lime-foreground border-lime"
                        : "border-lime text-lime hover:bg-lime hover:text-lime-foreground"
                    )}
                  >
                    <UserPlus className="w-3.5 h-3.5" />
                    {connected ? "Conectado" : "Conectar"}
                  </button>
                  <button
                    onClick={() => setFollowing((p) => !p)}
                    className={cn(
                      "flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-semibold border transition-all duration-150",
                      following
                        ? "bg-surface-2 text-foreground border-border"
                        : "border-border text-muted-foreground hover:border-lime/50 hover:text-foreground"
                    )}
                  >
                    {following ? "Siguiendo" : "Seguir"}
                  </button>
                  <Link
                    href="/messages"
                    className="flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-semibold border border-border text-muted-foreground hover:border-lime/50 hover:text-foreground transition-all"
                  >
                    <MessageSquare className="w-3.5 h-3.5" />
                    Mensaje
                  </Link>
                </>
              )}
              {isOwnProfile && (
                <Link
                  href="/settings"
                  className="flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-semibold border border-border text-muted-foreground hover:border-lime/50 hover:text-foreground transition-all"
                >
                  Editar perfil
                </Link>
              )}
              <button className="p-2 rounded-full border border-border text-muted-foreground hover:text-foreground hover:border-lime/50 transition-all">
                <MoreHorizontal className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Name + basic info */}
          <div className="space-y-2">
            <div className="flex items-center gap-2 flex-wrap">
              <h1 className="text-2xl font-black text-foreground">{player.name}</h1>
              {player.verified && <CheckCircle2 className="w-5 h-5 text-lime" />}
              <span
                className={cn(
                  "text-xs font-medium px-2 py-0.5 rounded-full",
                  player.available ? "bg-lime/20 text-lime" : "bg-muted text-muted-foreground"
                )}
              >
                {player.available ? "Disponible para fichar" : "No disponible"}
              </span>
            </div>

            <p className="text-base font-semibold text-muted-foreground">{player.position}</p>

            <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
              <span className="flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5" />
                {player.nationalityFlag} {player.nationality}
              </span>
              {player.currentClub && (
                <span className="flex items-center gap-1">
                  <Shield className="w-3.5 h-3.5" />
                  {player.currentClub}
                </span>
              )}
              <span className="flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" />
                {player.age} años
              </span>
            </div>

            <p className="text-sm text-foreground/80 leading-relaxed max-w-2xl">{player.bio}</p>

            {/* Follow stats */}
            <div className="flex items-center gap-5 pt-1">
              {[
                { label: "Seguidores", value: formatFollowers(player.followers) },
                { label: "Siguiendo", value: formatFollowers(player.following) },
                { label: "Conexiones", value: player.connections },
              ].map(({ label, value }) => (
                <div key={label}>
                  <span className="font-bold text-foreground">{value}</span>
                  <span className="text-muted-foreground text-sm"> {label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Left col: physical + skills */}
        <div className="space-y-4">
          {/* Physical */}
          <div className="rounded-xl border border-border bg-card px-4 py-4">
            <h2 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3 flex items-center gap-2">
              <Activity className="w-3.5 h-3.5" />
              Datos físicos
            </h2>
            <div className="space-y-2">
              {[
                { label: "Altura", value: `${player.height} cm` },
                { label: "Peso", value: `${player.weight} kg` },
                { label: "Pie dominante", value: player.preferredFoot },
                { label: "Posición", value: player.position },
              ].map(({ label, value }) => (
                <div key={label} className="flex justify-between items-center">
                  <span className="text-xs text-muted-foreground">{label}</span>
                  <span className="text-xs font-semibold text-foreground">{value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Skills */}
          <div className="rounded-xl border border-border bg-card px-4 py-4">
            <h2 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3 flex items-center gap-2">
              <Zap className="w-3.5 h-3.5" />
              Habilidades
            </h2>
            <div className="flex flex-wrap gap-2">
              {player.skills.map((skill) => (
                <span
                  key={skill}
                  className="text-xs bg-lime/15 text-lime border border-lime/20 rounded-full px-2.5 py-1 font-medium"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* Rating */}
          <div className="rounded-xl border border-border bg-card px-4 py-4">
            <h2 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3 flex items-center gap-2">
              <Star className="w-3.5 h-3.5" />
              Rating SportLink
            </h2>
            <div className="flex items-center gap-3">
              <div className="text-4xl font-black text-lime lime-text-glow">{player.stats.rating}</div>
              <div className="flex-1">
                <div className="h-2 bg-surface-2 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-lime rounded-full transition-all"
                    style={{ width: `${(player.stats.rating / 10) * 100}%` }}
                  />
                </div>
                <p className="text-[11px] text-muted-foreground mt-1">Basado en {player.stats.matches} partidos</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right col: stats + tabs */}
        <div className="lg:col-span-2 space-y-4">
          {/* Season Stats */}
          <div className="rounded-xl border border-border bg-card px-4 py-4">
            <h2 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-4 flex items-center gap-2">
              <TrendingUp className="w-3.5 h-3.5" />
              Estadísticas de temporada
            </h2>
            <div className="grid grid-cols-3 gap-3">
              {[
                { label: "Partidos", value: player.stats.matches },
                { label: "Goles", value: player.stats.goals },
                { label: "Asistencias", value: player.stats.assists },
                { label: "Amarillas", value: player.stats.yellowCards },
                { label: "Rojas", value: player.stats.redCards },
                { label: "Rating", value: player.stats.rating },
              ].map(({ label, value }, i) => (
                <div
                  key={label}
                  className="rounded-lg bg-surface-2 p-3 text-center"
                >
                  <p className={cn("text-2xl font-black", statColors[i % statColors.length])}>{value}</p>
                  <p className="text-[11px] text-muted-foreground mt-0.5">{label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Tabs: Activity / Career */}
          <div className="rounded-xl border border-border bg-card overflow-hidden">
            <div className="flex border-b border-border">
              {(["activity", "stats", "career"] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={cn(
                    "flex-1 py-3 text-xs font-semibold uppercase tracking-wider transition-all",
                    activeTab === tab
                      ? "text-lime border-b-2 border-lime bg-lime/5"
                      : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  {tab === "activity" ? "Actividad" : tab === "stats" ? "Detalles" : "Carrera"}
                </button>
              ))}
            </div>

            <div className="p-4">
              {activeTab === "activity" && (
                <div className="space-y-3">
                  {playerPosts.length > 0 ? (
                    playerPosts.map((post) => <PostCard key={post.id} post={post} />)
                  ) : (
                    <p className="text-center text-muted-foreground text-sm py-8">
                      Este jugador aún no tiene publicaciones.
                    </p>
                  )}
                </div>
              )}

              {activeTab === "career" && (
                <div className="space-y-3">
                  {player.careerHistory.map((entry, i) => (
                    <div key={i} className="flex items-start gap-4 p-3 rounded-lg bg-surface-2">
                      <div className="w-8 h-8 rounded-full bg-surface flex items-center justify-center border border-border shrink-0">
                        <Shield className="w-4 h-4 text-muted-foreground" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <p className="text-sm font-semibold text-foreground">{entry.club}</p>
                          <span className="text-[11px] text-muted-foreground">{entry.period}</span>
                        </div>
                        <p className="text-xs text-muted-foreground">
                          {entry.matches} partidos · {entry.goals} goles
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {activeTab === "stats" && (
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-3">
                    {[
                      { label: "Nacionalidad", value: `${player.nationalityFlag} ${player.nationality}` },
                      { label: "Edad", value: `${player.age} años` },
                      { label: "Altura", value: `${player.height} cm` },
                      { label: "Peso", value: `${player.weight} kg` },
                      { label: "Pie", value: player.preferredFoot },
                      { label: "Estado", value: player.available ? "Disponible" : "Contratado" },
                    ].map(({ label, value }) => (
                      <div key={label} className="p-3 rounded-lg bg-surface-2">
                        <p className="text-[11px] text-muted-foreground">{label}</p>
                        <p className="text-sm font-semibold text-foreground mt-0.5">{value}</p>
                      </div>
                    ))}
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground uppercase tracking-wider mb-2">Habilidades destacadas</p>
                    <div className="flex flex-wrap gap-2">
                      {player.skills.map((s) => (
                        <span key={s} className="text-xs bg-lime/15 text-lime border border-lime/20 rounded-full px-2.5 py-1">
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
