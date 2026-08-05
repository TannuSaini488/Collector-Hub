import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { STORAGE_KEYS } from '@/constants'
import type { Toast, ToastVariant, Theme } from '@/types'
import { generateId } from '@/utils'

// ===== UI Store =====
interface UIStore {
  theme: Theme
  toasts: Toast[]
  isMobileMenuOpen: boolean
  toggleTheme: () => void
  setTheme: (theme: Theme) => void
  addToast: (message: string, variant: ToastVariant, duration?: number) => string
  removeToast: (id: string) => void
  setMobileMenuOpen: (open: boolean) => void
}

export const useUIStore = create<UIStore>()(
  persist(
    (set) => ({
      theme: 'dark',
      toasts: [],
      isMobileMenuOpen: false,

      toggleTheme: () =>
        set(state => ({ theme: state.theme === 'dark' ? 'light' : 'dark' })),

      setTheme: theme => set({ theme }),

      addToast: (message, variant = 'info', duration = 3500) => {
        const id = generateId()
        set(state => {
          const trimmed = state.toasts.length >= 3 ? state.toasts.slice(1) : state.toasts
          return { toasts: [...trimmed, { id, message, variant, duration }] }
        })
        setTimeout(() => {
          set(state => ({ toasts: state.toasts.filter(t => t.id !== id) }))
        }, duration)
        return id
      },

      removeToast: id => {
        set(state => ({ toasts: state.toasts.filter(t => t.id !== id) }))
      },

      setMobileMenuOpen: open => set({ isMobileMenuOpen: open }),
    }),
    {
      name: STORAGE_KEYS.THEME,
      partialize: state => ({ theme: state.theme }),
    }
  )
)

// ===== Community Store (session state - no persistence needed for this data) =====
interface CommunityStore {
  likedPosts: string[]
  savedPosts: string[]
  toggleLike: (id: string) => 'liked' | 'unliked'
  toggleSave: (id: string) => 'saved' | 'unsaved'
  isLiked: (id: string) => boolean
  isSaved: (id: string) => boolean
}

export const useCommunityStore = create<CommunityStore>()(
  persist(
    (set, get) => ({
      likedPosts: [],
      savedPosts: [],

      toggleLike: id => {
        let result: 'liked' | 'unliked' = 'liked'
        set(state => {
          const isLiked = state.likedPosts.includes(id)
          result = isLiked ? 'unliked' : 'liked'
          return {
            likedPosts: isLiked ? state.likedPosts.filter(p => p !== id) : [...state.likedPosts, id],
          }
        })
        return result
      },

      toggleSave: id => {
        let result: 'saved' | 'unsaved' = 'saved'
        set(state => {
          const isSaved = state.savedPosts.includes(id)
          result = isSaved ? 'unsaved' : 'saved'
          return {
            savedPosts: isSaved ? state.savedPosts.filter(p => p !== id) : [...state.savedPosts, id],
          }
        })
        return result
      },

      isLiked: id => get().likedPosts.includes(id),
      isSaved: id => get().savedPosts.includes(id),
    }),
    {
      name: STORAGE_KEYS.COMMUNITY,
    }
  )
)
