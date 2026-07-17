import { PostComposer } from "@/components/feed/post-composer"
import { PostCard } from "@/components/feed/post-card"
import { mockPosts } from "@/lib/mock-data"

export default function FeedPage() {
  return (
    <div className="space-y-3">
      <PostComposer />
      {mockPosts.map((post) => (
        <PostCard key={post.id} post={post} />
      ))}
    </div>
  )
}
