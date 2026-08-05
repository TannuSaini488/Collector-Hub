import marketplaceData from '@/data/marketplace.json'
import type { MarketplaceItem, MarketplaceFilters } from '@/types'
import { delay, matchesSearch } from '@/utils'

const ITEMS = marketplaceData as MarketplaceItem[]

/** Simulate network latency */
const MOCK_DELAY = 600

export const marketplaceService = {
  /** Get all listings with optional filtering */
  async getListings(filters?: Partial<MarketplaceFilters>): Promise<MarketplaceItem[]> {
    await delay(MOCK_DELAY)

    let items = [...ITEMS]

    if (filters?.search) {
      const q = filters.search
      items = items.filter(
        item =>
          matchesSearch(item.title, q) ||
          matchesSearch(item.description, q) ||
          matchesSearch(item.seller, q) ||
          item.tags.some(tag => matchesSearch(tag, q)) ||
          matchesSearch(item.category, q)
      )
    }

    if (filters?.categories && filters.categories.length > 0) {
      items = items.filter(item => filters.categories!.includes(item.category))
    }

    if (filters?.conditions && filters.conditions.length > 0) {
      items = items.filter(item => filters.conditions!.includes(item.condition))
    }

    if (filters?.priceRange) {
      const [min, max] = filters.priceRange
      items = items.filter(item => item.price >= min && item.price <= max)
    }

    switch (filters?.sortBy) {
      case 'price-asc':
        items.sort((a, b) => a.price - b.price)
        break
      case 'price-desc':
        items.sort((a, b) => b.price - a.price)
        break
      case 'newest':
        items.sort((a, b) => new Date(b.listedAt).getTime() - new Date(a.listedAt).getTime())
        break
      case 'popular':
        items.sort((a, b) => (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0))
        break
      default:
        items.sort((a, b) => new Date(b.listedAt).getTime() - new Date(a.listedAt).getTime())
    }

    return items
  },

  /** Get a single listing by ID */
  async getListingById(id: string): Promise<MarketplaceItem | null> {
    await delay(400)
    return ITEMS.find(item => item.id === id) ?? null
  },

  /** Get related items (same category, different ID) */
  async getRelatedItems(id: string, category: string, limit = 4): Promise<MarketplaceItem[]> {
    await delay(300)
    return ITEMS.filter(item => item.id !== id && item.category === category).slice(0, limit)
  },

  /** Get featured items */
  async getFeaturedItems(limit = 6): Promise<MarketplaceItem[]> {
    await delay(400)
    return ITEMS.filter(item => item.isFeatured).slice(0, limit)
  },

  /** Get price range for all items */
  getPriceRange(): [number, number] {
    const prices = ITEMS.map(i => i.price)
    return [Math.min(...prices), Math.max(...prices)]
  },
}
