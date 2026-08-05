import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Heart, ShoppingBag, Eye } from 'lucide-react'
import type { MarketplaceItem } from '@/types'
import { formatPrice, formatDate, cn } from '@/utils'
import { CONDITION_COLORS, CATEGORY_COLORS } from '@/constants'
import { ImageWithFallback } from '@/components/ui/ImageWithFallback'
import { Button } from '@/components/ui/Button'
import { useCollectionStore } from '@/store/collectionStore'
import { useUIStore } from '@/store/uiStore'
import { useToastActions } from '@/hooks'

interface MarketplaceCardProps {
  item: MarketplaceItem
}

export function MarketplaceCard({ item }: MarketplaceCardProps) {
  const [isWishlistAnimating, setIsWishlistAnimating] = useState(false)

  const { addItem, isInCollection } = useCollectionStore()
  const addToast = useUIStore(state => state.addToast)
  const toast = useToastActions(addToast)

  const inWishlist = isInCollection('wishlist', item.id)
  const inOwned = isInCollection('owned', item.id)
  const conditionClass = CONDITION_COLORS[item.condition] ?? ''
  const categoryClass = CATEGORY_COLORS[item.category] ?? 'bg-slate-700 text-slate-300'

  const handleWishlist = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    const result = addItem('wishlist', item)
    if (result.success) {
      setIsWishlistAnimating(true)
      setTimeout(() => setIsWishlistAnimating(false), 400)
    }
    if (result.success) {
      toast.success(result.message)
    } else {
      toast.info(result.message)
    }
  }

  const handleAddToCollection = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    const result = addItem('owned', item)
    if (result.success) {
      toast.success(result.message)
    } else {
      toast.info(result.message)
    }
  }

  return (
    <Link
      to={`/marketplace/${item.id}`}
      className="group block focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 rounded-2xl"
      aria-label={`View ${item.title}`}
    >
      <article className={cn(
        'overflow-hidden rounded-2xl border border-slate-700/50 bg-slate-800/50',
        'transition-all duration-200 ease-smooth',
        'hover:border-slate-600 hover:bg-slate-800',
        'hover:-translate-y-1 hover:shadow-xl hover:shadow-black/30',
        'card-lift'
      )}>
        {/* Image */}
        <div className="relative aspect-[4/3] overflow-hidden bg-slate-900">
          <ImageWithFallback
            src={item.images[0]}
            alt={item.title}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          {/* Featured badge */}
          {item.isFeatured && (
            <span className="absolute left-3 top-3 rounded-full bg-amber-500 px-2 py-0.5 text-xs font-semibold text-slate-900">
              Featured
            </span>
          )}
          {/* Wishlist button */}
          <button
            type="button"
            onClick={handleWishlist}
            aria-label={inWishlist ? 'Remove from wishlist' : 'Add to wishlist'}
            className={cn(
              'absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full',
              'transition-all duration-200',
              inWishlist
                ? 'bg-red-500/20 text-red-400 hover:bg-red-500/30'
                : 'bg-slate-900/60 text-slate-400 hover:bg-slate-900/80 hover:text-red-400',
              'backdrop-blur-sm'
            )}
          >
            <Heart
              className={cn(
                'h-4 w-4 transition-transform',
                inWishlist && 'fill-red-400',
                isWishlistAnimating && 'animate-heart'
              )}
              aria-hidden
            />
          </button>
          {/* Overlay on hover */}
          <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
            <span className="flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5 text-xs font-medium text-white backdrop-blur-sm">
              <Eye className="h-3.5 w-3.5" aria-hidden />
              View Details
            </span>
          </div>
        </div>

        {/* Content */}
        <div className="p-4 space-y-3">
          {/* Badges */}
          <div className="flex flex-wrap gap-1.5">
            <span className={cn('inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium border', conditionClass)}>
              {item.condition}
            </span>
            <span className={cn('inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium', categoryClass)}>
              {item.category}
            </span>
          </div>

          {/* Title */}
          <h3 className="line-clamp-2 text-sm font-semibold text-slate-200 group-hover:text-slate-100 leading-snug">
            {item.title}
          </h3>

          {/* Seller + Date */}
          <p className="text-xs text-slate-500">
            by <span className="text-slate-400 font-medium">{item.seller}</span>
            {' · '}
            {formatDate(item.listedAt)}
          </p>

          {/* Price + Action */}
          <div className="flex items-center justify-between gap-2 pt-1">
            <span className="font-display text-xl font-bold text-slate-100">
              {formatPrice(item.price)}
            </span>
            <Button
              size="sm"
              variant={inOwned ? 'ghost' : 'primary'}
              onClick={handleAddToCollection}
              leftIcon={<ShoppingBag className="h-3.5 w-3.5" aria-hidden />}
              className="shrink-0 text-xs"
            >
              {inOwned ? 'Owned' : 'Add'}
            </Button>
          </div>
        </div>
      </article>
    </Link>
  )
}
