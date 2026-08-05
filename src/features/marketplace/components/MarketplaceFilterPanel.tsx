import { MARKETPLACE_CATEGORIES, ITEM_CONDITIONS, SORT_OPTIONS } from '@/constants'
import type { MarketplaceCategory, ItemCondition, SortOption } from '@/types'
import { Checkbox } from '@/components/ui/Checkbox'
import { Select } from '@/components/ui/Select'
import { Button } from '@/components/ui/Button'
import { Filter } from 'lucide-react'

export interface FilterState {
  categories: MarketplaceCategory[]
  conditions: ItemCondition[]
  sortBy: SortOption
}

interface MarketplaceFilterPanelProps {
  filters: FilterState
  onChange: (filters: FilterState) => void
  onClear: () => void
  className?: string
}

export function MarketplaceFilterPanel({
  filters,
  onChange,
  onClear,
  className,
}: MarketplaceFilterPanelProps) {
  const handleCategoryChange = (category: MarketplaceCategory) => {
    const next = filters.categories.includes(category)
      ? filters.categories.filter(c => c !== category)
      : [...filters.categories, category]
    onChange({ ...filters, categories: next })
  }

  const handleConditionChange = (condition: ItemCondition) => {
    const next = filters.conditions.includes(condition)
      ? filters.conditions.filter(c => c !== condition)
      : [...filters.conditions, condition]
    onChange({ ...filters, conditions: next })
  }

  const hasActiveFilters = filters.categories.length > 0 || filters.conditions.length > 0 || filters.sortBy !== 'newest'

  return (
    <div className={className}>
      <div className="flex items-center justify-between mb-6">
        <h2 className="flex items-center gap-2 font-display text-lg font-bold text-slate-100">
          <Filter className="h-5 w-5" />
          Filters
        </h2>
        {hasActiveFilters && (
          <Button variant="ghost" size="sm" onClick={onClear} className="h-8 text-xs text-slate-400">
            Clear all
          </Button>
        )}
      </div>

      <div className="space-y-8">
        {/* Sort */}
        <section>
          <Select
            label="Sort by"
            value={filters.sortBy}
            onChange={e => onChange({ ...filters, sortBy: e.target.value as SortOption })}
          >
            {SORT_OPTIONS.map(opt => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </Select>
        </section>

        {/* Categories */}
        <section>
          <h3 className="mb-3 text-sm font-medium text-slate-300">Category</h3>
          <div className="space-y-3">
            {MARKETPLACE_CATEGORIES.map(category => (
              <Checkbox
                key={category}
                label={category}
                checked={filters.categories.includes(category)}
                onChange={() => handleCategoryChange(category)}
              />
            ))}
          </div>
        </section>

        {/* Conditions */}
        <section>
          <h3 className="mb-3 text-sm font-medium text-slate-300">Condition</h3>
          <div className="space-y-3">
            {ITEM_CONDITIONS.map(condition => (
              <Checkbox
                key={condition}
                label={condition}
                checked={filters.conditions.includes(condition)}
                onChange={() => handleConditionChange(condition)}
              />
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}
