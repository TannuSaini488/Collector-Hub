import { Link } from 'react-router-dom'
import { ArrowRight, ShoppingBag, Users, Archive, Gem } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { useQuery } from '@tanstack/react-query'
import { marketplaceService } from '@/features/marketplace/services/marketplaceService'
import { communityService } from '@/features/community/services/communityService'
import { MarketplaceCard } from '@/features/marketplace/components/MarketplaceCard'
import { PostCard } from '@/features/community/components/PostCard'
import { MarketplaceCardSkeleton, PostCardSkeleton } from '@/components/ui/Skeleton'

export function HomePage() {
  const { data: featuredItems, isLoading: isFeaturedLoading } = useQuery({
    queryKey: ['featured-items'],
    queryFn: () => marketplaceService.getFeaturedItems(4),
  })

  const { data: trendingPosts, isLoading: isTrendingLoading } = useQuery({
    queryKey: ['trending-posts'],
    queryFn: () => communityService.getTrendingPosts(2),
  })

  return (
    <div className="space-y-16 pb-12 animate-fade-in">
      {/* Hero Section */}
      <section className="relative overflow-hidden rounded-3xl border border-slate-700/50 bg-slate-800/30 px-6 py-16 sm:px-12 sm:py-24 text-center">
        {/* Abstract Background Elements */}
        <div className="absolute -top-24 -left-24 h-64 w-64 rounded-full bg-indigo-500/10 blur-3xl" />
        <div className="absolute -bottom-24 -right-24 h-64 w-64 rounded-full bg-emerald-500/10 blur-3xl" />
        
        <div className="relative mx-auto max-w-3xl space-y-6">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-indigo-600 shadow-xl shadow-indigo-500/20 mb-8">
            <Gem className="h-8 w-8 text-white" />
          </div>
          <h1 className="font-display text-4xl font-bold tracking-tight text-slate-100 sm:text-6xl text-balance">
            The Ultimate Hub for <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-emerald-400">Passionate Collectors</span>
          </h1>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto text-balance">
            Discover rare items, connect with enthusiasts, and curate your personal collection in one beautiful, seamless experience.
          </p>
          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/marketplace">
              <Button size="lg" className="w-full sm:w-auto text-base" rightIcon={<ArrowRight className="h-5 w-5" />}>
                Explore Marketplace
              </Button>
            </Link>
            <Link to="/community">
              <Button variant="secondary" size="lg" className="w-full sm:w-auto text-base">
                Join the Community
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="grid sm:grid-cols-3 gap-6">
        <div className="rounded-2xl border border-slate-700/50 bg-slate-800/30 p-8 space-y-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-500/20 text-indigo-400">
            <ShoppingBag className="h-6 w-6" />
          </div>
          <h3 className="text-xl font-bold text-slate-100">Marketplace</h3>
          <p className="text-slate-400">Buy and sell rare collectibles with a worldwide community of enthusiasts.</p>
        </div>
        <div className="rounded-2xl border border-slate-700/50 bg-slate-800/30 p-8 space-y-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-500/20 text-emerald-400">
            <Users className="h-6 w-6" />
          </div>
          <h3 className="text-xl font-bold text-slate-100">Community</h3>
          <p className="text-slate-400">Share your latest finds, discuss trends, and connect with like-minded people.</p>
        </div>
        <div className="rounded-2xl border border-slate-700/50 bg-slate-800/30 p-8 space-y-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-500/20 text-amber-400">
            <Archive className="h-6 w-6" />
          </div>
          <h3 className="text-xl font-bold text-slate-100">Collection</h3>
          <p className="text-slate-400">Manage your inventory, curate your wishlist, and track your selling items.</p>
        </div>
      </section>

      {/* Featured Items */}
      <section className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-2xl font-bold text-slate-100">Featured Collectibles</h2>
          <Link to="/marketplace" className="text-sm font-medium text-indigo-400 hover:text-indigo-300">
            View all &rarr;
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 xl:gap-6">
          {isFeaturedLoading ? (
            Array.from({ length: 4 }).map((_, i) => <MarketplaceCardSkeleton key={i} />)
          ) : (
            featuredItems?.map(item => <MarketplaceCard key={item.id} item={item} />)
          )}
        </div>
      </section>

      {/* Trending Community */}
      <section className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-2xl font-bold text-slate-100">Trending in Community</h2>
          <Link to="/community" className="text-sm font-medium text-indigo-400 hover:text-indigo-300">
            Join discussion &rarr;
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {isTrendingLoading ? (
            Array.from({ length: 2 }).map((_, i) => <PostCardSkeleton key={i} />)
          ) : (
            trendingPosts?.map(post => <PostCard key={post.id} post={post} />)
          )}
        </div>
      </section>
    </div>
  )
}
