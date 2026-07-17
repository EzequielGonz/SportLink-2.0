"use client"

import { useState, useMemo } from "react"
import Link from "next/link"
import { Search, SlidersHorizontal, X, CheckCircle2, Star, UserPlus, Shield } from "lucide-react"
import { mockPlayers, mockClubs, mockNationalTeams, mockScouts } from "@/lib/mock-data"
import type { Position, AccountType } from "@/lib/mock-data"
import { cn, formatFollowers, getAccountTypeLabel, getAccountTypeBadgeColor } from "@/lib/utils"

const positions: Position[] = [
  "Portero", "Defensa Central", "Lateral Derecho", "Lateral Izquierdo",
  "Mediocampista Defensivo", "Mediocampista Central", "Mediocampista Ofensivo",
  "Extremo Derecho", "Extremo Izquierdo", "Delantero Centro", "Segundo Delantero",
]

const nationalities = Array.from(
  new Set(mockPlayers.map((p) => p.nationality))
).sort()

type EntityType = "all" | "player" | "club" | "national_team" | "scout"

export default function ExplorePage() {
  const [query, setQuery] = useState("")
  const [entityType, setEntityType] = useState<EntityType>("all")
  const [selectedPosition, setSelectedPosition] = useState<Position | "">("")
  const [selectedNationality, setSelectedNationality] = useState("")
  const [availableOnly, setAvailableOnly] = useState(false)
  const [showFilters, setShowFilters] = useState(false)
  const [followed, setFollowed] = useState<string[]>([])

  const allEntities = useMemo(
    () => [
      ...mockPlayers.map((p) => ({ ...p, entityType: "player" as EntityType })),
      ...mockClubs.map((c) => ({ ...c, entityType: "club" as EntityType })),
      ...mockNationalTeams.map((n) => ({ ...n, entityType: "national_team" as EntityType })),
      ...mockScouts.map((s) => ({ ...s, entityType: "scout" as EntityType })),
    ],
    []
  )

  const filtered = useMemo(() => {
    return allEntities.filter((entity) => {
      const q = query.toLowerCase()
      const matchesQuery =
        !q ||
        entity.name.toLowerCase().includes(q) ||
        entity.username.toLowerCase().includes(q) ||
        ("position" in entity && entity.position?.toLowerCase().includes(q)) ||
        ("nationality" in entity && entity.nationality?.toLowerCase().includes(q)) ||
        ("country" in entity && entity.country?.toLowerCase().includes(q))

      const matchesType = entityType === "all" || entity.entityType === entityType

      const matchesPosition =
        !selectedPosition ||
        ("position" in entity && entity.position === selectedPosition)

      const matchesNationality =
        !selectedNationality ||
        ("nationality" in entity && entity.nationality === selectedNationality) ||
        ("country" in entity && entity.country === selectedNationality)

      const matchesAvailable =
        !availableOnly || ("available" in entity ? entity.available : true)

      return matchesQuery && matchesType && matchesPosition && matchesNationality && matchesAvailable
    })
  }, [allEntities, query, entityType, selectedPosition, selectedNationality, availableOnly])

  const hasActiveFilters =
    selectedPosition || selectedNationality || availableOnly || entityType !== "all"

  const clearFilters = () => {
    setSelectedPosition("")
    setSelectedNationality("")
    setAvailableOnly(false)
    setEntityType("all")
  }

  const getEntityHref = (entity: (typeof allEntities)[0]) => {
    if (entity.entityType === "club" || entity.entityType === "national_team") {
      return `/club/${entity.username}`
    }
    return `/profile/${entity.username}`
  }

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="rounded-xl border border-border bg-card px-5 py-5">
        <h1 className="text-2xl font-black text-foreground mb-1">Explorar Talentos</h1>
        <p className="text-sm text-muted-foreground mb-4">
          Descubre jugadores, clubes, selecciones y scouts de todo el mundo
        </p>

        {/* Search bar */}
        <div className="flex gap-2">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar jugadores, clubes, posiciones..."
              className="w-full bg-surface-2 border border-border rounded-xl pl-10 pr-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-lime/50 focus:ring-1 focus:ring-lime/30 transition-all"
              aria-label="Buscar"
            />
            {query && (
              <button
                onClick={() => setQuery("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                aria-label="Limpiar búsqueda"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
          <button
            onClick={() => setShowFilters((p) => !p)}
            className={cn(
              "flex items-center gap-1.5 px-4 py-3 rounded-xl border text-sm font-medium transition-all",
              showFilters || hasActiveFilters
                ? "border-lime bg-lime/10 text-lime"
                : "border-border text-muted-foreground hover:border-lime/50 hover:text-foreground"
            )}
            aria-label="Mostrar filtros"
          >
            <SlidersHorizontal className="w-4 h-4" />
            Filtros
            {hasActiveFilters && (
              <span className="w-4 h-4 rounded-full bg-lime text-lime-foreground text-[10px] font-bold flex items-center justify-center">
                !
              </span>
            )}
          </button>
        </div>

        {/* Filter panel */}
        {showFilters && (
          <div className="mt-4 pt-4 border-t border-border space-y-4">
            {/* Entity type */}
            <div>
              <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">
                Tipo de perfil
              </p>
              <div className="flex flex-wrap gap-2">
                {(["all", "player", "club", "national_team", "scout"] as const).map((type) => (
                  <button
                    key={type}
                    onClick={() => setEntityType(type)}
                    className={cn(
                      "px-3 py-1.5 rounded-full text-xs font-medium border transition-all",
                      entityType === type
                        ? "bg-lime text-lime-foreground border-lime"
                        : "border-border text-muted-foreground hover:border-lime/50 hover:text-foreground"
                    )}
                  >
                    {type === "all" ? "Todos" : getAccountTypeLabel(type)}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Position filter */}
              <div>
                <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">
                  Posición
                </p>
                <select
                  value={selectedPosition}
                  onChange={(e) => setSelectedPosition(e.target.value as Position | "")}
                  className="w-full bg-surface-2 border border-border rounded-xl px-3 py-2 text-sm text-foreground focus:outline-none focus:border-lime/50 transition-all"
                  aria-label="Filtrar por posición"
                >
                  <option value="">Todas las posiciones</option>
                  {positions.map((pos) => (
                    <option key={pos} value={pos}>
                      {pos}
                    </option>
                  ))}
                </select>
              </div>

              {/* Nationality filter */}
              <div>
                <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">
                  Nacionalidad
                </p>
                <select
                  value={selectedNationality}
                  onChange={(e) => setSelectedNationality(e.target.value)}
                  className="w-full bg-surface-2 border border-border rounded-xl px-3 py-2 text-sm text-foreground focus:outline-none focus:border-lime/50 transition-all"
                  aria-label="Filtrar por nacionalidad"
                >
                  <option value="">Todas las nacionalidades</option>
                  {nationalities.map((nat) => (
                    <option key={nat} value={nat}>
                      {nat}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Available toggle */}
            <div className="flex items-center justify-between">
              <label
                htmlFor="available-toggle"
                className="text-sm text-foreground font-medium cursor-pointer"
              >
                Solo jugadores disponibles para fichar
              </label>
              <button
                id="available-toggle"
                role="switch"
                aria-checked={availableOnly}
                onClick={() => setAvailableOnly((p) => !p)}
                className={cn(
                  "w-10 h-5 rounded-full transition-all duration-200 relative",
                  availableOnly ? "bg-lime" : "bg-surface-2 border border-border"
                )}
              >
                <span
                  className={cn(
                    "absolute top-0.5 left-0.5 w-4 h-4 rounded-full transition-all duration-200",
                    availableOnly ? "translate-x-5 bg-lime-foreground" : "bg-muted-foreground"
                  )}
                />
              </button>
            </div>

            {hasActiveFilters && (
              <button
                onClick={clearFilters}
                className="text-xs text-lime hover:underline flex items-center gap-1"
              >
                <X className="w-3 h-3" />
                Limpiar todos los filtros
              </button>
            )}
          </div>
        )}
      </div>

      {/* Results */}
      <div>
        <p className="text-xs text-muted-foreground mb-3 px-1">
          {filtered.length} resultado{filtered.length !== 1 ? "s" : ""}
          {query && <span> para &quot;{query}&quot;</span>}
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {filtered.map((entity) => {
            const isPlayer = entity.entityType === "player"
            const isFollowed = followed.includes(entity.id)
            const href = getEntityHref(entity)

            return (
              <div
                key={entity.id}
                className="rounded-xl border border-border bg-card overflow-hidden hover:border-lime/30 transition-all duration-200 group"
              >
                {/* Mini cover */}
                {"coverImage" in entity && entity.coverImage && (
                  <div className="h-16 relative overflow-hidden">
                    <img
                      src={entity.coverImage}
                      alt=""
                      aria-hidden
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-card/80 to-transparent" />
                  </div>
                )}

                <div className="px-4 pb-4">
                  <div className="flex items-start gap-3 -mt-5 relative mb-2">
                    <Link href={href} className="shrink-0">
                      <div className={cn(
                        "overflow-hidden border-2 border-card group-hover:border-lime transition-colors",
                        isPlayer ? "w-10 h-10 rounded-full" : "w-10 h-10 rounded-lg"
                      )}>
                        <img
                          src={entity.avatar}
                          alt={entity.name}
                          className="w-full h-full object-cover"
                          onError={(e) => {
                            ;(e.target as HTMLImageElement).src = `https://api.dicebear.com/9.x/initials/svg?seed=${entity.name}`
                          }}
                        />
                      </div>
                    </Link>
                    <div className="flex-1 pt-6">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-1.5 min-w-0">
                          <Link href={href}>
                            <span className="text-sm font-bold text-foreground hover:text-lime transition-colors line-clamp-1">
                              {entity.name}
                            </span>
                          </Link>
                          {"verified" in entity && entity.verified && (
                            <CheckCircle2 className="w-3.5 h-3.5 text-lime shrink-0" />
                          )}
                        </div>
                      </div>
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <span
                          className={cn(
                            "text-[10px] font-medium px-1.5 py-0.5 rounded-full",
                            getAccountTypeBadgeColor(entity.entityType)
                          )}
                        >
                          {getAccountTypeLabel(entity.entityType)}
                        </span>
                        {"position" in entity && entity.position && (
                          <span className="text-[11px] text-muted-foreground">{entity.position}</span>
                        )}
                        {"nationality" in entity && entity.nationality && (
                          <span className="text-[11px] text-muted-foreground">
                            {"nationalityFlag" in entity ? entity.nationalityFlag : ""} {entity.nationality}
                          </span>
                        )}
                        {"country" in entity && !("nationality" in entity) && (
                          <span className="text-[11px] text-muted-foreground">
                            {"countryFlag" in entity ? entity.countryFlag : ""} {entity.country}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  {"bio" in entity && entity.bio && (
                    <p className="text-xs text-muted-foreground line-clamp-2 mb-3">{entity.bio}</p>
                  )}

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      {"followers" in entity && (
                        <span className="text-[11px] text-muted-foreground">
                          {formatFollowers(entity.followers)} seguidores
                        </span>
                      )}
                      {"available" in entity && entity.available && (
                        <span className="text-[11px] bg-lime/20 text-lime px-1.5 py-0.5 rounded-full font-medium">
                          Disponible
                        </span>
                      )}
                      {"openPositions" in entity && entity.openPositions.length > 0 && (
                        <span className="text-[11px] bg-blue-500/20 text-blue-400 px-1.5 py-0.5 rounded-full font-medium">
                          {entity.openPositions.length} vacante{entity.openPositions.length > 1 ? "s" : ""}
                        </span>
                      )}
                    </div>

                    <button
                      onClick={() =>
                        setFollowed((prev) =>
                          prev.includes(entity.id)
                            ? prev.filter((id) => id !== entity.id)
                            : [...prev, entity.id]
                        )
                      }
                      className={cn(
                        "flex items-center gap-1 text-[11px] font-semibold px-2.5 py-1 rounded-full border transition-all",
                        isFollowed
                          ? "bg-lime text-lime-foreground border-lime"
                          : "border-lime text-lime hover:bg-lime hover:text-lime-foreground"
                      )}
                      aria-label={isFollowed ? `Dejar de seguir ${entity.name}` : `Seguir ${entity.name}`}
                    >
                      {isFollowed ? (
                        "Siguiendo"
                      ) : (
                        <>
                          <UserPlus className="w-3 h-3" />
                          Seguir
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-16 rounded-xl border border-border bg-card">
            <Search className="w-10 h-10 text-muted-foreground mx-auto mb-3" />
            <p className="text-foreground font-semibold mb-1">Sin resultados</p>
            <p className="text-muted-foreground text-sm">
              Prueba con otros términos o ajusta los filtros
            </p>
          </div>
        )}
      </div>
    </div>
  )
}
