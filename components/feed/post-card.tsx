"use client"

import Link from "next/link"
import { useState } from "react"
import { Heart, MessageCircle, Share2, Bookmark, MoreHorizontal, CheckCircle2 } from "lucide-react"
import { cn, formatNumber, formatRelativeTime, getAccountTypeLabel, getAccountTypeBadgeColor } from "@/lib/utils"
import type { Post } from "@/lib/mock-data"

interface PostCardProps {
  post: Post
}

export function PostCard({ post }: PostCardProps) {
  const [liked, setLiked] = useState(post.likedByMe)
  const [likeCount, setLikeCount] = useState(post.likes)
  const [saved, setSaved] = useState(false)

  const handleLike = () => {
    setLiked((prev) => !prev)
    setLikeCount((prev) => (liked ? prev - 1 : prev + 1))
  }

  const profileHref =
    post.authorType === "club" || post.authorType === "national_team"
      ? `/club/${post.authorUsername}`
      : `/profile/${post.authorUsername}`

  return (
    <article className="rounded-xl border border-border bg-card overflow-hidden transition-all duration-200 hover:border-lime/30">
      {/* Post Header */}
      <div className="flex items-start justify-between px-4 pt-4 pb-3">
        <div className="flex items-start gap-3">
          <Link href={profileHref} className="shrink-0">
            <div className="w-10 h-10 rounded-full overflow-hidden border border-border hover:border-lime transition-colors">
              <img
                src={post.authorAvatar}
                alt={post.authorName}
                className="w-full h-full object-cover"
                onError={(e) => {
                  ;(e.target as HTMLImageElement).src = `https://api.dicebear.com/9.x/initials/svg?seed=${post.authorName}`
                }}
              />
            </div>
          </Link>
          <div>
            <div className="flex items-center gap-1.5 flex-wrap">
              <Link href={profileHref}>
                <span className="text-sm font-semibold text-foreground hover:text-lime transition-colors">
                  {post.authorName}
                </span>
              </Link>
              {post.authorVerified && (
                <CheckCircle2 className="w-3.5 h-3.5 text-lime shrink-0" />
              )}
              <span
                className={cn(
                  "text-[10px] font-medium px-1.5 py-0.5 rounded-full",
                  getAccountTypeBadgeColor(post.authorType)
                )}
              >
                {getAccountTypeLabel(post.authorType)}
              </span>
            </div>
            <p className="text-[11px] text-muted-foreground">{formatRelativeTime(post.createdAt)}</p>
          </div>
        </div>
        <button
          className="p-1.5 rounded-lg hover:bg-surface-2 transition-colors text-muted-foreground hover:text-foreground"
          aria-label="Más opciones"
        >
          <MoreHorizontal className="w-4 h-4" />
        </button>
      </div>

      {/* Post Content */}
      <div className="px-4 pb-3">
        <p className="text-sm text-foreground leading-relaxed whitespace-pre-line">{post.content}</p>
        {post.tags && post.tags.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mt-2">
            {post.tags.map((tag) => (
              <span key={tag} className="text-[11px] text-lime font-medium hover:underline cursor-pointer">
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Post Image */}
      {post.image && (
        <div className="mx-4 mb-3 rounded-lg overflow-hidden border border-border">
          <img
            src={post.image}
            alt="Imagen del post"
            className="w-full h-52 object-cover hover:scale-[1.01] transition-transform duration-300"
          />
        </div>
      )}

      {/* Engagement Stats */}
      <div className="flex items-center justify-between px-4 py-2 border-t border-border text-[11px] text-muted-foreground">
        <div className="flex items-center gap-1">
          <div className="flex -space-x-1">
            <span className="w-4 h-4 rounded-full bg-lime/30 flex items-center justify-center">
              <Heart className="w-2.5 h-2.5 text-lime fill-current" />
            </span>
          </div>
          <span>{formatNumber(likeCount)}</span>
        </div>
        <div className="flex items-center gap-3">
          <span>{formatNumber(post.comments)} comentarios</span>
          <span>{formatNumber(post.shares)} compartidos</span>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex items-center border-t border-border px-2 py-1">
        {[
          {
            icon: Heart,
            label: liked ? "Me gusta" : "Me gusta",
            active: liked,
            action: handleLike,
            fillOnActive: true,
          },
          {
            icon: MessageCircle,
            label: "Comentar",
            active: false,
            action: () => {},
          },
          {
            icon: Share2,
            label: "Compartir",
            active: false,
            action: () => {},
          },
          {
            icon: Bookmark,
            label: "Guardar",
            active: saved,
            action: () => setSaved((p) => !p),
          },
        ].map(({ icon: Icon, label, active, action, fillOnActive }) => (
          <button
            key={label}
            onClick={action}
            className={cn(
              "flex-1 flex items-center justify-center gap-1.5 py-2 px-1 rounded-lg text-xs font-medium transition-all duration-150 group",
              active ? "text-lime" : "text-muted-foreground hover:text-foreground hover:bg-surface-2"
            )}
            aria-label={label}
          >
            <Icon
              className={cn(
                "w-4 h-4 transition-transform duration-150 group-hover:scale-110",
                active && fillOnActive ? "fill-current" : ""
              )}
            />
            <span className="hidden sm:inline">{label}</span>
          </button>
        ))}
      </div>
    </article>
  )
}
