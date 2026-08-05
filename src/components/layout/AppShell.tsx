import type { ReactNode } from 'react'
import { Outlet } from 'react-router-dom'
import { Navbar, MobileBottomNav } from './Navbar'
import { ToastContainer } from '@/components/ui/Toast'
import { useUIStore } from '@/store/uiStore'

interface AppShellProps {
  children?: ReactNode
}

export function AppShell({ children }: AppShellProps) {
  const { toasts, removeToast } = useUIStore()

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100">
      <Navbar />

      <main
        id="main-content"
        className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8 pb-24 md:pb-6"
        role="main"
      >
        {children ?? <Outlet />}
      </main>

      <MobileBottomNav />

      <ToastContainer toasts={toasts} onRemove={removeToast} />
    </div>
  )
}
