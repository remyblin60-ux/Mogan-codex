import type { GearItem } from '@/data'
import { cn } from '@/lib/utils'
import { qualityBorder, qualityLabel, qualityText } from './primitives'

export function GearSlotCard({ item, align = 'left' }: { item: GearItem; align?: 'left' | 'right' }) {
  const empty = item.itemLevel === 0
  return (
    <div
      className={cn(
        'flex items-center gap-3 rounded-md border bg-background/40 p-2.5 transition-colors hover:bg-background/60 motion-reduce:transition-none',
        empty ? 'border-dashed border-border' : qualityBorder[item.quality],
        align === 'right' && 'lg:flex-row-reverse lg:text-right',
      )}
    >
      <span
        className={cn(
          'grid size-11 shrink-0 place-items-center rounded border bg-[radial-gradient(circle_at_30%_25%,oklch(0.28_0.02_262),oklch(0.15_0.013_262))] font-code text-[0.65rem] tabular-nums',
          empty ? 'border-border text-muted-foreground' : cn(qualityBorder[item.quality], qualityText[item.quality]),
        )}
        aria-hidden="true"
      >
        {empty ? '—' : item.itemLevel}
      </span>
      <div className="min-w-0 flex-1">
        <p className="text-[0.68rem] tracking-wider text-muted-foreground uppercase">{item.slot}</p>
        <p className={cn('truncate text-sm font-semibold', empty ? 'text-muted-foreground italic' : qualityText[item.quality])}>
          {item.name}
        </p>
        {!empty ? (
          <p className="truncate text-xs text-muted-foreground">
            <span className="sr-only">{qualityLabel[item.quality]}, niveau d’objet {item.itemLevel}. </span>
            {item.stats.join(' · ')}
          </p>
        ) : null}
      </div>
    </div>
  )
}
