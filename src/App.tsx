import { lazy, Suspense } from 'react'
import { createBrowserRouter, RouterProvider, Navigate } from 'react-router-dom'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'

import { AppShell } from './components/layout/AppShell'
import { PageLoader } from './components/ui/Skeleton'
import { HomePage } from './pages/HomePage'
import { NotFoundPage } from './pages/NotFoundPage'

// Lazy loaded features
const MarketplacePage = lazy(() => import('./features/marketplace/pages/MarketplacePage').then(m => ({ default: m.MarketplacePage })))
const ProductDetailPage = lazy(() => import('./features/marketplace/pages/ProductDetailPage').then(m => ({ default: m.ProductDetailPage })))

const CommunityPage = lazy(() => import('./features/community/pages/CommunityPage').then(m => ({ default: m.CommunityPage })))
const PostDetailPage = lazy(() => import('./features/community/pages/PostDetailPage').then(m => ({ default: m.PostDetailPage })))

const CollectionLayout = lazy(() => import('./features/collection/components/CollectionLayout').then(m => ({ default: m.CollectionLayout })))
const CollectionPage = lazy(() => import('./features/collection/pages/CollectionPage').then(m => ({ default: m.CollectionPage })))

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: 1,
      staleTime: 5 * 60 * 1000, // 5 minutes
    },
  },
})

const router = createBrowserRouter([
  {
    path: '/',
    element: <AppShell />,
    errorElement: <NotFoundPage />,
    children: [
      {
        index: true,
        element: <HomePage />,
      },
      {
        path: 'marketplace',
        children: [
          {
            index: true,
            element: (
              <Suspense fallback={<PageLoader />}>
                <MarketplacePage />
              </Suspense>
            ),
          },
          {
            path: ':id',
            element: (
              <Suspense fallback={<PageLoader />}>
                <ProductDetailPage />
              </Suspense>
            ),
          },
        ],
      },
      {
        path: 'community',
        children: [
          {
            index: true,
            element: (
              <Suspense fallback={<PageLoader />}>
                <CommunityPage />
              </Suspense>
            ),
          },
          {
            path: ':id',
            element: (
              <Suspense fallback={<PageLoader />}>
                <PostDetailPage />
              </Suspense>
            ),
          },
        ],
      },
      {
        path: 'collection',
        element: (
          <Suspense fallback={<PageLoader />}>
            <CollectionLayout />
          </Suspense>
        ),
        children: [
          {
            index: true,
            element: <Navigate to="/collection/owned" replace />,
          },
          {
            path: 'owned',
            element: <CollectionPage type="owned" />,
          },
          {
            path: 'wishlist',
            element: <CollectionPage type="wishlist" />,
          },
          {
            path: 'selling',
            element: <CollectionPage type="selling" />,
          },
        ],
      },
      {
        path: '*',
        element: <NotFoundPage />,
      },
    ],
  },
])

export function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <RouterProvider router={router} />
      <ReactQueryDevtools initialIsOpen={false} />
    </QueryClientProvider>
  )
}
