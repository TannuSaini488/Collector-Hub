import { type InputHTMLAttributes, forwardRef, useRef } from 'react'
import { Search, X } from 'lucide-react'
import { cn } from '@/utils'

interface SearchBarProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'onChange'> {
  value: string
  onChange: (value: string) => void
  placeholder?: string
  onClear?: () => void
  className?: string
}

export const SearchBar = forwardRef<HTMLInputElement, SearchBarProps>(
  ({ value, onChange, onClear, placeholder = 'Search...', className, ...props }, ref) => {
    const localRef = useRef<HTMLInputElement>(null)
    const inputRef = (ref as React.RefObject<HTMLInputElement>) ?? localRef

    const handleClear = () => {
      onChange('')
      onClear?.()
      inputRef.current?.focus()
    }

    return (
      <div className={cn('relative', className)}>
        <Search
          className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
          aria-hidden
        />
        <input
          ref={ref}
          type="search"
          value={value}
          onChange={e => onChange(e.target.value)}
          placeholder={placeholder}
          aria-label={placeholder}
          className={cn(
            'w-full rounded-xl border border-slate-700 bg-slate-800/60 py-2.5 pl-10 pr-10',
            'text-sm text-slate-100 placeholder:text-slate-500',
            'transition-all duration-200',
            'focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent focus:bg-slate-800',
            'hover:border-slate-600',
            '[&::-webkit-search-cancel-button]:hidden'
          )}
          {...props}
        />
        {value && (
          <button
            type="button"
            onClick={handleClear}
            aria-label="Clear search"
            className={cn(
              'absolute right-3 top-1/2 -translate-y-1/2',
              'flex h-5 w-5 items-center justify-center rounded-full',
              'bg-slate-600 text-slate-300 hover:bg-slate-500 hover:text-slate-100',
              'transition-colors duration-150'
            )}
          >
            <X className="h-3 w-3" />
          </button>
        )}
      </div>
    )
  }
)

SearchBar.displayName = 'SearchBar'
