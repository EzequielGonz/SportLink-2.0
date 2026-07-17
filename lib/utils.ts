import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatFollowers(n: number): string {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`
  if (n >= 1_000) return `${(n / 1_000).toFixed(1)}K`
  return n.toString()
}

export function formatRelativeTime(dateString: string): string {
  const date = new Date(dateString)
  const now = new Date()
  const diff = Math.floor((now.getTime() - date.getTime()) / 1000)

  if (diff < 60) return "Ahora mismo"
  if (diff < 3600) return `Hace ${Math.floor(diff / 60)}m`
  if (diff < 86400) return `Hace ${Math.floor(diff / 3600)}h`
  if (diff < 604800) return `Hace ${Math.floor(diff / 86400)}d`
  return date.toLocaleDateString("es-ES", { day: "numeric", month: "short" })
}

export function formatNumber(n: number): string {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`
  if (n >= 1_000) return `${(n / 1_000).toFixed(1)}K`
  return n.toString()
}

export function getAccountTypeLabel(type: string): string {
  const labels: Record<string, string> = {
    player: "Jugador",
    club: "Club",
    national_team: "Selección",
    scout: "Scout",
    fan: "Fan",
  }
  return labels[type] ?? type
}

export function getAccountTypeBadgeColor(type: string): string {
  const colors: Record<string, string> = {
    player: "bg-lime/20 text-lime",
    club: "bg-blue-500/20 text-blue-400",
    national_team: "bg-yellow-500/20 text-yellow-400",
    scout: "bg-purple-500/20 text-purple-400",
    fan: "bg-pink-500/20 text-pink-400",
  }
  return colors[type] ?? "bg-muted text-muted-foreground"
}
