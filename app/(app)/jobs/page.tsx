"use client"

import { useState } from "react"
import Link from "next/link"
import {
  Briefcase, MapPin, Clock, Users, CheckCircle2, X, Send, Loader2, Filter, ChevronRight, Trophy, Zap
} from "lucide-react"
import { mockJobOffers } from "@/lib/mock-data"
import type { JobOffer } from "@/lib/mock-data"
import { cn, formatRelativeTime } from "@/lib/utils"

const typeLabels: Record<JobOffer["type"], string> = {
  offer: "Oferta",
  trial: "Prueba",
  loan: "Préstamo",
}

const typeColors: Record<JobOffer["type"], string> = {
  offer: "bg-lime/20 text-lime",
  trial: "bg-blue-500/20 text-blue-400",
  loan: "bg-yellow-500/20 text-yellow-400",
}

export default function JobsPage() {
  const [selectedOffer, setSelectedOffer] = useState<JobOffer | null>(null)
  const [appliedIds, setAppliedIds] = useState<string[]>([])
  const [applying, setApplying] = useState(false)
  const [applySuccess, setApplySuccess] = useState(false)
  const [filterType, setFilterType] = useState<"all" | JobOffer["type"]>("all")
  const [filterUrgent, setFilterUrgent] = useState(false)

  const filtered = mockJobOffers.filter((o) => {
    const matchesType = filterType === "all" || o.type === filterType
    const matchesUrgent = !filterUrgent || o.urgent
    return matchesType && matchesUrgent
  })

  const handleApply = async () => {
    if (!selectedOffer) return
    setApplying(true)
    await new Promise((r) => setTimeout(r, 1500))
    setApplying(false)
    setApplySuccess(true)
    setAppliedIds((p) => [...p, selectedOffer.id])
    setTimeout(() => {
      setApplySuccess(false)
      setSelectedOffer(null)
    }, 2000)
  }

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="rounded-xl border border-border bg-card px-5 py-5">
        <div className="flex items-center gap-3 mb-1">
          <div className="w-9 h-9 rounded-lg bg-lime/15 flex items-center justify-center">
            <Zap className="w-5 h-5 text-lime" />
          </div>
          <div>
            <h1 className="text-2xl font-black text-foreground">Fichajes & Oportunidades</h1>
            <p className="text-sm text-muted-foreground">
              Ofertas reales de clubes y selecciones. Postúlate directamente desde SportLink.
            </p>
          </div>
        </div>

        {/* Filters */}
        <div className="flex items-center gap-2 mt-4 flex-wrap">
          <span className="text-xs text-muted-foreground flex items-center gap-1">
            <Filter className="w-3.5 h-3.5" /> Filtrar:
          </span>
          {(["all", "offer", "trial", "loan"] as const).map((type) => (
            <button
              key={type}
              onClick={() => setFilterType(type)}
              className={cn(
                "px-3 py-1.5 rounded-full text-xs font-medium border transition-all",
                filterType === type
                  ? "bg-lime text-lime-foreground border-lime"
                  : "border-border text-muted-foreground hover:border-lime/50 hover:text-foreground"
              )}
            >
              {type === "all" ? "Todas" : typeLabels[type]}
            </button>
          ))}
          <button
            onClick={() => setFilterUrgent((p) => !p)}
            className={cn(
              "px-3 py-1.5 rounded-full text-xs font-medium border transition-all",
              filterUrgent
                ? "bg-yellow-500/20 text-yellow-400 border-yellow-500/30"
                : "border-border text-muted-foreground hover:border-lime/50 hover:text-foreground"
            )}
          >
            Solo urgentes
          </button>
          <span className="ml-auto text-xs text-muted-foreground">
            {filtered.length} oportunidad{filtered.length !== 1 ? "es" : ""}
          </span>
        </div>
      </div>

      {/* Job listings */}
      <div className="space-y-3">
        {filtered.map((offer) => {
          const isApplied = appliedIds.includes(offer.id)
          return (
            <article
              key={offer.id}
              className={cn(
                "rounded-xl border bg-card overflow-hidden transition-all duration-200 hover:border-lime/30",
                offer.urgent ? "border-yellow-500/20" : "border-border"
              )}
            >
              <div className="p-5">
                <div className="flex items-start gap-4">
                  {/* Club avatar */}
                  <Link href={`/club/${offer.clubId}`} className="shrink-0">
                    <div className="w-12 h-12 rounded-xl border border-border bg-surface flex items-center justify-center overflow-hidden hover:border-lime transition-colors">
                      <img
                        src={offer.clubAvatar}
                        alt={offer.clubName}
                        className="w-9 h-9 object-contain"
                        onError={(e) => {
                          ;(e.target as HTMLImageElement).style.display = "none"
                        }}
                      />
                    </div>
                  </Link>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2 mb-1">
                      <div className="min-w-0">
                        <div className="flex items-center gap-2 flex-wrap mb-0.5">
                          <h2 className="text-base font-bold text-foreground line-clamp-1">{offer.title}</h2>
                          {offer.urgent && (
                            <span className="text-[10px] bg-yellow-500/20 text-yellow-400 border border-yellow-500/30 px-1.5 py-0.5 rounded-full font-bold shrink-0">
                              URGENTE
                            </span>
                          )}
                          <span className={cn("text-[10px] px-1.5 py-0.5 rounded-full font-medium shrink-0", typeColors[offer.type])}>
                            {typeLabels[offer.type]}
                          </span>
                        </div>
                        <p className="text-sm text-muted-foreground">
                          {offer.clubName} · {offer.clubCountry}
                        </p>
                      </div>
                      {offer.salary && (
                        <div className="shrink-0 text-right">
                          <p className="text-sm font-bold text-lime">{offer.salary}</p>
                          <p className="text-[11px] text-muted-foreground">{offer.contract}</p>
                        </div>
                      )}
                    </div>

                    <div className="flex items-center gap-3 text-[11px] text-muted-foreground mb-3">
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3 h-3" />
                        {offer.location}
                      </span>
                      <span className="flex items-center gap-1">
                        <Users className="w-3 h-3" />
                        {offer.applicants} postulantes
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {formatRelativeTime(offer.postedAt)}
                      </span>
                    </div>

                    <p className="text-xs text-foreground/70 line-clamp-2 mb-3">{offer.description}</p>

                    {/* Requirements */}
                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {offer.requirements.slice(0, 3).map((req) => (
                        <span key={req} className="text-[11px] bg-surface-2 text-muted-foreground border border-border rounded-full px-2 py-0.5">
                          {req}
                        </span>
                      ))}
                      {offer.requirements.length > 3 && (
                        <span className="text-[11px] text-muted-foreground">+{offer.requirements.length - 3} más</span>
                      )}
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => !isApplied && setSelectedOffer(offer)}
                        disabled={isApplied}
                        className={cn(
                          "flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-bold transition-all duration-200",
                          isApplied
                            ? "bg-surface-2 text-muted-foreground border border-border cursor-default"
                            : "bg-lime text-lime-foreground hover:bg-lime/90 lime-glow"
                        )}
                      >
                        {isApplied ? (
                          <>
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            Postulado
                          </>
                        ) : (
                          <>
                            <Send className="w-3.5 h-3.5" />
                            Postularme
                          </>
                        )}
                      </button>
                      <button
                        onClick={() => setSelectedOffer(offer)}
                        className="px-4 py-2 rounded-full text-sm font-medium border border-border text-muted-foreground hover:border-lime/50 hover:text-foreground transition-all flex items-center gap-1"
                      >
                        Ver detalles
                        <ChevronRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </article>
          )
        })}
      </div>

      {/* Modal */}
      {selectedOffer && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
          onClick={(e) => e.target === e.currentTarget && setSelectedOffer(null)}
          role="dialog"
          aria-modal
          aria-label={`Detalles de ${selectedOffer.title}`}
        >
          <div className="w-full max-w-lg bg-card border border-border rounded-2xl overflow-hidden shadow-2xl">
            {/* Modal header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-border">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg border border-border bg-surface flex items-center justify-center overflow-hidden">
                  <img
                    src={selectedOffer.clubAvatar}
                    alt={selectedOffer.clubName}
                    className="w-7 h-7 object-contain"
                    onError={(e) => { (e.target as HTMLImageElement).style.display = "none" }}
                  />
                </div>
                <div>
                  <p className="text-sm font-bold text-foreground">{selectedOffer.clubName}</p>
                  <p className="text-xs text-muted-foreground">{selectedOffer.clubCountry}</p>
                </div>
              </div>
              <button
                onClick={() => { setSelectedOffer(null); setApplySuccess(false) }}
                className="p-1.5 rounded-lg hover:bg-surface-2 text-muted-foreground hover:text-foreground transition-colors"
                aria-label="Cerrar"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="px-6 py-5 space-y-4 max-h-[70vh] overflow-y-auto">
              {/* Title + type */}
              <div>
                <div className="flex items-center gap-2 flex-wrap mb-1">
                  <h2 className="text-xl font-black text-foreground">{selectedOffer.title}</h2>
                  <span className={cn("text-[10px] px-1.5 py-0.5 rounded-full font-medium", typeColors[selectedOffer.type])}>
                    {typeLabels[selectedOffer.type]}
                  </span>
                  {selectedOffer.urgent && (
                    <span className="text-[10px] bg-yellow-500/20 text-yellow-400 border border-yellow-500/30 px-1.5 py-0.5 rounded-full font-bold">
                      URGENTE
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-3 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1"><MapPin className="w-3 h-3" />{selectedOffer.location}</span>
                  <span className="flex items-center gap-1"><Briefcase className="w-3 h-3" />{selectedOffer.contract}</span>
                  <span className="flex items-center gap-1"><Users className="w-3 h-3" />{selectedOffer.applicants} postulantes</span>
                </div>
              </div>

              {/* Salary */}
              {selectedOffer.salary && (
                <div className="rounded-xl bg-lime/10 border border-lime/20 px-4 py-3">
                  <p className="text-xs text-muted-foreground">Salario ofrecido</p>
                  <p className="text-lg font-black text-lime">{selectedOffer.salary}</p>
                </div>
              )}

              {/* Description */}
              <div>
                <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">Descripción</h3>
                <p className="text-sm text-foreground/80 leading-relaxed">{selectedOffer.description}</p>
              </div>

              {/* Requirements */}
              <div>
                <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">Requisitos</h3>
                <ul className="space-y-1.5">
                  {selectedOffer.requirements.map((req) => (
                    <li key={req} className="flex items-center gap-2 text-sm text-foreground/80">
                      <CheckCircle2 className="w-3.5 h-3.5 text-lime shrink-0" />
                      {req}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Apply button */}
              <div className="pt-2">
                {applySuccess ? (
                  <div className="flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-lime/20 border border-lime/30 text-lime font-bold text-sm">
                    <CheckCircle2 className="w-4 h-4" />
                    ¡Postulación enviada con éxito!
                  </div>
                ) : (
                  <button
                    onClick={handleApply}
                    disabled={applying || appliedIds.includes(selectedOffer.id)}
                    className="flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-lime text-lime-foreground font-bold text-sm hover:bg-lime/90 disabled:opacity-60 disabled:cursor-not-allowed transition-all lime-glow"
                  >
                    {applying ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : appliedIds.includes(selectedOffer.id) ? (
                      <>
                        <CheckCircle2 className="w-4 h-4" />
                        Ya te has postulado
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        Enviar postulación
                      </>
                    )}
                  </button>
                )}
                <p className="text-[11px] text-muted-foreground text-center mt-2">
                  Tu perfil SportLink será enviado directamente al club
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
