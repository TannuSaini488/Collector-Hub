// ===== Marketplace Types =====
export interface MarketplaceItem {
  id: string
  title: string
  category: MarketplaceCategory
  condition: ItemCondition
  price: number
  seller: string
  sellerAvatar?: string
  listedAt: string
  images: string[]
  description: string
  tags: string[]
  isFeatured?: boolean
}

export type MarketplaceCategory =
  | 'Sports Cards'
  | 'Comics'
  | 'Stamps'
  | 'Coins'
  | 'Vinyl Records'
  | 'Action Figures'
  | 'Vintage Games'
  | 'Memorabilia'
  | 'Pokémon'
  | 'Artwork'
  | 'Toys'

export type ItemCondition = 'Mint' | 'Near Mint' | 'Excellent' | 'Good' | 'Fair' | 'Poor'

export type SortOption = 'newest' | 'price-asc' | 'price-desc' | 'popular'

export interface MarketplaceFilters {
  search: string
  categories: MarketplaceCategory[]
  conditions: ItemCondition[]
  priceRange: [number, number]
  sortBy: SortOption
}

// ===== Community Types =====
export interface CommunityAuthor {
  id: string
  name: string
  username: string
  avatar: string
}

export interface CommunityPost {
  id: string
  author: CommunityAuthor
  title: string
  content: string
  category: CommunityCategory
  images: string[]
  likes: number
  comments: number
  createdAt: string
  tags: string[]
}

export type CommunityCategory =
  | 'Pokémon'
  | 'Sports Cards'
  | 'Comics'
  | 'Coins'
  | 'Vinyl'
  | 'Action Figures'
  | 'Vintage'
  | 'General'
  | 'Artwork'
  | 'Stamps'

export interface CommunityFilters {
  search: string
  category: CommunityCategory | 'All'
}

// ===== Collection Types =====
export type CollectionType = 'owned' | 'wishlist' | 'selling'

export interface CollectionItem extends MarketplaceItem {
  addedAt: string
  collectionType: CollectionType
  notes?: string
}

export interface CollectionFilters {
  search: string
  category: MarketplaceCategory | 'All'
  sortBy: CollectionSortOption
}

export type CollectionSortOption = 'newest' | 'oldest' | 'price-asc' | 'price-desc' | 'name-asc'

// ===== Toast Types =====
export type ToastVariant = 'success' | 'error' | 'info' | 'warning'

export interface Toast {
  id: string
  message: string
  variant: ToastVariant
  duration?: number
}

// ===== UI Types =====
export type Theme = 'dark' | 'light'

export interface Breadcrumb {
  label: string
  href?: string
}

// ===== Async State Types =====
export interface AsyncState<T> {
  data: T | null
  isLoading: boolean
  error: string | null
}
