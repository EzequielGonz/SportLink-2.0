"use client"

import { useState } from "react"
import { Image, Video, Trophy, X, Send } from "lucide-react"
import { currentUser } from "@/lib/mock-data"

export function PostComposer() {
  const [content, setContent] = useState("")
  const [focused, setFocused] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!content.trim()) return
    setContent("")
    setFocused(false)
  }

  return (
    <div className="rounded-xl border border-border bg-card px-4 py-4">
      <form onSubmit={handleSubmit}>
        <div className="flex gap-3">
          <div className="w-10 h-10 rounded-full overflow-hidden border border-lime/40 shrink-0">
            <img
              src={currentUser.avatar}
              alt={currentUser.name}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="flex-1">
            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              onFocus={() => setFocused(true)}
              placeholder="Comparte algo con la comunidad futbolística..."
              className="w-full bg-surface-2 border border-border rounded-xl px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground resize-none focus:outline-none focus:border-lime/50 focus:ring-1 focus:ring-lime/30 transition-all duration-200 min-h-[44px]"
              rows={focused ? 3 : 1}
              aria-label="Crear publicación"
            />
            {focused && content.length > 0 && (
              <div className="flex justify-between items-center mt-1">
                <span className="text-[11px] text-muted-foreground">{content.length}/500</span>
              </div>
            )}
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center justify-between mt-3 pt-3 border-t border-border">
          <div className="flex items-center gap-1">
            {[
              { icon: Image, label: "Foto" },
              { icon: Video, label: "Video" },
              { icon: Trophy, label: "Logro" },
            ].map(({ icon: Icon, label }) => (
              <button
                key={label}
                type="button"
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs text-muted-foreground hover:text-lime hover:bg-surface-2 transition-all duration-150"
                aria-label={`Agregar ${label}`}
              >
                <Icon className="w-4 h-4" />
                <span className="hidden sm:inline">{label}</span>
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            {focused && (
              <button
                type="button"
                onClick={() => { setContent(""); setFocused(false) }}
                className="p-1.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-surface-2 transition-colors"
                aria-label="Cancelar"
              >
                <X className="w-4 h-4" />
              </button>
            )}
            <button
              type="submit"
              disabled={!content.trim()}
              className="flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-lime text-lime-foreground text-xs font-bold disabled:opacity-40 disabled:cursor-not-allowed hover:bg-lime/90 transition-all duration-150 lime-glow"
            >
              <Send className="w-3.5 h-3.5" />
              Publicar
            </button>
          </div>
        </div>
      </form>
    </div>
  )
}
