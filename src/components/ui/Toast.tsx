import { createPortal } from 'react-dom'
import { CheckCircle2, XCircle, Info, AlertTriangle, X } from 'lucide-react'
import { cn } from '@/utils'
import type { Toast, ToastVariant } from '@/types'

// ===== Toast Item =====
interface ToastItemProps {
  toast: Toast
  onRemove: (id: string) => void
}

const variantConfig: Record<
  ToastVariant,
  { icon: React.ReactNode; className: string; iconClass: string }
> = {
  success: {
    icon: <CheckCircle2 className="h-4 w-4" />,
    className: 'border-emerald-500/30 bg-slate-800',
    iconClass: 'text-emerald-400',
  },
  error: {
    icon: <XCircle className="h-4 w-4" />,
    className: 'border-red-500/30 bg-slate-800',
    iconClass: 'text-red-400',
  },
  warning: {
    icon: <AlertTriangle className="h-4 w-4" />,
    className: 'border-amber-500/30 bg-slate-800',
    iconClass: 'text-amber-400',
  },
  info: {
    icon: <Info className="h-4 w-4" />,
    className: 'border-blue-500/30 bg-slate-800',
    iconClass: 'text-blue-400',
  },
}

function ToastItem({ toast, onRemove }: ToastItemProps) {
  const config = variantConfig[toast.variant]

  return (
    <div
      role="alert"
      aria-live="polite"
      className={cn(
        'flex items-center gap-3 rounded-xl border px-4 py-3',
        'shadow-modal min-w-[280px] max-w-sm',
        'animate-toast-in',
        config.className
      )}
    >
      <span className={cn('shrink-0', config.iconClass)} aria-hidden>
        {config.icon}
      </span>
      <p className="flex-1 text-sm font-medium text-slate-200">{toast.message}</p>
      <button
        onClick={() => onRemove(toast.id)}
        aria-label="Dismiss notification"
        className="shrink-0 rounded-md p-0.5 text-slate-400 hover:text-slate-200 transition-colors"
      >
        <X className="h-3.5 w-3.5" />
      </button>
    </div>
  )
}

// ===== Toast Container =====
interface ToastContainerProps {
  toasts: Toast[]
  onRemove: (id: string) => void
}

export function ToastContainer({ toasts, onRemove }: ToastContainerProps) {
  if (!toasts.length) return null

  return createPortal(
    <div
      className="fixed right-4 top-4 z-[100] flex flex-col gap-2"
      aria-label="Notifications"
    >
      {toasts.map(toast => (
        <ToastItem key={toast.id} toast={toast} onRemove={onRemove} />
      ))}
    </div>,
    document.body
  )
}

