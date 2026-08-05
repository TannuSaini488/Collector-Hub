import { useState, useMemo } from 'react'
import { useQuery } from '@tanstack/react-query'
import { Filter, SlidersHorizontal } from 'lucide-react'
import { marketplaceService } from '../services/marketplaceService'
import { MarketplaceCard } from '../components/MarketplaceCard'
import { MarketplaceFilterPanel, type FilterState } from '../components/MarketplaceFilterPanel'
import { SearchBar } from '@/components/ui/SearchBar'
import { Button } from '@/components/ui/Button'
import { EmptyState } from '@/components/ui/EmptyState'
import { MarketplaceCardSkeleton } from '@/components/ui/Skeleton'
import { Modal } from '@/components/ui/Modal'
import { Tag } from '@/components/ui/Badge'
import { useDebounce } from '@/hooks'
import { SEARCH_DEBOUNCE_MS } from '@/constants'

const DEFAULT_FILTERS: FilterState = {
  categories: [],
  conditions: [],
  sortBy: 'newest',
}

export function MarketplacePage() {
  const [search, setSearch] = useState('')
  const debouncedSearch = useDebounce(search, SEARCH_DEBOUNCE_MS)
  const [filters, setFilters] = useState<FilterState>(DEFAULT_FILTERS)
  const [isMobileFiltersOpen, setIsMobileFiltersOpen] = useState(false)

  // Memoize the query key so React Query knows exactly when to refetch
  const queryParams = useMemo(() => ({
    search: debouncedSearch,
    ...filters,
  }), [debouncedSearch, filters])

  const { data: items, isLoading, error, refetch } = useQuery({
    queryKey: ['marketplace', queryParams],
    queryFn: () => marketplaceService.getListings(queryParams),
    staleTime: 5 * 60 * 1000, // 5 minutes
  })

  const hasActiveFilters = filters.categories.length > 0 || filters.conditions.length > 0
  
  const removeCategory = (category: string) => {
    setFilters(prev => ({
      ...prev,
      categories: prev.categories.filter(c => c !== category)
    }))
  }

  const removeCondition = (condition: string) => {
    setFilters(prev => ({
      ...prev,
      conditions: prev.conditions.filter(c => c !== condition)
    }))
  }

  return (
    <div className="flex flex-col gap-6 lg:flex-row lg:gap-8">
      {/* Desktop Filters Sidebar */}
      <aside className="hidden w-64 shrink-0 lg:block">
        <div className="sticky top-24 rounded-2xl border border-slate-700/50 bg-slate-800/30 p-6">
          <MarketplaceFilterPanel
            filters={filters}
            onChange={setFilters}
            onClear={() => setFilters(DEFAULT_FILTERS)}
          />
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 space-y-6 min-w-0">
        {/* Header / Search */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex-1 w-full sm:max-w-md">
            <SearchBar
              value={search}
              onChange={setSearch}
              placeholder="Search items, sellers, tags..."
            />
          </div>
          
          <Button
            variant="secondary"
            onClick={() => setIsMobileFiltersOpen(true)}
            className="lg:hidden w-full sm:w-auto"
            leftIcon={<SlidersHorizontal className="h-4 w-4" />}
          >
            Filters {hasActiveFilters && '(Active)'}
          </Button>
        </div>

        {/* Active Filter Tags */}
        {hasActiveFilters && (
          <div className="flex flex-wrap gap-2">
            {filters.categories.map(cat => (
              <Tag key={cat} onRemove={() => removeCategory(cat)}>{cat}</Tag>
            ))}
            {filters.conditions.map(cond => (
              <Tag key={cond} onRemove={() => removeCondition(cond)}>{cond}</Tag>
            ))}
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setFilters({ ...filters, categories: [], conditions: [] })}
              className="h-6 text-xs text-slate-400"
            >
              Clear filters
            </Button>
          </div>
        )}

        {/* Grid / Content */}
        {error ? (
          <EmptyState
            icon={<Filter className="h-8 w-8" />}
            title="Failed to load items"
            description="There was a problem communicating with the server."
            action={<Button onClick={() => refetch()}>Try Again</Button>}
          />
        ) : isLoading ? (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:gap-6">
            {Array.from({ length: 6 }).map((_, i) => (
              <MarketplaceCardSkeleton key={i} />
            ))}
          </div>
        ) : items?.length === 0 ? (
          <EmptyState
            icon={<Filter className="h-8 w-8" />}
            title="No items found"
            description="Try adjusting your search or filters to find what you're looking for."
            action={
              <Button
                variant="secondary"
                onClick={() => {
                  setSearch('')
                  setFilters(DEFAULT_FILTERS)
                }}
              >
                Clear all filters
              </Button>
            }
          />
        ) : (
          <div className="space-y-4">
            <p className="text-sm text-slate-400">
              Showing <span className="font-medium text-slate-200">{items?.length}</span> results
            </p>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:gap-6">
              {items?.map(item => (
                <MarketplaceCard key={item.id} item={item} />
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Mobile Filters Modal */}
      <Modal
        isOpen={isMobileFiltersOpen}
        onClose={() => setIsMobileFiltersOpen(false)}
        title="Filters"
        size="md"
        className="lg:hidden"
      >
        <MarketplaceFilterPanel
          filters={filters}
          onChange={setFilters}
          onClear={() => setFilters(DEFAULT_FILTERS)}
        />
        <div className="mt-6 border-t border-slate-700/50 pt-6">
          <Button
            className="w-full"
            onClick={() => setIsMobileFiltersOpen(false)}
          >
            Apply Filters
          </Button>
        </div>
      </Modal>
    </div>
  )
}
