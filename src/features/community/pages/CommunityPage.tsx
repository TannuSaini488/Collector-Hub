import { useState, useMemo } from 'react'
import { useQuery } from '@tanstack/react-query'
import { MessageSquareOff } from 'lucide-react'
import { communityService } from '../services/communityService'
import { PostCard } from '../components/PostCard'
import { SearchBar } from '@/components/ui/SearchBar'
import { Button } from '@/components/ui/Button'
import { EmptyState } from '@/components/ui/EmptyState'
import { PostCardSkeleton } from '@/components/ui/Skeleton'
import { COMMUNITY_CATEGORIES } from '@/constants'
import { useDebounce } from '@/hooks'
import { SEARCH_DEBOUNCE_MS } from '@/constants'
import { cn } from '@/utils'
import type { CommunityCategory } from '@/types'

export function CommunityPage() {
  const [search, setSearch] = useState('')
  const debouncedSearch = useDebounce(search, SEARCH_DEBOUNCE_MS)
  const [activeCategory, setActiveCategory] = useState<CommunityCategory | 'All'>('All')

  const queryParams = useMemo(() => ({
    search: debouncedSearch,
    category: activeCategory,
  }), [debouncedSearch, activeCategory])

  const { data: posts, isLoading, error, refetch } = useQuery({
    queryKey: ['community', queryParams],
    queryFn: () => communityService.getPosts(queryParams),
    staleTime: 5 * 60 * 1000,
  })

  // Horizontal scrolling tabs for categories
  const tabs = ['All', ...COMMUNITY_CATEGORIES]

  return (
    <div className="max-w-4xl mx-auto space-y-6 lg:space-y-8">
      {/* Header & Search */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-display text-2xl font-bold text-slate-100">Community</h1>
          <p className="text-sm text-slate-400 mt-1">Connect with collectors worldwide</p>
        </div>
        <div className="w-full sm:w-72">
          <SearchBar
            value={search}
            onChange={setSearch}
            placeholder="Search posts, tags, users..."
          />
        </div>
      </div>

      {/* Category Tabs */}
      <div className="-mx-4 px-4 sm:mx-0 sm:px-0">
        <div className="flex items-center gap-2 overflow-x-auto pb-2 pt-1 no-scrollbar sm:pb-0">
          {tabs.map(tab => (
            <button
              key={tab}
              onClick={() => setActiveCategory(tab as CommunityCategory | 'All')}
              className={cn(
                'shrink-0 rounded-full px-4 py-2 text-sm font-medium transition-colors',
                activeCategory === tab
                  ? 'bg-indigo-600 text-white shadow-sm shadow-indigo-500/25'
                  : 'bg-slate-800 text-slate-400 hover:bg-slate-700 hover:text-slate-200'
              )}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Feed Content */}
      <div className="space-y-6">
        {error ? (
          <EmptyState
            icon={<MessageSquareOff className="h-8 w-8" />}
            title="Failed to load feed"
            description="There was a problem communicating with the server."
            action={<Button onClick={() => refetch()}>Try Again</Button>}
          />
        ) : isLoading ? (
          <div className="space-y-6">
            {Array.from({ length: 4 }).map((_, i) => (
              <PostCardSkeleton key={i} />
            ))}
          </div>
        ) : posts?.length === 0 ? (
          <EmptyState
            icon={<MessageSquareOff className="h-8 w-8" />}
            title="No posts found"
            description={
              search
                ? `No results for "${search}" in ${activeCategory}.`
                : `No posts yet in ${activeCategory}.`
            }
            action={
              <Button
                variant="secondary"
                onClick={() => {
                  setSearch('')
                  setActiveCategory('All')
                }}
              >
                Clear all filters
              </Button>
            }
          />
        ) : (
          <div className="space-y-6">
            {posts?.map(post => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
