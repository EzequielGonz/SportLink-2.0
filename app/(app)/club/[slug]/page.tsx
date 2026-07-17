"use client"

import { useState } from "react"
import Link from "next/link"
import { useParams } from "next/navigation"
import {
  CheckCircle2,
  UserPlus,
  Share2,
  MapPin,
  Trophy,
  Users,
  Briefcase,
  MoreHorizontal,
  Calendar,
  Building2,
  ChevronRight,
} from "lucide-react"
import { mockClubs, mockNationalTeams, mockPlayers, mockPosts, mockJobOffers } from "@/lib/mock-data"
import { cn, formatFollowers, formatRelativeTime } from "@/lib/utils"
import { PostCard } from "@/components/feed/post-card"

export default function ClubProfilePage() {
  const { slug } = useParams<{ slug: string }>()
  const allOrgs = [...mockClubs, ...mockNationalTeams]
  const club = allOrgs.find((c) => c.username === slug) ?? mockClubs[0]
  const [following, setFollowing] = useState(false)
  const [activeTab, setActiveTab] = useState<"posts" | "squad" | "jobs">("posts")

  const clubPosts = mockPosts.filter((p) => p.authorUsername === club.username)
  const squadPlayers = mockPlayers.filter((p) => club.squad.includes(p.id))
  const clubOffers = mockJobOffers.filter((j) => j.clubId === club.id)

  return (
    <div className="space-y-4">
      {/* Cover + Logo */}
      <div className="rounded-xl border border-border bg-card overflow-hidden">
        <div className="h-40 md:h-52 relative">
          <img
            src={club.coverImage}
            alt={`Portada de ${club.name}`}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-card/80 to-transparent" />
          {club.type === "national_team" && (
            <div className="absolute top-4 right-4 bg-yellow-500/20 border border-yellow-500/30 text-yellow-400 text-xs font-bold px-2.5 py-1 rounded-full">
              Selección Nacional
            </div>
          )}
        </div>

        <div className="px-6 pb-6 -mt-12 relative">
          <div className="flex items-end justify-between mb-4">
            <div className="w-20 h-20 md:w-24 md:h-24 rounded-xl border-2 border-border bg-surface flex items-center justify-center overflow-hidden lime-glow shrink-0">
              <img
                src={club.avatar}
                alt={club.name}
                className="w-14 h-14 object-contain"
                onError={(e) => {
                  ;(e.target as HTMLImageElement).style.display = "none"
                }}
              />
            </div>

            <div className="flex items-center gap-2 mt-14">
              <button
                onClick={() => setFollowing((p) => !p)}
                className={cn(
                  "flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-semibold border transition-all duration-150",
                  following
                    ? "bg-lime text-lime-foreground border-lime"
                    : "border-lime text-lime hover:bg-lime hover:text-lime-foreground"
                )}
              >
                <UserPlus className="w-3.5 h-3.5" />
                {following ? "Siguiendo" : "Seguir"}
              </button>
              <button className="p-2 rounded-full border border-border text-muted-foreground hover:text-foreground hover:border-lime/50 transition-all">
                <MoreHorizontal className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex items-center gap-2 flex-wrap">
              <h1 className="text-2xl font-black text-foreground">{club.name}</h1>
              {club.verified && <CheckCircle2 className="w-5 h-5 text-lime" />}
            </div>

            {club.league && (
              <p className="text-sm font-semibold text-muted-foreground">{club.league}</p>
            )}

            <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
              <span className="flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5" />
                {club.countryFlag} {club.country}
              </span>
              <span className="flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5" />
                Fundado en {club.founded}
              </span>
              {club.stadium && (
                <span className="flex items-center gap-1">
                  <Building2 className="w-3.5 h-3.5" />
                  {club.stadium}
                </span>
              )}
              {club.trophies !== undefined && (
                <span className="flex items-center gap-1">
                  <Trophy className="w-3.5 h-3.5 text-yellow-400" />
                  {club.trophies} títulos
                </span>
              )}
            </div>

            <p className="text-sm text-foreground/80 leading-relaxed max-w-2xl">{club.bio}</p>

            <div className="flex items-center gap-5 pt-1">
              <div>
                <span className="font-bold text-foreground">{formatFollowers(club.followers)}</span>
                <span className="text-muted-foreground text-sm"> seguidores</span>
              </div>
              <div>
                <span className="font-bold text-lime">{club.openPositions.length}</span>
                <span className="text-muted-foreground text-sm"> vacantes abiertas</span>
              </div>
              <div>
                <span className="font-bold text-foreground">{squadPlayers.length}</span>
                <span className="text-muted-foreground text-sm"> en plantilla</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="rounded-xl border border-border bg-card overflow-hidden">
        <div className="flex border-b border-border">
          {(["posts", "squad", "jobs"] as const).map((tab) => (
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
              {tab === "posts" ? "Publicaciones" : tab === "squad" ? `Plantilla (${squadPlayers.length})` : `Vacantes (${clubOffers.length})`}
            </button>
          ))}
        </div>

        <div className="p-4">
          {/* Posts */}
          {activeTab === "posts" && (
            <div className="space-y-3">
              {clubPosts.length > 0 ? (
                clubPosts.map((post) => <PostCard key={post.id} post={post} />)
              ) : (
                <p className="text-center text-muted-foreground text-sm py-8">
                  Este club aún no tiene publicaciones.
                </p>
              )}
            </div>
          )}

          {/* Squad */}
          {activeTab === "squad" && (
            <div className="space-y-2">
              {squadPlayers.length > 0 ? (
                squadPlayers.map((player) => (
                  <Link
                    key={player.id}
                    href={`/profile/${player.username}`}
                    className="flex items-center gap-4 p-3 rounded-lg bg-surface-2 hover:bg-surface-2/80 transition-colors group"
                  >
                    <div className="w-10 h-10 rounded-full overflow-hidden border border-border group-hover:border-lime transition-colors">
                      <img src={player.avatar} alt={player.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-1.5">
                        <p className="text-sm font-semibold text-foreground group-hover:text-lime transition-colors">
                          {player.name}
                        </p>
                        {player.verified && <CheckCircle2 className="w-3 h-3 text-lime" />}
                      </div>
                      <p className="text-xs text-muted-foreground">{player.position} · {player.nationalityFlag} {player.nationality}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-bold text-lime">{player.stats.goals}</p>
                      <p className="text-[11px] text-muted-foreground">goles</p>
                    </div>
                    <ChevronRight className="w-4 h-4 text-muted-foreground" />
                  </Link>
                ))
              ) : (
                <p className="text-center text-muted-foreground text-sm py-8">
                  No hay jugadores en la plantilla actualmente.
                </p>
              )}
            </div>
          )}

          {/* Job offers */}
          {activeTab === "jobs" && (
            <div className="space-y-3">
              {clubOffers.length > 0 ? (
                clubOffers.map((offer) => (
                  <div key={offer.id} className="p-4 rounded-xl bg-surface-2 border border-border hover:border-lime/30 transition-colors">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="text-sm font-semibold text-foreground">{offer.title}</h3>
                          {offer.urgent && (
                            <span className="text-[10px] bg-lime/20 text-lime px-1.5 py-0.5 rounded-full font-medium">
                              Urgente
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-muted-foreground">{offer.position} · {offer.contract}</p>
                      </div>
                      {offer.salary && (
                        <span className="text-xs font-semibold text-lime">{offer.salary}</span>
                      )}
                    </div>
                    <p className="text-xs text-muted-foreground line-clamp-2 mb-3">{offer.description}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] text-muted-foreground">
                        {offer.applicants} postulantes · {formatRelativeTime(offer.postedAt)}
                      </span>
                      <Link
                        href="/jobs"
                        className="text-xs font-semibold text-lime hover:underline flex items-center gap-1"
                      >
                        Postularme <ChevronRight className="w-3 h-3" />
                      </Link>
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-center text-muted-foreground text-sm py-8">
                  No hay vacantes abiertas actualmente.
                </p>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
