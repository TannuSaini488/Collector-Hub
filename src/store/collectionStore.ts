import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { STORAGE_KEYS } from '@/constants'
import { generateId } from '@/utils'
import type { CollectionItem, CollectionType, MarketplaceItem } from '@/types'

interface CollectionStore {
  owned: CollectionItem[]
  wishlist: CollectionItem[]
  selling: CollectionItem[]
  addItem: (type: CollectionType, item: MarketplaceItem) => { success: boolean; message: string }
  removeItem: (type: CollectionType, id: string) => void
  moveItem: (from: CollectionType, to: CollectionType, id: string) => { success: boolean; message: string }
  isInCollection: (type: CollectionType, id: string) => boolean
  getItemCollection: (id: string) => CollectionType | null
  clearCollection: (type: CollectionType) => void
}

export const useCollectionStore = create<CollectionStore>()(
  persist(
    (set, get) => ({
      owned: [],
      wishlist: [],
      selling: [],

      addItem: (type, item) => {
        const state = get()
        const collection = state[type]
        const alreadyIn = collection.some(i => i.id === item.id)

        if (alreadyIn) {
          const labels: Record<CollectionType, string> = {
            owned: 'Owned',
            wishlist: 'Wishlist',
            selling: 'Selling',
          }
          return { success: false, message: `Already in your ${labels[type]} collection` }
        }

        const collectionItem: CollectionItem = {
          ...item,
          addedAt: new Date().toISOString(),
          collectionType: type,
        }

        set(state => ({ [type]: [...state[type], collectionItem] }))

        const labels: Record<CollectionType, string> = {
          owned: 'Owned',
          wishlist: 'Wishlist',
          selling: 'Selling',
        }
        return { success: true, message: `Added to ${labels[type]}` }
      },

      removeItem: (type, id) => {
        set(state => ({
          [type]: state[type].filter(item => item.id !== id),
        }))
      },

      moveItem: (from, to, id) => {
        const state = get()
        const item = state[from].find(i => i.id === id)
        if (!item) return { success: false, message: 'Item not found' }

        const alreadyInTarget = state[to].some(i => i.id === id)
        if (alreadyInTarget) {
          const labels: Record<CollectionType, string> = {
            owned: 'Owned',
            wishlist: 'Wishlist',
            selling: 'Selling',
          }
          return { success: false, message: `Already in your ${labels[to]} collection` }
        }

        const updatedItem: CollectionItem = {
          ...item,
          collectionType: to,
          addedAt: new Date().toISOString(),
        }

        set(state => ({
          [from]: state[from].filter(i => i.id !== id),
          [to]: [...state[to], updatedItem],
        }))

        const labels: Record<CollectionType, string> = {
          owned: 'Owned',
          wishlist: 'Wishlist',
          selling: 'Selling',
        }
        return { success: true, message: `Moved to ${labels[to]}` }
      },

      isInCollection: (type, id) => {
        return get()[type].some(item => item.id === id)
      },

      getItemCollection: id => {
        const state = get()
        if (state.owned.some(i => i.id === id)) return 'owned'
        if (state.wishlist.some(i => i.id === id)) return 'wishlist'
        if (state.selling.some(i => i.id === id)) return 'selling'
        return null
      },

      clearCollection: type => {
        set({ [type]: [] })
      },
    }),
    {
      name: STORAGE_KEYS.COLLECTION,
    }
  )
)

// Selector helpers
export const selectOwnedCount = (state: CollectionStore) => state.owned.length
export const selectWishlistCount = (state: CollectionStore) => state.wishlist.length
export const selectSellingCount = (state: CollectionStore) => state.selling.length
export const selectTotalCount = (state: CollectionStore) =>
  state.owned.length + state.wishlist.length + state.selling.length

// Suppress unused import warning
void generateId
