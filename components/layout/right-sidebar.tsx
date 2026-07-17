"use client"

import Link from "next/link"
import { UserPlus, CheckCircle2, Briefcase, Clock } from "lucide-react"
import { mockPlayers, mockClubs, mockJobOffers } from "@/lib/mock-data"
import { formatFollowers, formatRelativeTime } from "@/lib/utils"
import { useState } from "react"

export function RightSidebar() {
  const suggestedPlayers = mockPlayers.slice(1, 4)
  const latestOffers = mockJobOffers.slice(0, 3)
  const [followed, setFollowed] = useState<string[]>([])

  return (
    <aside className="w-72 shrink-0 space-y-3" aria-label="Panel derecho">
      {/* Suggested connections */}
      <div className="rounded-xl border border-border bg-card px-4 py-3">
        <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">
          Personas que quizás conozcas
        </h3>
        <div className="space-y-3">
          {suggestedPlayers.map((player) => (
            <div key={player.id} className="flex items-center gap-3">
              <Link href={`/profile/${player.username}`} className="shrink-0">
                <div className="w-9 h-9 rounded-full overflow-hidden border border-border hover:border-lime transition-colors">
                  <img src={player.avatar} alt={player.name} className="w-full h-full object-cover" />
                </div>
              </Link>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-1">
                  <Link href={`/profile/${player.username}`}>
                    <span className="text-xs font-semibold text-foreground hover:text-lime transition-colors truncate block">
                      {player.name}
                    </span>
                  </Link>
                  {player.verified && <CheckCircle2 className="w-3 h-3 text-lime shrink-0" />}
                </div>
                <p className="text-[11px] text-muted-foreground truncate">
                  {player.position} · {player.nationalityFlag} {player.nationality}
                </p>
                <p className="text-[11px] text-muted-foreground">
                  {formatFollowers(player.followers)} seguidores
                </p>
              </div>
              <button
                onClick={() =>
                  setFollowed((prev) =>
                    prev.includes(player.id)
                      ? prev.filter((id) => id !== player.id)
                      : [...prev, player.id]
                  )
                }
                className={`shrink-0 text-[11px] font-semibold px-2.5 py-1 rounded-full border transition-all duration-150 ${
                  followed.includes(player.id)
                    ? "bg-lime text-lime-foreground border-lime"
                    : "border-lime text-lime hover:bg-lime hover:text-lime-foreground"
                }`}
                aria-label={followed.includes(player.id) ? `Dejar de seguir a ${player.name}` : `Seguir a ${player.name}`}
              >
                {followed.includes(player.id) ? "Siguiendo" : <span className="flex items-center gap-0.5"><UserPlus className="w-3 h-3" /> Seguir</span>}
              </button>
            </div>
          ))}
        </div>
        <Link
          href="/explore"
          className="block text-center text-xs text-lime font-medium hover:underline mt-3 pt-3 border-t border-border"
        >
          Ver más sugerencias
        </Link>
      </div>

      {/* Latest Job Offers */}
      <div className="rounded-xl border border-border bg-card px-4 py-3">
        <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">
          Oportunidades recientes
        </h3>
        <div className="space-y-3">
          {latestOffers.map((offer) => (
            <Link key={offer.id} href="/jobs" className="flex items-start gap-3 group">
              <div className="w-8 h-8 rounded-md overflow-hidden bg-surface-2 border border-border shrink-0 flex items-center justify-center">
                <img
                  src={offer.clubAvatar}
                  alt={offer.clubName}
                  className="w-6 h-6 object-contain"
                  onError={(e) => {
                    ;(e.target as HTMLImageElement).style.display = "none"
                  }}
                />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-semibold text-foreground group-hover:text-lime transition-colors line-clamp-1">
                  {offer.position}
                </p>
                <p className="text-[11px] text-muted-foreground truncate">{offer.clubName}</p>
                <div className="flex items-center gap-1.5 mt-0.5">
                  <Clock className="w-2.5 h-2.5 text-muted-foreground" />
                  <span className="text-[10px] text-muted-foreground">
                    {formatRelativeTime(offer.postedAt)}
                  </span>
                  {offer.urgent && (
                    <span className="text-[10px] bg-lime/20 text-lime px-1.5 py-0.5 rounded-full font-medium">
                      Urgente
                    </span>
                  )}
                </div>
              </div>
            </Link>
          ))}
        </div>
        <Link
          href="/jobs"
          className="flex items-center justify-center gap-1.5 text-xs text-lime font-medium hover:underline mt-3 pt-3 border-t border-border"
        >
          <Briefcase className="w-3.5 h-3.5" />
          Ver todos los fichajes
        </Link>
      </div>

      {/* Footer links */}
      <div className="px-1">
        <div className="flex flex-wrap gap-x-3 gap-y-1.5">
          {["Acerca de", "Privacidad", "Términos", "Ayuda", "Idioma"].map((item) => (
            <button key={item} className="text-[11px] text-muted-foreground hover:text-foreground transition-colors">
              {item}
            </button>
          ))}
        </div>
        <p className="text-[10px] text-muted-foreground mt-2">SportLink © 2025</p>
      </div>
    </aside>
  )
}
