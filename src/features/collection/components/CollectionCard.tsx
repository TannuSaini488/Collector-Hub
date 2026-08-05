import { useState } from 'react'
import { Link } from 'react-router-dom'
import { MoreVertical, Trash2, ArrowRightLeft, Eye } from 'lucide-react'
import type { CollectionItem, CollectionType } from '@/types'
import { formatPrice, formatDate, cn } from '@/utils'
import { CONDITION_COLORS } from '@/constants'
import { ImageWithFallback } from '@/components/ui/ImageWithFallback'
import { useCollectionStore } from '@/store/collectionStore'
import { useUIStore } from '@/store/uiStore'
import { useToastActions } from '@/hooks'
import { useClickOutside } from '@/hooks'

interface CollectionCardProps {
  item: CollectionItem
}

export function CollectionCard({ item }: CollectionCardProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const menuRef = useClickOutside<HTMLDivElement>(() => setIsMenuOpen(false))

  const { removeItem, moveItem } = useCollectionStore()
  const addToast = useUIStore(state => state.addToast)
  const toast = useToastActions(addToast)

  const conditionClass = CONDITION_COLORS[item.condition] ?? ''
  
  const handleRemove = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    removeItem(item.collectionType, item.id)
    toast.info(`Removed ${item.title} from ${item.collectionType}`)
    setIsMenuOpen(false)
  }

  const handleMove = (e: React.MouseEvent, target: CollectionType) => {
    e.preventDefault()
    e.stopPropagation()
    const result = moveItem(item.collectionType, target, item.id)
    if (result.success) {
      toast.success(result.message)
    } else {
      toast.error(result.message)
    }
    setIsMenuOpen(false)
  }

  const toggleMenu = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setIsMenuOpen(!isMenuOpen)
  }

  const otherCollections: CollectionType[] = (['owned', 'wishlist', 'selling'] as CollectionType[]).filter(
    t => t !== item.collectionType
  )

  const collectionLabels: Record<CollectionType, string> = {
    owned: 'Owned',
    wishlist: 'Wishlist',
    selling: 'Selling'
  }

  return (
    <Link
      to={`/marketplace/${item.id}`}
      className="group block focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 rounded-2xl"
    >
      <article className={cn(
        'relative overflow-hidden rounded-2xl border border-slate-700/50 bg-slate-800/50',
        'transition-all duration-200 ease-smooth',
        'hover:border-slate-600 hover:bg-slate-800',
        'card-lift flex flex-col sm:flex-row h-full sm:h-36'
      )}>
        {/* Image */}
        <div className="relative aspect-[4/3] sm:aspect-square sm:h-full sm:w-36 shrink-0 overflow-hidden bg-slate-900">
          <ImageWithFallback
            src={item.images[0]}
            alt={item.title}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
            <span className="flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5 text-xs font-medium text-white backdrop-blur-sm">
              <Eye className="h-3.5 w-3.5" /> View
            </span>
          </div>
        </div>

        {/* Content */}
        <div className="flex flex-1 flex-col justify-between p-4 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <div className="space-y-1.5 min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className={cn('inline-flex rounded-full px-2 py-0.5 text-xs font-medium border', conditionClass)}>
                  {item.condition}
                </span>
                <span className="text-xs text-slate-500 truncate">
                  Added {formatDate(item.addedAt)}
                </span>
              </div>
              <h3 className="line-clamp-2 text-sm font-semibold text-slate-200 group-hover:text-slate-100 leading-snug">
                {item.title}
              </h3>
            </div>

            {/* Actions Menu */}
            <div className="relative shrink-0" ref={menuRef}>
              <button
                type="button"
                onClick={toggleMenu}
                className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 hover:bg-slate-700 hover:text-slate-200 transition-colors"
                aria-expanded={isMenuOpen}
                aria-haspopup="true"
                aria-label="Item actions"
              >
                <MoreVertical className="h-4 w-4" />
              </button>

              {isMenuOpen && (
                <div className="absolute right-0 top-10 z-20 w-48 rounded-xl border border-slate-700 bg-slate-800 py-1.5 shadow-xl animate-scale-in origin-top-right">
                  {otherCollections.map(target => (
                    <button
                      key={target}
                      type="button"
                      onClick={(e) => handleMove(e, target)}
                      className="flex w-full items-center gap-2 px-3 py-2 text-sm text-slate-300 hover:bg-slate-700 hover:text-slate-100 transition-colors"
                    >
                      <ArrowRightLeft className="h-4 w-4 text-slate-400" />
                      Move to {collectionLabels[target]}
                    </button>
                  ))}
                  <div className="my-1 border-t border-slate-700/80" />
                  <button
                    type="button"
                    onClick={handleRemove}
                    className="flex w-full items-center gap-2 px-3 py-2 text-sm text-red-400 hover:bg-red-500/10 transition-colors"
                  >
                    <Trash2 className="h-4 w-4" />
                    Remove item
                  </button>
                </div>
              )}
            </div>
          </div>

          <div className="mt-4 flex items-center justify-between">
            <span className="font-display text-lg font-bold text-slate-100">
              {formatPrice(item.price)}
            </span>
            <span className="text-xs font-medium text-slate-500 bg-slate-800/50 px-2.5 py-1 rounded-full border border-slate-700/50">
              {item.category}
            </span>
          </div>
        </div>
      </article>
    </Link>
  )
}
