"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  Home,
  Search,
  Briefcase,
  MessageSquare,
  Bell,
  Users,
  ChevronDown,
  Zap,
} from "lucide-react"
import { cn } from "@/lib/utils"
import { currentUser } from "@/lib/mock-data"
import { mockNotifications, mockConversations } from "@/lib/mock-data"

const navItems = [
  { href: "/feed", label: "Inicio", icon: Home },
  { href: "/explore", label: "Explorar", icon: Search },
  { href: "/network", label: "Red", icon: Users },
  { href: "/jobs", label: "Fichajes", icon: Briefcase },
  { href: "/messages", label: "Mensajes", icon: MessageSquare },
  { href: "/notifications", label: "Notificaciones", icon: Bell },
]

export function Navbar() {
  const pathname = usePathname()
  const unreadMessages = mockConversations.reduce((acc, c) => acc + c.unread, 0)
  const unreadNotifications = mockNotifications.filter((n) => !n.read).length

  return (
    <header className="fixed top-0 left-0 right-0 z-50 h-14 glass border-b border-border">
      <div className="max-w-6xl mx-auto h-full flex items-center justify-between px-4">
        {/* Logo */}
        <Link href="/feed" className="flex items-center gap-2 shrink-0">
          <div className="w-8 h-8 rounded-lg bg-lime flex items-center justify-center lime-glow">
            <Zap className="w-4.5 h-4.5 text-lime-foreground fill-current" />
          </div>
          <span className="font-bold text-lg tracking-tight text-foreground hidden sm:block">
            Sport<span className="text-lime">Link</span>
          </span>
        </Link>

        {/* Nav Items */}
        <nav className="flex items-center gap-1" aria-label="Navegación principal">
          {navItems.map(({ href, label, icon: Icon }) => {
            const isActive = pathname === href || pathname.startsWith(href + "/")
            const badge =
              href === "/messages"
                ? unreadMessages
                : href === "/notifications"
                ? unreadNotifications
                : 0

            return (
              <Link
                key={href}
                href={href}
                className={cn(
                  "relative flex flex-col items-center gap-0.5 px-3 py-2 rounded-lg transition-all duration-150 group min-w-[52px]",
                  isActive
                    ? "text-lime"
                    : "text-muted-foreground hover:text-foreground hover:bg-surface-2"
                )}
                aria-current={isActive ? "page" : undefined}
                aria-label={label}
              >
                <div className="relative">
                  <Icon className={cn("w-5 h-5 transition-transform duration-150 group-hover:scale-110", isActive && "drop-shadow-[0_0_6px_rgba(170,255,0,0.6)]")} />
                  {badge > 0 && (
                    <span className="absolute -top-1.5 -right-1.5 min-w-[16px] h-4 flex items-center justify-center bg-lime text-lime-foreground text-[10px] font-bold rounded-full px-1 leading-none">
                      {badge > 9 ? "9+" : badge}
                    </span>
                  )}
                </div>
                <span className={cn("text-[10px] font-medium hidden md:block", isActive ? "text-lime" : "")}>
                  {label}
                </span>
                {isActive && (
                  <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-5 h-0.5 bg-lime rounded-full" />
                )}
              </Link>
            )
          })}
        </nav>

        {/* Profile */}
        <div className="flex items-center gap-2 shrink-0">
          <Link
            href="/profile/mateorios10"
            className="flex items-center gap-2 px-2 py-1.5 rounded-lg hover:bg-surface-2 transition-colors group"
            aria-label="Mi perfil"
          >
            <div className="w-8 h-8 rounded-full overflow-hidden border-2 border-border group-hover:border-lime transition-colors">
              <img
                src={currentUser.avatar}
                alt={currentUser.name}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="hidden lg:flex flex-col leading-none">
              <span className="text-xs font-semibold text-foreground truncate max-w-[100px]">{currentUser.name}</span>
              <span className="text-[10px] text-muted-foreground">{currentUser.position}</span>
            </div>
            <ChevronDown className="w-3.5 h-3.5 text-muted-foreground hidden lg:block" />
          </Link>
        </div>
      </div>
    </header>
  )
}
