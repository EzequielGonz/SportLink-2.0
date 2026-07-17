"use client"

import Link from "next/link"
import { TrendingUp, Star, CheckCircle2 } from "lucide-react"
import { currentUser } from "@/lib/mock-data"
import { formatFollowers } from "@/lib/utils"

export function LeftSidebar() {
  return (
    <aside className="w-64 shrink-0 space-y-3" aria-label="Panel de perfil">
      {/* Profile Card */}
      <div className="rounded-xl border border-border bg-card overflow-hidden">
        {/* Cover */}
        <div className="h-16 relative">
          <img
            src={currentUser.coverImage}
            alt="Portada"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-card/90 to-transparent" />
        </div>

        {/* Avatar + info */}
        <div className="px-4 pb-4 -mt-7 relative">
          <Link href="/profile/mateorios10">
            <div className="w-14 h-14 rounded-full border-2 border-lime overflow-hidden lime-glow mb-2">
              <img
                src={currentUser.avatar}
                alt={currentUser.name}
                className="w-full h-full object-cover"
              />
            </div>
          </Link>
          <div className="flex items-center gap-1.5 mb-0.5">
            <Link href="/profile/mateorios10">
              <h2 className="font-bold text-sm text-foreground hover:text-lime transition-colors">
                {currentUser.name}
              </h2>
            </Link>
            {currentUser.verified && (
              <CheckCircle2 className="w-3.5 h-3.5 text-lime shrink-0" />
            )}
          </div>
          <p className="text-xs text-muted-foreground mb-1">{currentUser.position}</p>
          <div className="flex items-center gap-1 text-[11px] text-muted-foreground">
            <span>{currentUser.nationalityFlag}</span>
            <span>{currentUser.nationality}</span>
            <span>·</span>
            <span className="text-lime font-medium">{currentUser.available ? "Disponible" : "No disponible"}</span>
          </div>
        </div>

        <div className="border-t border-border px-4 py-3 space-y-2">
          <div className="flex justify-between text-xs">
            <span className="text-muted-foreground">Seguidores</span>
            <span className="font-semibold text-foreground">{formatFollowers(currentUser.followers)}</span>
          </div>
          <div className="flex justify-between text-xs">
            <span className="text-muted-foreground">Conexiones</span>
            <span className="font-semibold text-lime">{currentUser.connections}</span>
          </div>
          <div className="flex justify-between text-xs">
            <span className="text-muted-foreground">Rating</span>
            <div className="flex items-center gap-1">
              <Star className="w-3 h-3 text-lime fill-current" />
              <span className="font-semibold text-foreground">{currentUser.stats.rating}</span>
            </div>
          </div>
        </div>

        <div className="border-t border-border px-4 py-3">
          <Link
            href="/profile/mateorios10"
            className="text-xs text-lime font-medium hover:underline flex items-center gap-1.5"
          >
            <TrendingUp className="w-3.5 h-3.5" />
            Ver mi perfil completo
          </Link>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="rounded-xl border border-border bg-card px-4 py-3 space-y-2">
        <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">
          Esta temporada
        </h3>
        {[
          { label: "Partidos", value: currentUser.stats.matches },
          { label: "Goles", value: currentUser.stats.goals },
          { label: "Asistencias", value: currentUser.stats.assists },
        ].map(({ label, value }) => (
          <div key={label} className="flex items-center justify-between">
            <span className="text-xs text-muted-foreground">{label}</span>
            <span className="text-sm font-bold text-foreground">{value}</span>
          </div>
        ))}
      </div>

      {/* Trending Tags */}
      <div className="rounded-xl border border-border bg-card px-4 py-3">
        <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">
          Tendencias
        </h3>
        <div className="space-y-2">
          {["#Fichajes2025", "#Sub20Mundial", "#Eredivisie", "#NuevoTalento", "#SportLink"].map(
            (tag) => (
              <Link
                key={tag}
                href="/explore"
                className="block text-xs text-lime hover:text-foreground transition-colors font-medium"
              >
                {tag}
              </Link>
            )
          )}
        </div>
      </div>
    </aside>
  )
}
