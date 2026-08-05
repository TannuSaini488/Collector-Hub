import { useEffect, useState } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { ArrowLeft, MessageSquare, Share2, Heart, Bookmark, AlertCircle } from 'lucide-react'
import { communityService } from '../services/communityService'
import { PostCard } from '../components/PostCard'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { Input } from '@/components/ui/Input'
import { ImageWithFallback } from '@/components/ui/ImageWithFallback'
import { PostCardSkeleton } from '@/components/ui/Skeleton'
import { EmptyState } from '@/components/ui/EmptyState'
import { formatDate, cn, generateId } from '@/utils'
import { CATEGORY_COLORS } from '@/constants'
import { useCommunityStore, useUIStore } from '@/store/uiStore'
import { useToastActions } from '@/hooks'

export function PostDetailPage() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  
  const [newComment, setNewComment] = useState('')
  const [localComments, setLocalComments] = useState<{id: string, text: string}[]>([])

  const { isLiked, isSaved, toggleLike, toggleSave } = useCommunityStore()
  const addToast = useUIStore(state => state.addToast)
  const toast = useToastActions(addToast)

  const handleAddComment = (e: React.FormEvent) => {
    e.preventDefault()
    if (!newComment.trim()) return
    setLocalComments(prev => [{ id: generateId(), text: newComment }, ...prev])
    setNewComment('')
    toast.success('Comment added')
  }

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [id])

  const { data: post, isLoading, error } = useQuery({
    queryKey: ['post', id],
    queryFn: () => communityService.getPostById(id!),
    enabled: !!id,
  })

  const { data: relatedPosts, isLoading: isRelatedLoading } = useQuery({
    queryKey: ['related-posts', id, post?.category],
    queryFn: () => communityService.getRelatedPosts(id!, post!.category),
    enabled: !!id && !!post?.category,
  })

  if (isLoading) {
    return (
      <div className="max-w-3xl mx-auto space-y-6">
        <PostCardSkeleton />
      </div>
    )
  }

  if (error || !post) {
    return (
      <EmptyState
        icon={<AlertCircle className="h-8 w-8" />}
        title={error ? 'Error loading post' : 'Post not found'}
        description="This post may have been deleted or the link is invalid."
        action={<Button onClick={() => navigate('/community')}>Back to Community</Button>}
      />
    )
  }

  const liked = isLiked(post.id)
  const saved = isSaved(post.id)
  const categoryClass = CATEGORY_COLORS[post.category] ?? 'bg-slate-700 text-slate-300'

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href)
    toast.info('Link copied to clipboard')
  }

  return (
    <div className="max-w-3xl mx-auto space-y-12 animate-fade-in">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm text-slate-400">
        <Link to="/community" className="hover:text-slate-200 transition-colors flex items-center gap-1">
          <ArrowLeft className="h-4 w-4" />
          Community
        </Link>
        <span>/</span>
        <span className="text-slate-500">{post.category}</span>
        <span>/</span>
        <span className="truncate text-slate-200">Post details</span>
      </nav>

      {/* Main Post */}
      <article className="overflow-hidden rounded-2xl border border-slate-700/50 bg-slate-800/30">
        <div className="p-6 sm:p-8 border-b border-slate-700/50 space-y-6">
          {/* Header */}
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="h-12 w-12 shrink-0 overflow-hidden rounded-full bg-slate-700 border border-slate-600">
                <ImageWithFallback src={post.author.avatar} alt={post.author.name} />
              </div>
              <div>
                <p className="text-base font-semibold text-slate-200">{post.author.name}</p>
                <p className="text-sm text-slate-500">
                  @{post.author.username} · {formatDate(post.createdAt)}
                </p>
              </div>
            </div>
            <span className={cn('inline-flex rounded-full px-3 py-1 text-xs font-semibold', categoryClass)}>
              {post.category}
            </span>
          </div>

          {/* Text Content */}
          <div className="space-y-4">
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-100 leading-tight">
              {post.title}
            </h1>
            <p className="text-slate-300 text-base sm:text-lg leading-relaxed whitespace-pre-wrap">
              {post.content}
            </p>
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 pt-2">
            {post.tags.map(tag => (
              <Badge key={tag} variant="default" size="sm">#{tag}</Badge>
            ))}
          </div>
        </div>

        {/* Full Image Gallery */}
        {post.images.length > 0 && (
          <div className="grid grid-cols-1 border-b border-slate-700/50">
            {post.images.map((img, idx) => (
              <div key={idx} className={cn(
                "relative bg-slate-900 border-t border-slate-700/50 first:border-0",
                post.images.length > 1 && idx === 0 ? "aspect-video" : "aspect-[4/3]"
              )}>
                <ImageWithFallback src={img} alt={`Post image ${idx + 1}`} className="h-full w-full object-contain p-2" />
              </div>
            ))}
          </div>
        )}

        {/* Action Bar */}
        <div className="flex items-center justify-between p-4 sm:px-8 bg-slate-800/50">
          <div className="flex items-center gap-6">
            <button
              onClick={() => toggleLike(post.id)}
              className="flex items-center gap-2 hover:text-red-400 transition-colors group/btn text-slate-400"
              aria-label={liked ? 'Unlike post' : 'Like post'}
            >
              <Heart
                className={cn(
                  'h-6 w-6 transition-all',
                  liked && 'fill-red-400 text-red-400'
                )}
              />
              <span className={cn('text-base font-medium', liked && 'text-red-400')}>
                {post.likes + (liked ? 1 : 0)}
              </span>
            </button>
            <div className="flex items-center gap-2 text-slate-400">
              <MessageSquare className="h-6 w-6" />
              <span className="text-base font-medium">{post.comments + localComments.length}</span>
            </div>
          </div>
          <div className="flex items-center gap-4 text-slate-400">
            <button
              onClick={handleShare}
              className="hover:text-slate-200 transition-colors"
              aria-label="Share"
            >
              <Share2 className="h-6 w-6" />
            </button>
            <button
              onClick={() => toggleSave(post.id)}
              className="hover:text-indigo-400 transition-colors"
              aria-label={saved ? 'Unsave post' : 'Save post'}
            >
              <Bookmark className={cn('h-6 w-6', saved && 'fill-indigo-400 text-indigo-400')} />
            </button>
          </div>
        </div>
      </article>

      {/* Comments Section */}
      <div className="space-y-6 pt-4">
        <h2 className="font-display text-2xl font-bold text-slate-100">
          Comments ({post.comments + localComments.length})
        </h2>
        
        {/* Comment Input */}
        <form onSubmit={handleAddComment} className="flex gap-3">
          <div className="flex-1">
            <Input
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              placeholder="Add a comment..."
              aria-label="Add a comment"
            />
          </div>
          <Button type="submit" disabled={!newComment.trim()}>
            Post
          </Button>
        </form>

        {/* Local Comments List */}
        <div className="space-y-4">
          {localComments.map((comment) => (
            <div key={comment.id} className="flex gap-3 p-4 rounded-xl border border-slate-700/50 bg-slate-800/30">
              <div className="h-10 w-10 shrink-0 overflow-hidden rounded-full bg-slate-700">
                <div className="flex h-full w-full items-center justify-center text-sm font-bold text-slate-400">
                  U
                </div>
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <p className="text-sm font-semibold text-slate-200">You</p>
                  <p className="text-xs text-slate-500">Just now</p>
                </div>
                <p className="text-slate-300 text-sm mt-1">{comment.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Related Posts */}
      <div className="space-y-6 pt-8 border-t border-slate-700/50">
        <h2 className="font-display text-2xl font-bold text-slate-100">More in {post.category}</h2>
        
        {isRelatedLoading ? (
          <div className="space-y-6">
            {Array.from({ length: 2 }).map((_, i) => (
              <PostCardSkeleton key={i} />
            ))}
          </div>
        ) : relatedPosts && relatedPosts.length > 0 ? (
          <div className="space-y-6">
            {relatedPosts.map(p => (
              <PostCard key={p.id} post={p} />
            ))}
          </div>
        ) : (
          <p className="text-slate-400">No other posts found in this category.</p>
        )}
      </div>
    </div>
  )
}
