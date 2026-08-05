import { useState, useMemo } from 'react'
import { Link } from 'react-router-dom'
import { Archive, Plus, Trash2 } from 'lucide-react'
import type { CollectionType, CollectionSortOption } from '@/types'
import { useCollectionStore } from '@/store/collectionStore'
import { CollectionCard } from '../components/CollectionCard'
import { SearchBar } from '@/components/ui/SearchBar'
import { Select } from '@/components/ui/Select'
import { Button } from '@/components/ui/Button'
import { EmptyState } from '@/components/ui/EmptyState'
import { matchesSearch } from '@/utils'
import { MARKETPLACE_CATEGORIES, ITEM_CONDITIONS } from '@/constants'
import { useUIStore } from '@/store/uiStore'
import { useToastActions } from '@/hooks'

interface CollectionPageProps {
  type: CollectionType
}

export function CollectionPage({ type }: CollectionPageProps) {
  const [search, setSearch] = useState('')
  const [sortBy, setSortBy] = useState<CollectionSortOption>('newest')

  const [category, setCategory] = useState<string>('all')
  const [condition, setCondition] = useState<string>('all')

  const items = useCollectionStore(state => state[type])
  const clearCollection = useCollectionStore(state => state.clearCollection)
  const addToast = useUIStore(state => state.addToast)
  const toast = useToastActions(addToast)

  const filteredItems = useMemo(() => {
    let result = [...items]

    if (search) {
      result = result.filter(
        item =>
          matchesSearch(item.title, search) ||
          matchesSearch(item.category, search) ||
          matchesSearch(item.condition, search)
      )
    }

    if (category !== 'all') {
      result = result.filter(item => item.category === category)
    }

    if (condition !== 'all') {
      result = result.filter(item => item.condition === condition)
    }

    switch (sortBy) {
      case 'newest':
        result.sort((a, b) => new Date(b.addedAt).getTime() - new Date(a.addedAt).getTime())
        break
      case 'oldest':
        result.sort((a, b) => new Date(a.addedAt).getTime() - new Date(b.addedAt).getTime())
        break
      case 'price-asc':
        result.sort((a, b) => a.price - b.price)
        break
      case 'price-desc':
        result.sort((a, b) => b.price - a.price)
        break
      case 'name-asc':
        result.sort((a, b) => a.title.localeCompare(b.title))
        break
    }

    return result
  }, [items, search, sortBy, category, condition])

  const handleClearAll = () => {
    if (window.confirm(`Are you sure you want to remove all items from this collection? This action cannot be undone.`)) {
      clearCollection(type)
      toast.info(`Cleared all items from collection`)
    }
  }

  const typeLabels = {
    owned: 'Owned',
    wishlist: 'Wishlist',
    selling: 'Selling'
  }

  if (items.length === 0) {
    return (
      <EmptyState
        icon={<Archive className="h-8 w-8" />}
        title={`Your ${typeLabels[type]} collection is empty`}
        description={`You haven't added any items to your ${typeLabels[type]} collection yet.`}
        action={
          <Link to="/marketplace">
            <Button leftIcon={<Plus className="h-4 w-4" />}>
              Browse Marketplace
            </Button>
          </Link>
        }
      />
    )
  }

  return (
    <div className="space-y-6">
      {/* Controls */}
      <div className="flex flex-col gap-4 bg-slate-800/30 p-4 rounded-xl border border-slate-700/50">
        <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
          <div className="w-full sm:w-80">
            <SearchBar
              value={search}
              onChange={setSearch}
              placeholder="Search this collection..."
            />
          </div>
          
          <div className="flex items-center gap-3 w-full sm:w-auto">
            <Button
              variant="ghost"
              size="icon"
              onClick={handleClearAll}
              aria-label="Clear collection"
              className="text-slate-400 hover:text-red-400 hover:bg-red-500/10 shrink-0 ml-auto sm:ml-0"
              title="Clear entire collection"
            >
              <Trash2 className="h-5 w-5" />
            </Button>
          </div>
        </div>

        {/* Filters */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 border-t border-slate-700/50 pt-4">
          <Select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            aria-label="Filter by category"
          >
            <option value="all">All Categories</option>
            {MARKETPLACE_CATEGORIES.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </Select>
          
          <Select
            value={condition}
            onChange={(e) => setCondition(e.target.value)}
            aria-label="Filter by condition"
          >
            <option value="all">All Conditions</option>
            {ITEM_CONDITIONS.map(cond => (
              <option key={cond} value={cond}>{cond}</option>
            ))}
          </Select>

          <Select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as CollectionSortOption)}
            aria-label="Sort collection"
          >
            <option value="newest">Recently Added</option>
            <option value="oldest">Oldest First</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="name-asc">Name: A to Z</option>
          </Select>
        </div>
      </div>

      {/* Grid */}
      {filteredItems.length === 0 ? (
        <EmptyState
          title="No items found"
          description={`No items match "${search}" in your ${typeLabels[type]} collection.`}
          action={<Button variant="secondary" onClick={() => setSearch('')}>Clear Search</Button>}
        />
      ) : (
        <div className="space-y-4">
          <p className="text-sm text-slate-400">
            Showing <span className="font-medium text-slate-200">{filteredItems.length}</span> items
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-6">
            {filteredItems.map(item => (
              <CollectionCard key={item.id} item={item} />
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
