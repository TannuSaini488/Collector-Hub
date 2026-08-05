import type { MarketplaceCategory, ItemCondition, CommunityCategory, SortOption } from '@/types'

// ===== Routes =====
export const ROUTES = {
  HOME: '/',
  MARKETPLACE: '/marketplace',
  MARKETPLACE_DETAIL: '/marketplace/:id',
  COMMUNITY: '/community',
  COMMUNITY_DETAIL: '/community/:id',
  COLLECTION: '/collection',
  COLLECTION_OWNED: '/collection/owned',
  COLLECTION_WISHLIST: '/collection/wishlist',
  COLLECTION_SELLING: '/collection/selling',
  NOT_FOUND: '*',
} as const

// ===== Marketplace Categories =====
export const MARKETPLACE_CATEGORIES: MarketplaceCategory[] = [
  'Sports Cards',
  'Comics',
  'Stamps',
  'Coins',
  'Vinyl Records',
  'Action Figures',
  'Vintage Games',
  'Memorabilia',
  'Pokémon',
  'Artwork',
  'Toys',
]

// ===== Item Conditions =====
export const ITEM_CONDITIONS: ItemCondition[] = [
  'Mint',
  'Near Mint',
  'Excellent',
  'Good',
  'Fair',
  'Poor',
]

// ===== Community Categories =====
export const COMMUNITY_CATEGORIES: CommunityCategory[] = [
  'Pokémon',
  'Sports Cards',
  'Comics',
  'Coins',
  'Vinyl',
  'Action Figures',
  'Vintage',
  'General',
  'Artwork',
  'Stamps',
]

// ===== Sort Options =====
export const SORT_OPTIONS: { label: string; value: SortOption }[] = [
  { label: 'Newest First', value: 'newest' },
  { label: 'Price: Low to High', value: 'price-asc' },
  { label: 'Price: High to Low', value: 'price-desc' },
  { label: 'Most Popular', value: 'popular' },
]

// ===== Condition Colors =====
export const CONDITION_COLORS: Record<ItemCondition, string> = {
  Mint: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30',
  'Near Mint': 'bg-green-500/20 text-green-400 border-green-500/30',
  Excellent: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
  Good: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
  Fair: 'bg-orange-500/20 text-orange-400 border-orange-500/30',
  Poor: 'bg-red-500/20 text-red-400 border-red-500/30',
}

// ===== Category Colors =====
export const CATEGORY_COLORS: Record<string, string> = {
  'Sports Cards': 'bg-blue-500/20 text-blue-400',
  Comics: 'bg-yellow-500/20 text-yellow-400',
  Stamps: 'bg-purple-500/20 text-purple-400',
  Coins: 'bg-amber-500/20 text-amber-400',
  'Vinyl Records': 'bg-pink-500/20 text-pink-400',
  'Action Figures': 'bg-indigo-500/20 text-indigo-400',
  'Vintage Games': 'bg-teal-500/20 text-teal-400',
  Memorabilia: 'bg-orange-500/20 text-orange-400',
  'Pokémon': 'bg-red-500/20 text-red-400',
  Artwork: 'bg-fuchsia-500/20 text-fuchsia-400',
  Toys: 'bg-cyan-500/20 text-cyan-400',
  Vinyl: 'bg-pink-500/20 text-pink-400',
  Vintage: 'bg-teal-500/20 text-teal-400',
  General: 'bg-slate-500/20 text-slate-400',
}

// ===== LocalStorage Keys =====
export const STORAGE_KEYS = {
  COLLECTION: 'collectors_hub_collection',
  COMMUNITY: 'collectors_hub_community',
  THEME: 'collectors_hub_theme',
} as const

// ===== Debounce Delay =====
export const SEARCH_DEBOUNCE_MS = 300

// ===== Toast Duration =====
export const TOAST_DURATION_MS = 3500

// ===== Fallback Image =====
export const FALLBACK_IMAGE = 'data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'400\' height=\'300\' viewBox=\'0 0 400 300\'%3E%3Crect width=\'400\' height=\'300\' fill=\'%231e293b\'/%3E%3Ctext x=\'50%25\' y=\'50%25\' font-family=\'Inter,sans-serif\' font-size=\'14\' fill=\'%2364748b\' text-anchor=\'middle\' dy=\'.3em\'%3ENo Image%3C/text%3E%3C/svg%3E'
