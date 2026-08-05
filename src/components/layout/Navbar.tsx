import { NavLink, Link } from 'react-router-dom'
import { ShoppingBag, Users, Archive, Menu, X, Sun, Moon, Gem } from 'lucide-react'
import { cn } from '@/utils'
import { useUIStore } from '@/store/uiStore'
import { useCollectionStore, selectTotalCount } from '@/store/collectionStore'
import { Badge } from '@/components/ui/Badge'

const navItems = [
  { label: 'Marketplace', href: '/marketplace', icon: ShoppingBag },
  { label: 'Community', href: '/community', icon: Users },
  { label: 'My Collection', href: '/collection', icon: Archive },
]

export function Navbar() {
  const { theme, toggleTheme, isMobileMenuOpen, setMobileMenuOpen } = useUIStore()
  const totalItems = useCollectionStore(selectTotalCount)

  return (
    <header className="sticky top-0 z-40 glass border-b border-slate-700/50">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link
          to="/"
          className="flex items-center gap-2.5 shrink-0"
          aria-label="Collector's Hub home"
        >
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600 shadow-lg shadow-indigo-500/30">
            <Gem className="h-4 w-4 text-white" aria-hidden />
          </div>
          <span className="font-display text-lg font-bold text-slate-100 hidden sm:block">
            Collector<span className="text-indigo-400">'s</span> Hub
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-1" aria-label="Main navigation">
          {navItems.map(({ label, href, icon: Icon }) => (
            <NavLink
              key={href}
              to={href}
              className={({ isActive }) =>
                cn(
                  'flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition-colors duration-150',
                  isActive
                    ? 'bg-indigo-500/15 text-indigo-400'
                    : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'
                )
              }
            >
              <Icon className="h-4 w-4" aria-hidden />
              <span>{label}</span>
              {label === 'My Collection' && totalItems > 0 && (
                <Badge variant="primary" size="sm">
                  {totalItems}
                </Badge>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-2">
          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-400 hover:bg-slate-800 hover:text-slate-200 transition-colors"
          >
            {theme === 'dark' ? (
              <Sun className="h-4 w-4" aria-hidden />
            ) : (
              <Moon className="h-4 w-4" aria-hidden />
            )}
          </button>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!isMobileMenuOpen)}
            aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isMobileMenuOpen}
            className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-400 hover:bg-slate-800 hover:text-slate-200 transition-colors md:hidden"
          >
            {isMobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden />
            ) : (
              <Menu className="h-5 w-5" aria-hidden />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {isMobileMenuOpen && (
        <div className="border-t border-slate-700/50 md:hidden">
          <nav className="px-4 py-3 space-y-1" aria-label="Mobile navigation">
            {navItems.map(({ label, href, icon: Icon }) => (
              <NavLink
                key={href}
                to={href}
                onClick={() => setMobileMenuOpen(false)}
                className={({ isActive }) =>
                  cn(
                    'flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors',
                    isActive
                      ? 'bg-indigo-500/15 text-indigo-400'
                      : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'
                  )
                }
              >
                <Icon className="h-4 w-4" aria-hidden />
                <span>{label}</span>
                {label === 'My Collection' && totalItems > 0 && (
                  <Badge variant="primary" size="sm" className="ml-auto">
                    {totalItems}
                  </Badge>
                )}
              </NavLink>
            ))}
          </nav>
        </div>
      )}
    </header>
  )
}

// ===== Mobile Bottom Navigation (Tab Bar) =====
export function MobileBottomNav() {
  const totalItems = useCollectionStore(selectTotalCount)

  return (
    <nav
      className="fixed bottom-0 left-0 right-0 z-40 flex h-16 items-center justify-around border-t border-slate-700/50 bg-slate-900/95 backdrop-blur-sm md:hidden"
      aria-label="Bottom navigation"
    >
      {navItems.map(({ label, href, icon: Icon }) => (
        <NavLink
          key={href}
          to={href}
          className={({ isActive }) =>
            cn(
              'relative flex flex-col items-center gap-1 px-4 py-2 text-xs font-medium transition-colors',
              isActive ? 'text-indigo-400' : 'text-slate-500'
            )
          }
        >
          {({ isActive }) => (
            <>
              <div className={cn('relative', isActive && 'text-indigo-400')}>
                <Icon className="h-5 w-5" aria-hidden />
                {label === 'My Collection' && totalItems > 0 && (
                  <span className="absolute -right-1.5 -top-1.5 flex h-3.5 w-3.5 items-center justify-center rounded-full bg-indigo-600 text-[8px] font-bold text-white">
                    {totalItems > 9 ? '9+' : totalItems}
                  </span>
                )}
              </div>
              <span className="text-[10px]">{label.replace('My ', '')}</span>
              {isActive && (
                <span className="absolute top-0 left-1/2 h-0.5 w-8 -translate-x-1/2 rounded-full bg-indigo-500" />
              )}
            </>
          )}
        </NavLink>
      ))}
    </nav>
  )
}
