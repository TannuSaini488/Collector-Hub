import { useState, useEffect } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { ArrowLeft, ShoppingBag, Heart, Share2, AlertCircle } from 'lucide-react'
import { marketplaceService } from '../services/marketplaceService'
import { MarketplaceCard } from '../components/MarketplaceCard'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { ImageWithFallback } from '@/components/ui/ImageWithFallback'
import { ProductDetailSkeleton, MarketplaceCardSkeleton } from '@/components/ui/Skeleton'
import { EmptyState } from '@/components/ui/EmptyState'
import { formatPrice, formatDate, cn } from '@/utils'
import { CONDITION_COLORS, CATEGORY_COLORS } from '@/constants'
import { useCollectionStore } from '@/store/collectionStore'
import { useUIStore } from '@/store/uiStore'
import { useToastActions } from '@/hooks'

export function ProductDetailPage() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const [activeImage, setActiveImage] = useState(0)

  const { addItem, isInCollection } = useCollectionStore()
  const addToast = useUIStore(state => state.addToast)
  const toast = useToastActions(addToast)

  // Scroll to top on mount/id change
  useEffect(() => {
    window.scrollTo(0, 0)
    setActiveImage(0)
  }, [id])

  const { data: item, isLoading, error } = useQuery({
    queryKey: ['listing', id],
    queryFn: () => marketplaceService.getListingById(id!),
    enabled: !!id,
  })

  const { data: relatedItems, isLoading: isRelatedLoading } = useQuery({
    queryKey: ['related', id, item?.category],
    queryFn: () => marketplaceService.getRelatedItems(id!, item!.category),
    enabled: !!id && !!item?.category,
  })

  if (isLoading) {
    return <ProductDetailSkeleton />
  }

  if (error || !item) {
    return (
      <EmptyState
        icon={<AlertCircle className="h-8 w-8" />}
        title={error ? 'Error loading item' : 'Item not found'}
        description="The item you're looking for may have been removed or the link is invalid."
        action={<Button onClick={() => navigate('/marketplace')}>Back to Marketplace</Button>}
      />
    )
  }

  const inWishlist = isInCollection('wishlist', item.id)
  const inOwned = isInCollection('owned', item.id)
  const conditionClass = CONDITION_COLORS[item.condition] ?? ''
  const categoryClass = CATEGORY_COLORS[item.category] ?? 'bg-slate-700 text-slate-300'

  const handleAction = (type: 'wishlist' | 'owned') => {
    const result = addItem(type, item)
    if (result.success) {
      toast.success(result.message)
    } else {
      toast.info(result.message)
    }
  }

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href)
    toast.info('Link copied to clipboard')
  }

  return (
    <div className="space-y-12 animate-fade-in">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm text-slate-400">
        <Link to="/marketplace" className="hover:text-slate-200 transition-colors flex items-center gap-1">
          <ArrowLeft className="h-4 w-4" />
          Marketplace
        </Link>
        <span>/</span>
        <span className="text-slate-500">{item.category}</span>
        <span>/</span>
        <span className="truncate text-slate-200">{item.title}</span>
      </nav>

      <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
        {/* Image Gallery */}
        <div className="space-y-4">
          <div className="relative overflow-hidden rounded-2xl border border-slate-700/50 bg-slate-900 aspect-square">
            <ImageWithFallback
              src={item.images[activeImage]}
              alt={item.title}
              className="h-full w-full object-contain p-4"
            />
          </div>
          {item.images.length > 1 && (
            <div className="grid grid-cols-4 gap-3 sm:gap-4">
              {item.images.map((img, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setActiveImage(idx)}
                  className={cn(
                    'relative overflow-hidden rounded-xl border-2 aspect-square bg-slate-900',
                    'transition-all duration-200',
                    activeImage === idx
                      ? 'border-indigo-500 ring-2 ring-indigo-500/50 ring-offset-2 ring-offset-slate-900'
                      : 'border-slate-700/50 hover:border-slate-500'
                  )}
                >
                  <ImageWithFallback src={img} alt={`Thumbnail ${idx + 1}`} className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Info Column */}
        <div className="flex flex-col">
          <div className="space-y-4 border-b border-slate-700/50 pb-6">
            <div className="flex flex-wrap items-center gap-2">
              <span className={cn('inline-flex rounded-full px-2.5 py-1 text-xs font-semibold border', conditionClass)}>
                {item.condition}
              </span>
              <span className={cn('inline-flex rounded-full px-2.5 py-1 text-xs font-semibold', categoryClass)}>
                {item.category}
              </span>
            </div>

            <h1 className="font-display text-3xl font-bold text-slate-100 sm:text-4xl leading-tight">
              {item.title}
            </h1>

            <div className="flex items-center justify-between">
              <p className="font-display text-3xl font-bold text-indigo-400">
                {formatPrice(item.price)}
              </p>
              <Button
                variant="ghost"
                size="icon"
                onClick={handleShare}
                aria-label="Share"
                className="rounded-full hover:bg-slate-800"
              >
                <Share2 className="h-5 w-5 text-slate-400" />
              </Button>
            </div>
          </div>

          <div className="flex items-center gap-4 py-6 border-b border-slate-700/50">
            <div className="h-12 w-12 shrink-0 overflow-hidden rounded-full bg-slate-800 border border-slate-700">
              {item.sellerAvatar ? (
                <img src={item.sellerAvatar} alt={item.seller} className="h-full w-full object-cover" />
              ) : (
                <div className="flex h-full w-full items-center justify-center text-lg font-bold text-slate-500">
                  {item.seller.charAt(0)}
                </div>
              )}
            </div>
            <div>
              <p className="text-sm font-medium text-slate-200">{item.seller}</p>
              <p className="text-xs text-slate-500">Listed {formatDate(item.listedAt)}</p>
            </div>
          </div>

          <div className="py-6 space-y-4 flex-1">
            <h2 className="text-lg font-semibold text-slate-100">Description</h2>
            <p className="text-slate-300 leading-relaxed whitespace-pre-wrap">
              {item.description}
            </p>
            
            <div className="pt-4 flex flex-wrap gap-2">
              {item.tags.map(tag => (
                <Badge key={tag} variant="default" size="sm">#{tag}</Badge>
              ))}
            </div>
          </div>

          <div className="sticky bottom-0 left-0 right-0 z-10 flex gap-3 bg-slate-900/80 backdrop-blur-md pt-4 pb-1 mt-auto md:relative md:bg-transparent md:backdrop-blur-none border-t border-slate-700/50 md:border-t-0">
            <Button
              variant={inOwned ? 'secondary' : 'primary'}
              size="lg"
              className="flex-1 text-base font-semibold"
              leftIcon={<ShoppingBag className="h-5 w-5" />}
              onClick={() => handleAction('owned')}
            >
              {inOwned ? 'Owned' : 'Add to Collection'}
            </Button>
            <Button
              variant={inWishlist ? 'danger' : 'secondary'}
              size="lg"
              className="flex-1 text-base font-semibold"
              leftIcon={<Heart className={cn('h-5 w-5', inWishlist && 'fill-current')} />}
              onClick={() => handleAction('wishlist')}
            >
              {inWishlist ? 'Remove from Wishlist' : 'Add to Wishlist'}
            </Button>
          </div>
        </div>
      </div>

      {/* Related Items */}
      <div className="space-y-6 pt-8 border-t border-slate-700/50">
        <h2 className="font-display text-2xl font-bold text-slate-100">Similar Items</h2>
        
        {isRelatedLoading ? (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <MarketplaceCardSkeleton key={i} />
            ))}
          </div>
        ) : relatedItems && relatedItems.length > 0 ? (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {relatedItems.map(item => (
              <MarketplaceCard key={item.id} item={item} />
            ))}
          </div>
        ) : (
          <p className="text-slate-400">No similar items found in this category.</p>
        )}
      </div>
    </div>
  )
}
