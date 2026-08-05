import communityData from '@/data/community.json'
import type { CommunityPost, CommunityFilters } from '@/types'
import { delay, matchesSearch } from '@/utils'

const POSTS = communityData as CommunityPost[]

const MOCK_DELAY = 600

export const communityService = {
  /** Get all posts with optional filtering */
  async getPosts(filters?: Partial<CommunityFilters>): Promise<CommunityPost[]> {
    await delay(MOCK_DELAY)

    let posts = [...POSTS]

    if (filters?.search) {
      const q = filters.search
      posts = posts.filter(
        post =>
          matchesSearch(post.title, q) ||
          matchesSearch(post.content, q) ||
          matchesSearch(post.author.name, q) ||
          matchesSearch(post.author.username, q) ||
          post.tags.some(tag => matchesSearch(tag, q))
      )
    }

    if (filters?.category && filters.category !== 'All') {
      posts = posts.filter(post => post.category === filters.category)
    }

    // Sort by newest by default
    posts.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())

    return posts
  },

  /** Get a single post by ID */
  async getPostById(id: string): Promise<CommunityPost | null> {
    await delay(400)
    return POSTS.find(post => post.id === id) ?? null
  },

  /** Get related posts (same category, different ID) */
  async getRelatedPosts(id: string, category: string, limit = 3): Promise<CommunityPost[]> {
    await delay(300)
    return POSTS.filter(post => post.id !== id && post.category === category).slice(0, limit)
  },

  /** Get trending posts (most likes) */
  async getTrendingPosts(limit = 5): Promise<CommunityPost[]> {
    await delay(400)
    return [...POSTS].sort((a, b) => b.likes - a.likes).slice(0, limit)
  },
}
