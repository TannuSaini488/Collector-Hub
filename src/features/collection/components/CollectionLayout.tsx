import { NavLink, Outlet, useLocation } from 'react-router-dom'
import { Archive, Heart, Tag as TagIcon } from 'lucide-react'
import { cn } from '@/utils'
import { useCollectionStore, selectOwnedCount, selectWishlistCount, selectSellingCount } from '@/store/collectionStore'

export function CollectionLayout() {
  const ownedCount = useCollectionStore(selectOwnedCount)
  const wishlistCount = useCollectionStore(selectWishlistCount)
  const sellingCount = useCollectionStore(selectSellingCount)
  const location = useLocation()

  const tabs = [
    { name: 'Owned', path: '/collection/owned', icon: Archive, count: ownedCount },
    { name: 'Wishlist', path: '/collection/wishlist', icon: Heart, count: wishlistCount },
    { name: 'Selling', path: '/collection/selling', icon: TagIcon, count: sellingCount },
  ]

  // If we're on the root /collection, redirect happens in router, but layout still renders
  // We want to highlight the first tab if we're exactly on /collection
  const isRoot = location.pathname === '/collection' || location.pathname === '/collection/'

  return (
    <div className="max-w-6xl mx-auto space-y-6 lg:space-y-8">
      {/* Header */}
      <div>
        <h1 className="font-display text-2xl font-bold text-slate-100 sm:text-3xl">My Collection</h1>
        <p className="text-sm text-slate-400 mt-1">Manage your inventory, wishlist, and active listings</p>
      </div>

      {/* Tabs */}
      <div className="border-b border-slate-700/50">
        <nav className="-mb-px flex space-x-6 sm:space-x-8 overflow-x-auto no-scrollbar" aria-label="Tabs">
          {tabs.map((tab) => {
            const Icon = tab.icon
            const isActive = location.pathname.startsWith(tab.path) || (isRoot && tab.name === 'Owned')
            
            return (
              <NavLink
                key={tab.name}
                to={tab.path}
                className={cn(
                  'whitespace-nowrap flex items-center gap-2 border-b-2 py-4 px-1 text-sm font-medium transition-colors',
                  isActive
                    ? 'border-indigo-500 text-indigo-400'
                    : 'border-transparent text-slate-400 hover:border-slate-600 hover:text-slate-200'
                )}
                aria-current={isActive ? 'page' : undefined}
              >
                <Icon className={cn('h-4 w-4', isActive ? 'text-indigo-500' : 'text-slate-500')} />
                {tab.name}
                <span
                  className={cn(
                    'ml-1.5 rounded-full py-0.5 px-2.5 text-xs font-semibold',
                    isActive ? 'bg-indigo-500/20 text-indigo-400' : 'bg-slate-800 text-slate-400'
                  )}
                >
                  {tab.count}
                </span>
              </NavLink>
            )
          })}
        </nav>
      </div>

      {/* Content Area */}
      <div className="pt-2">
        <Outlet />
      </div>
    </div>
  )
}
