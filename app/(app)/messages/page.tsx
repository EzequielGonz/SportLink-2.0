"use client"

import { useState } from "react"
import { Search, Send, CheckCheck, Check, MessageSquare, MoreVertical, Phone, Video } from "lucide-react"
import { mockConversations, currentUser } from "@/lib/mock-data"
import type { Conversation, Message } from "@/lib/mock-data"
import { cn, formatRelativeTime, getAccountTypeLabel } from "@/lib/utils"

function VerifiedIcon() {
  return (
    <svg className="w-3 h-3 text-lime shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-label="Verificado">
      <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export default function MessagesPage() {
  const [conversations, setConversations] = useState(mockConversations)
  const [selected, setSelected] = useState<Conversation | null>(conversations[0])
  const [input, setInput] = useState("")
  const [search, setSearch] = useState("")

  const filtered = conversations.filter((c) =>
    c.participantName.toLowerCase().includes(search.toLowerCase())
  )

  const handleSelect = (conv: Conversation) => {
    // Mark as read
    setConversations((prev) =>
      prev.map((c) => (c.id === conv.id ? { ...c, unread: 0, messages: c.messages.map((m) => ({ ...m, read: true })) } : c))
    )
    setSelected(conv)
  }

  const handleSend = () => {
    const trimmed = input.trim()
    if (!trimmed || !selected) return
    const newMsg: Message = {
      id: `msg_${Date.now()}`,
      senderId: currentUser.id,
      content: trimmed,
      createdAt: new Date().toISOString(),
      read: false,
    }
    setConversations((prev) =>
      prev.map((c) =>
        c.id === selected.id
          ? { ...c, messages: [...c.messages, newMsg], lastMessage: trimmed, lastMessageAt: newMsg.createdAt }
          : c
      )
    )
    setSelected((prev) => prev ? { ...prev, messages: [...prev.messages, newMsg] } : prev)
    setInput("")
  }

  const totalUnread = conversations.reduce((acc, c) => acc + c.unread, 0)

  return (
    <div className="rounded-xl border border-border bg-card overflow-hidden" style={{ height: "calc(100vh - 6rem)" }}>
      <div className="flex h-full">
        {/* ── Conversations list ── */}
        <div className={cn(
          "w-full md:w-80 shrink-0 flex flex-col border-r border-border",
          selected ? "hidden md:flex" : "flex"
        )}>
          {/* Header */}
          <div className="px-4 py-4 border-b border-border">
            <div className="flex items-center justify-between mb-3">
              <div>
                <h1 className="font-black text-lg text-foreground">Mensajes</h1>
                {totalUnread > 0 && (
                  <p className="text-xs text-muted-foreground">{totalUnread} sin leer</p>
                )}
              </div>
              <button className="p-2 rounded-lg hover:bg-surface-2 text-muted-foreground transition-colors" aria-label="Opciones">
                <MoreVertical className="w-4 h-4" />
              </button>
            </div>
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground pointer-events-none" />
              <input
                type="search"
                placeholder="Buscar conversaciones..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full bg-surface-2 text-sm pl-8 pr-3 py-2 rounded-lg border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-lime/50 transition-colors"
                aria-label="Buscar conversaciones"
              />
            </div>
          </div>

          {/* List */}
          <div className="flex-1 overflow-y-auto">
            {filtered.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full gap-3 px-4 text-center">
                <MessageSquare className="w-10 h-10 text-muted-foreground/30" />
                <p className="text-sm text-muted-foreground">No hay conversaciones</p>
              </div>
            ) : (
              filtered.map((conv) => {
                const isActive = selected?.id === conv.id
                return (
                  <button
                    key={conv.id}
                    onClick={() => handleSelect(conv)}
                    className={cn(
                      "w-full flex items-start gap-3 px-4 py-3.5 text-left transition-colors border-b border-border/50",
                      isActive ? "bg-lime/5 border-l-2 border-l-lime" : "hover:bg-surface-2"
                    )}
                    aria-current={isActive ? "true" : undefined}
                  >
                    <div className="relative shrink-0">
                      <div className="w-11 h-11 rounded-full border border-border bg-surface overflow-hidden">
                        <img
                          src={conv.participantAvatar}
                          alt={conv.participantName}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      {conv.unread > 0 && (
                        <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-lime text-lime-foreground text-[9px] font-bold rounded-full flex items-center justify-center">
                          {conv.unread}
                        </span>
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-0.5">
                        <div className="flex items-center gap-1 min-w-0">
                          <span className={cn("text-sm font-semibold truncate", conv.unread > 0 ? "text-foreground" : "text-foreground/80")}>
                            {conv.participantName}
                          </span>
                          {conv.participantVerified && <VerifiedIcon />}
                        </div>
                        <span className="text-[10px] text-muted-foreground shrink-0 ml-1">
                          {formatRelativeTime(conv.lastMessageAt)}
                        </span>
                      </div>
                      <p className={cn(
                        "text-xs truncate",
                        conv.unread > 0 ? "text-foreground font-medium" : "text-muted-foreground"
                      )}>
                        {conv.lastMessage}
                      </p>
                      <span className="text-[10px] text-muted-foreground/60">
                        {getAccountTypeLabel(conv.participantType)}
                      </span>
                    </div>
                  </button>
                )
              })
            )}
          </div>
        </div>

        {/* ── Chat panel ── */}
        {selected ? (
          <div className="flex-1 flex flex-col min-w-0">
            {/* Chat header */}
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-border">
              <div className="flex items-center gap-3">
                <button
                  className="md:hidden p-1.5 rounded-lg hover:bg-surface-2 text-muted-foreground transition-colors mr-1"
                  onClick={() => setSelected(null)}
                  aria-label="Volver a conversaciones"
                >
                  ←
                </button>
                <div className="w-9 h-9 rounded-full border border-border bg-surface overflow-hidden shrink-0">
                  <img src={selected.participantAvatar} alt={selected.participantName} className="w-full h-full object-cover" />
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <span className="font-bold text-sm text-foreground">{selected.participantName}</span>
                    {selected.participantVerified && <VerifiedIcon />}
                  </div>
                  <span className="text-[11px] text-muted-foreground">{getAccountTypeLabel(selected.participantType)}</span>
                </div>
              </div>
              <div className="flex items-center gap-1">
                <button className="p-2 rounded-lg hover:bg-surface-2 text-muted-foreground transition-colors" aria-label="Llamada de audio">
                  <Phone className="w-4 h-4" />
                </button>
                <button className="p-2 rounded-lg hover:bg-surface-2 text-muted-foreground transition-colors" aria-label="Videollamada">
                  <Video className="w-4 h-4" />
                </button>
                <button className="p-2 rounded-lg hover:bg-surface-2 text-muted-foreground transition-colors" aria-label="Más opciones">
                  <MoreVertical className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto px-5 py-4 space-y-3">
              {selected.messages.map((msg) => {
                const isMe = msg.senderId === currentUser.id
                return (
                  <div key={msg.id} className={cn("flex gap-2.5", isMe ? "justify-end" : "justify-start")}>
                    {!isMe && (
                      <div className="w-7 h-7 rounded-full border border-border bg-surface overflow-hidden shrink-0 self-end">
                        <img src={selected.participantAvatar} alt={selected.participantName} className="w-full h-full object-cover" />
                      </div>
                    )}
                    <div className={cn("max-w-[72%] space-y-1")}>
                      <div
                        className={cn(
                          "px-4 py-2.5 rounded-2xl text-sm leading-relaxed",
                          isMe
                            ? "bg-lime text-lime-foreground rounded-br-sm font-medium"
                            : "bg-surface-2 text-foreground rounded-bl-sm border border-border"
                        )}
                      >
                        {msg.content}
                      </div>
                      <div className={cn("flex items-center gap-1", isMe ? "justify-end" : "justify-start")}>
                        <span className="text-[10px] text-muted-foreground">{formatRelativeTime(msg.createdAt)}</span>
                        {isMe && (
                          msg.read
                            ? <CheckCheck className="w-3 h-3 text-lime" />
                            : <Check className="w-3 h-3 text-muted-foreground" />
                        )}
                      </div>
                    </div>
                    {isMe && (
                      <div className="w-7 h-7 rounded-full border-2 border-lime bg-surface overflow-hidden shrink-0 self-end">
                        <img src={currentUser.avatar} alt={currentUser.name} className="w-full h-full object-cover" />
                      </div>
                    )}
                  </div>
                )
              })}
            </div>

            {/* Input */}
            <div className="px-4 py-3 border-t border-border">
              <div className="flex items-center gap-2 bg-surface-2 rounded-xl border border-border px-3 py-2 focus-within:border-lime/50 transition-colors">
                <input
                  type="text"
                  placeholder="Escribe un mensaje..."
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && !e.nativeEvent.isComposing && !(e.keyCode === 229)) handleSend()
                  }}
                  className="flex-1 bg-transparent text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
                  aria-label="Escribir mensaje"
                />
                <button
                  onClick={handleSend}
                  disabled={!input.trim()}
                  className="p-1.5 rounded-lg bg-lime text-lime-foreground disabled:opacity-40 disabled:cursor-not-allowed hover:bg-lime/90 transition-all"
                  aria-label="Enviar mensaje"
                >
                  <Send className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        ) : (
          <div className="flex-1 hidden md:flex flex-col items-center justify-center gap-4 text-center px-8">
            <div className="w-16 h-16 rounded-full bg-lime/10 border border-lime/20 flex items-center justify-center">
              <MessageSquare className="w-8 h-8 text-lime" />
            </div>
            <div>
              <h2 className="font-bold text-foreground mb-1">Tus mensajes</h2>
              <p className="text-sm text-muted-foreground max-w-xs">
                Selecciona una conversación para ver los mensajes. Conecta con clubes, scouts y jugadores.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
