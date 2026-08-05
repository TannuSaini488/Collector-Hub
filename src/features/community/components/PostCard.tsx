import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Heart, MessageSquare, Bookmark, Share2 } from 'lucide-react'
import type { CommunityPost } from '@/types'
import { formatDate, cn } from '@/utils'
import { CATEGORY_COLORS } from '@/constants'
import { ImageWithFallback } from '@/components/ui/ImageWithFallback'
import { useCommunityStore } from '@/store/uiStore'

interface PostCardProps {
  post: CommunityPost
}

export function PostCard({ post }: PostCardProps) {
  const [isLikeAnimating, setIsLikeAnimating] = useState(false)
  const { isLiked, isSaved, toggleLike, toggleSave } = useCommunityStore()

  const liked = isLiked(post.id)
  const saved = isSaved(post.id)
  const categoryClass = CATEGORY_COLORS[post.category] ?? 'bg-slate-700 text-slate-300'

  const handleLike = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    const result = toggleLike(post.id)
    if (result === 'liked') {
      setIsLikeAnimating(true)
      setTimeout(() => setIsLikeAnimating(false), 400)
    }
  }

  const handleSave = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    toggleSave(post.id)
  }

  return (
    <Link
      to={`/community/${post.id}`}
      className="group block rounded-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
    >
      <article className={cn(
        'overflow-hidden rounded-2xl border border-slate-700/50 bg-slate-800/50 p-5',
        'transition-all duration-200 ease-smooth',
        'hover:border-slate-600 hover:bg-slate-800',
        'card-lift'
      )}>
        {/* Author Header */}
        <div className="flex items-start justify-between gap-4 mb-4">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 shrink-0 overflow-hidden rounded-full bg-slate-700 border border-slate-600">
              <ImageWithFallback src={post.author.avatar} alt={post.author.name} />
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-200">{post.author.name}</p>
              <p className="text-xs text-slate-500">
                @{post.author.username} · {formatDate(post.createdAt)}
              </p>
            </div>
          </div>
          <span className={cn('inline-flex rounded-full px-2 py-0.5 text-xs font-medium', categoryClass)}>
            {post.category}
          </span>
        </div>

        {/* Content */}
        <div className="space-y-3 mb-4">
          <h3 className="text-lg font-bold text-slate-100 group-hover:text-indigo-400 transition-colors leading-tight">
            {post.title}
          </h3>
          <p className="line-clamp-3 text-sm text-slate-300 leading-relaxed">
            {post.content}
          </p>
        </div>

        {/* Image Grid (Max 2 images shown in feed) */}
        {post.images.length > 0 && (
          <div className={cn(
            'mb-4 grid gap-2 overflow-hidden rounded-xl border border-slate-700/50 bg-slate-900',
            post.images.length > 1 ? 'grid-cols-2' : 'grid-cols-1'
          )}>
            {post.images.slice(0, 2).map((img, idx) => (
              <div key={idx} className={cn('relative', post.images.length === 1 ? 'aspect-[16/9]' : 'aspect-[4/3]')}>
                <ImageWithFallback src={img} alt="" className="h-full w-full object-cover" />
                {idx === 1 && post.images.length > 2 && (
                  <div className="absolute inset-0 flex items-center justify-center bg-black/60 backdrop-blur-sm">
                    <span className="text-lg font-bold text-white">+{post.images.length - 2}</span>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {/* Actions */}
        <div className="flex items-center justify-between pt-2 border-t border-slate-700/50 text-slate-400">
          <div className="flex items-center gap-6">
            <button
              onClick={handleLike}
              className="flex items-center gap-2 hover:text-red-400 transition-colors group/btn"
              aria-label={liked ? 'Unlike post' : 'Like post'}
            >
              <Heart
                className={cn(
                  'h-5 w-5 transition-all',
                  liked && 'fill-red-400 text-red-400',
                  isLikeAnimating && 'animate-heart'
                )}
              />
              <span className={cn('text-sm font-medium', liked && 'text-red-400')}>
                {post.likes + (liked ? 1 : 0)}
              </span>
            </button>
            <div className="flex items-center gap-2 hover:text-indigo-400 transition-colors">
              <MessageSquare className="h-5 w-5" />
              <span className="text-sm font-medium">{post.comments}</span>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button className="hover:text-slate-200 transition-colors" aria-label="Share">
              <Share2 className="h-5 w-5" />
            </button>
            <button
              onClick={handleSave}
              className="hover:text-indigo-400 transition-colors"
              aria-label={saved ? 'Unsave post' : 'Save post'}
            >
              <Bookmark className={cn('h-5 w-5', saved && 'fill-indigo-400 text-indigo-400')} />
            </button>
          </div>
        </div>
      </article>
    </Link>
  )
}
