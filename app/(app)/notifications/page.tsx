"use client"

import { useState } from "react"
import Link from "next/link"
import {
  Heart,
  MessageCircle,
  UserPlus,
  Briefcase,
  Users,
  AtSign,
  RefreshCw,
  Bell,
  CheckCheck,
} from "lucide-react"
import { mockNotifications } from "@/lib/mock-data"
import type { Notification } from "@/lib/mock-data"
import { cn, formatRelativeTime } from "@/lib/utils"

const iconMap: Record<Notification["type"], React.ElementType> = {
  like: Heart,
  comment: MessageCircle,
  follow: UserPlus,
  job_offer: Briefcase,
  connection: Users,
  mention: AtSign,
  transfer: RefreshCw,
}

const colorMap: Record<Notification["type"], string> = {
  like: "bg-red-500/15 text-red-400",
  comment: "bg-blue-500/15 text-blue-400",
  follow: "bg-purple-500/15 text-purple-400",
  job_offer: "bg-lime/15 text-lime",
  connection: "bg-emerald-500/15 text-emerald-400",
  mention: "bg-yellow-500/15 text-yellow-400",
  transfer: "bg-orange-500/15 text-orange-400",
}

const typeLabel: Record<Notification["type"], string> = {
  like: "Me gusta",
  comment: "Comentario",
  follow: "Seguidor",
  job_offer: "Oferta",
  connection: "Conexión",
  mention: "Mención",
  transfer: "Fichaje",
}

const filterOptions = [
  { key: "all", label: "Todas" },
  { key: "job_offer", label: "Fichajes" },
  { key: "follow", label: "Seguidores" },
  { key: "like", label: "Me gustas" },
  { key: "connection", label: "Conexiones" },
] as const

type FilterKey = (typeof filterOptions)[number]["key"]

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState(mockNotifications)
  const [filter, setFilter] = useState<FilterKey>("all")

  const unreadCount = notifications.filter((n) => !n.read).length

  const filtered = notifications.filter((n) => {
    if (filter === "all") return true
    return n.type === filter
  })

  const markAllRead = () => setNotifications((prev) => prev.map((n) => ({ ...n, read: true })))

  const markRead = (id: string) =>
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)))

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="rounded-xl border border-border bg-card px-5 py-5">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-2xl font-black text-foreground">Notificaciones</h1>
            {unreadCount > 0 ? (
              <p className="text-sm text-muted-foreground mt-0.5">
                <span className="text-lime font-semibold">{unreadCount}</span> sin leer
              </p>
            ) : (
              <p className="text-sm text-muted-foreground mt-0.5">Todo al día</p>
            )}
          </div>
          {unreadCount > 0 && (
            <button
              onClick={markAllRead}
              className="flex items-center gap-1.5 text-xs text-lime hover:text-foreground transition-colors font-medium px-3 py-1.5 rounded-lg border border-lime/30 hover:border-lime"
              aria-label="Marcar todas como leídas"
            >
              <CheckCheck className="w-3.5 h-3.5" />
              Marcar todo leído
            </button>
          )}
        </div>

        {/* Filter tabs */}
        <div className="flex items-center gap-2 flex-wrap" role="tablist" aria-label="Filtrar notificaciones">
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

      {/* Notification list */}
      <div className="rounded-xl border border-border bg-card overflow-hidden">
        {filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 gap-4">
            <div className="w-14 h-14 rounded-full bg-surface-2 flex items-center justify-center">
              <Bell className="w-7 h-7 text-muted-foreground/40" />
            </div>
            <p className="text-sm text-muted-foreground">No hay notificaciones en esta categoría</p>
          </div>
        ) : (
          <ul>
            {filtered.map((notif, idx) => {
              const Icon = iconMap[notif.type]
              const colorClass = colorMap[notif.type]
              const isLast = idx === filtered.length - 1
              return (
                <li key={notif.id}>
                  <Link
                    href={notif.link ?? "/feed"}
                    onClick={() => markRead(notif.id)}
                    className={cn(
                      "flex items-start gap-4 px-5 py-4 transition-colors",
                      notif.read ? "hover:bg-surface-2/50" : "bg-lime/[0.03] hover:bg-lime/[0.06]",
                      !isLast && "border-b border-border"
                    )}
                    aria-label={`Notificación: ${notif.actorName} ${notif.content}`}
                  >
                    {/* Type icon */}
                    <div className={cn("w-9 h-9 rounded-full flex items-center justify-center shrink-0 mt-0.5", colorClass)}>
                      <Icon className="w-4 h-4" />
                    </div>

                    {/* Actor avatar */}
                    <div className="relative shrink-0">
                      <div className="w-11 h-11 rounded-full border border-border bg-surface overflow-hidden">
                        <img
                          src={notif.actorAvatar}
                          alt={notif.actorName}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    </div>

                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <p className="text-sm text-foreground leading-relaxed">
                          <span className="font-bold">{notif.actorName}</span>{" "}
                          <span className="text-foreground/80">{notif.content}</span>
                        </p>
                        {!notif.read && (
                          <span className="w-2 h-2 rounded-full bg-lime shrink-0 mt-1.5" aria-label="No leída" />
                        )}
                      </div>
                      <div className="flex items-center gap-2 mt-1">
                        <span className={cn("text-[10px] px-1.5 py-0.5 rounded-full font-medium", colorClass)}>
                          {typeLabel[notif.type]}
                        </span>
                        <span className="text-[11px] text-muted-foreground">
                          {formatRelativeTime(notif.createdAt)}
                        </span>
                      </div>
                    </div>
                  </Link>
                </li>
              )
            })}
          </ul>
        )}
      </div>
    </div>
  )
}
