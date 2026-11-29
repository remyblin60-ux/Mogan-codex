import * as React from 'react'
import type { Talent, TalentTree } from '@/data'
import { cn } from '@/lib/utils'

export type TalentMode = 'current' | 'target' | 'compare'

function monogram(name: string) {
  const words = name
    .replace(/[’']/g, ' ')
    .split(/\s+/)
    .filter((w) => w.length > 2 || /^[A-ZÉ]/.test(w))
  return ((words[0]?.[0] ?? '') + (words[1]?.[0] ?? words[0]?.[1] ?? '')).toUpperCase()
}

function pointsFor(t: Talent, mode: TalentMode) {
  return mode === 'target' ? t.target : t.current
}

export function treePoints(tree: TalentTree, mode: 'current' | 'target') {
  return tree.talents.reduce((s, t) => s + (mode === 'target' ? t.target : t.current), 0)
}

const treeTone: Record<TalentTree['id'], string> = {
  holy: 'from-[oklch(0.3_0.05_85/0.35)]',
  protection: 'from-[oklch(0.3_0.04_250/0.35)]',
  retribution: 'from-[oklch(0.3_0.07_30/0.35)]',
}

export function TalentTreeView({
  tree,
  mode,
  className,
}: {
  tree: TalentTree
  mode: TalentMode
  className?: string
}) {
  const [selected, setSelected] = React.useState<Talent | null>(null)
  const current = treePoints(tree, 'current')
  const target = treePoints(tree, 'target')
  const rows = Math.max(...tree.talents.map((t) => t.tier))

  return (
    <div className={cn('panel panel-corners flex flex-col overflow-hidden', className)}>
      <div className={cn('bg-linear-to-b to-transparent px-5 pt-5 pb-3', treeTone[tree.id])}>
        <div className="flex items-baseline justify-between gap-3">
          <h3 className="font-display text-lg font-semibold tracking-wide">{tree.name}</h3>
          <span className="font-code text-sm tabular-nums">
            {mode === 'compare' ? (
              <>
                <span className="text-spectral">{current}</span>
                <span className="text-muted-foreground"> → </span>
                <span className="text-gold">{target}</span>
              </>
            ) : (
              <span className={mode === 'target' ? 'text-gold' : 'text-spectral'}>
                {mode === 'target' ? target : current} pts
              </span>
            )}
          </span>
        </div>
        <p className="text-xs text-muted-foreground">{tree.role}</p>
      </div>

      <div
        className="grid gap-2 px-5 pb-4"
        style={{ gridTemplateColumns: 'repeat(4, minmax(0, 1fr))', gridTemplateRows: `repeat(${rows}, auto)` }}
      >
        {tree.talents.map((t) => {
          const pts = pointsFor(t, mode)
          const filled = pts > 0
          const maxed = pts === t.max
          const needs = mode === 'compare' && t.target > t.current
          const excess = mode === 'compare' && t.current > t.target
          const isSel = selected?.name === t.name
          return (
            <button
              key={t.name}
              type="button"
              onClick={() => setSelected(isSel ? null : t)}
              aria-pressed={isSel}
              aria-label={`${t.name} : ${pts} sur ${t.max}${mode === 'compare' ? `, cible ${t.target}` : ''}`}
              style={{ gridColumn: t.col, gridRow: t.tier }}
              className={cn(
                'relative mx-auto grid aspect-square w-full max-w-14 place-items-center rounded-md border font-display text-sm font-semibold tracking-wide transition-[border-color,box-shadow,transform] focus-visible:outline-2 focus-visible:outline-ring motion-reduce:transition-none',
                'bg-[radial-gradient(circle_at_30%_25%,oklch(0.3_0.02_262),oklch(0.16_0.013_262))]',
                filled ? 'border-gold/70 text-gold' : 'border-border text-muted-foreground/60',
                maxed && 'shadow-[0_0_0_1px_oklch(0.78_0.11_82/0.35),0_0_14px_-4px_oklch(0.78_0.11_82/0.6)]',
                needs && 'border-dashed border-gold text-gold/80',
                excess && 'border-[oklch(0.6_0.15_28)] text-[oklch(0.72_0.14_30)]',
                isSel && 'scale-105 ring-2 ring-gold/60',
                'hover:border-gold/60',
              )}
            >
              <span aria-hidden="true">{monogram(t.name)}</span>
              <span
                className={cn(
                  'absolute -right-1.5 -bottom-1.5 rounded border bg-background px-1 font-code text-[0.6rem] leading-4 tabular-nums',
                  filled ? 'border-gold/50 text-gold' : 'border-border text-muted-foreground',
                )}
                aria-hidden="true"
              >
                {pts}/{t.max}
              </span>
            </button>
          )
        })}
      </div>

      <div className="mt-auto min-h-20 border-t border-border bg-background/30 px-5 py-3 text-sm" aria-live="polite">
        {selected ? (
          <>
            <p className="font-semibold">{selected.name}</p>
            <p className="text-xs text-muted-foreground">
              Rang {selected.tier} · Actuel <span className="text-spectral">{selected.current}</span> · Cible{' '}
              <span className="text-gold">{selected.target}</span> / {selected.max}
            </p>
            {selected.note ? <p className="mt-1 text-xs text-foreground/80">{selected.note}</p> : null}
          </>
        ) : (
          <p className="text-xs text-muted-foreground">Touchez un talent pour afficher le détail.</p>
        )}
      </div>
    </div>
  )
}

export function TalentLegend() {
  return (
    <ul className="flex flex-wrap gap-x-5 gap-y-2 text-xs text-muted-foreground">
      <li className="flex items-center gap-2">
        <span className="size-3.5 rounded border border-gold/70" aria-hidden="true" /> Points investis
      </li>
      <li className="flex items-center gap-2">
        <span className="size-3.5 rounded border border-dashed border-gold" aria-hidden="true" /> À compléter
      </li>
      <li className="flex items-center gap-2">
        <span className="size-3.5 rounded border border-[oklch(0.6_0.15_28)]" aria-hidden="true" /> À retirer au
        respé
      </li>
    </ul>
  )
}
