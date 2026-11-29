import * as React from 'react'
import { cn } from '@/lib/utils'
import type { Quality } from '@/data'

/* ---------- Sigil: original Codex emblem (book + radiant star) ---------- */

export function Sigil({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="sigil-gold" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="oklch(0.9 0.08 88)" />
          <stop offset="1" stopColor="oklch(0.62 0.1 72)" />
        </linearGradient>
      </defs>
      <path
        d="M24 3 L43 13 V35 L24 45 L5 35 V13 Z"
        fill="oklch(0.19 0.016 262)"
        stroke="url(#sigil-gold)"
        strokeWidth="1.6"
      />
      <path
        d="M24 8 L39 16 V32 L24 40 L9 32 V16 Z"
        fill="none"
        stroke="oklch(0.6 0.08 80 / 0.45)"
        strokeWidth="0.8"
      />
      <path
        d="M13 31 C17 29 21 29 24 31 C27 29 31 29 35 31 V19 C31 17 27 17 24 19 C21 17 17 17 13 19 Z"
        fill="none"
        stroke="url(#sigil-gold)"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path d="M24 19 V31" stroke="url(#sigil-gold)" strokeWidth="1.2" />
      <path
        d="M24 9.5 L25.3 13.2 L29 14.5 L25.3 15.8 L24 19.5 L22.7 15.8 L19 14.5 L22.7 13.2 Z"
        fill="oklch(0.82 0.1 160)"
      />
    </svg>
  )
}

/* ---------- Panel ---------- */

export function Panel({
  className,
  corners = true,
  children,
  ...props
}: React.ComponentProps<'section'> & { corners?: boolean }) {
  return (
    <section
      className={cn('panel', corners && 'panel-corners', 'p-5 sm:p-6', className)}
      {...props}
    >
      {children}
    </section>
  )
}

export function PanelHeader({
  eyebrow,
  title,
  action,
  className,
}: {
  eyebrow?: React.ReactNode
  title: React.ReactNode
  action?: React.ReactNode
  className?: string
}) {
  return (
    <header className={cn('mb-5 flex items-start justify-between gap-4', className)}>
      <div className="min-w-0">
        {eyebrow ? <div className="eyebrow mb-1.5">{eyebrow}</div> : null}
        <h2 className="font-display text-lg font-semibold tracking-wide text-foreground sm:text-xl">
          {title}
        </h2>
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </header>
  )
}

/* ---------- Data provenance badges ---------- */

const badgeStyles = {
  current: 'border-spectral/40 bg-spectral/10 text-spectral',
  reco: 'border-gold/40 bg-gold/10 text-gold',
  goal: 'border-horde/50 bg-horde/15 text-[oklch(0.78_0.1_30)]',
  example: 'border-border bg-muted/60 text-muted-foreground',
  sealed: 'border-border bg-muted/40 text-muted-foreground',
} as const

const badgeLabels = {
  current: 'Données actuelles',
  reco: 'Recommandation',
  goal: 'Objectif',
  example: 'Données d’exemple',
  sealed: 'Chapitre scellé',
} as const

export function DataBadge({
  kind,
  children,
  className,
}: {
  kind: keyof typeof badgeStyles
  children?: React.ReactNode
  className?: string
}) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[0.7rem] font-semibold tracking-wide whitespace-nowrap uppercase',
        badgeStyles[kind],
        className,
      )}
    >
      <span className="size-1.5 rounded-full bg-current" aria-hidden="true" />
      {children ?? badgeLabels[kind]}
    </span>
  )
}

export function Tag({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-md border border-border bg-secondary/70 px-2 py-0.5 text-xs text-secondary-foreground',
        className,
      )}
    >
      {children}
    </span>
  )
}

/* ---------- Meter ---------- */

const meterTones = {
  gold: 'bg-[linear-gradient(90deg,oklch(0.6_0.1_72),oklch(0.85_0.1_88))]',
  spectral: 'bg-[linear-gradient(90deg,oklch(0.5_0.08_165),oklch(0.82_0.1_160))]',
  horde: 'bg-[linear-gradient(90deg,oklch(0.42_0.13_27),oklch(0.62_0.15_32))]',
  rested: 'bg-[linear-gradient(90deg,oklch(0.45_0.1_250),oklch(0.65_0.12_250))]',
} as const

export function Meter({
  value,
  max = 100,
  tone = 'gold',
  className,
  label,
  overlay,
}: {
  value: number
  max?: number
  tone?: keyof typeof meterTones
  className?: string
  label: string
  overlay?: { value: number; tone: keyof typeof meterTones }
}) {
  const pct = Math.max(0, Math.min(100, (value / max) * 100))
  const overlayPct = overlay ? Math.max(0, Math.min(100 - pct, (overlay.value / max) * 100)) : 0
  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={max}
      aria-valuenow={value}
      className={cn('bar-track h-2.5 w-full', className)}
    >
      <div className="flex h-full w-full">
        <div className={cn('bar-fill', meterTones[tone])} style={{ width: `${pct}%` }} />
        {overlay ? (
          <div
            className={cn('bar-fill rounded-l-none opacity-60', meterTones[overlay.tone])}
            style={{ width: `${overlayPct}%`, animationDelay: '0.4s' }}
          />
        ) : null}
      </div>
    </div>
  )
}

/* ---------- Level ring ---------- */

export function LevelRing({
  level,
  max,
  size = 112,
  className,
}: {
  level: number
  max: number
  size?: number
  className?: string
}) {
  const r = 44
  const c = 2 * Math.PI * r
  const pct = level / max
  return (
    <div className={cn('relative shrink-0', className)} style={{ width: size, height: size }}>
      <svg viewBox="0 0 100 100" className="size-full -rotate-90" aria-hidden="true">
        <circle cx="50" cy="50" r={r} fill="oklch(0.15 0.013 262 / 0.85)" stroke="oklch(0.3 0.02 262)" strokeWidth="5" />
        <circle
          cx="50"
          cy="50"
          r={r}
          fill="none"
          stroke="var(--gold)"
          strokeWidth="5"
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={c * (1 - pct)}
          className="transition-[stroke-dashoffset] duration-1000 motion-reduce:transition-none"
        />
        <circle cx="50" cy="50" r="36" fill="none" stroke="oklch(0.6 0.08 80 / 0.35)" strokeWidth="0.8" strokeDasharray="2 3" />
      </svg>
      <div className="absolute inset-0 grid place-items-center text-center">
        <div>
          <div className="font-display text-3xl leading-none font-bold text-gilded">{level}</div>
          <div className="mt-1 text-[0.6rem] tracking-[0.2em] text-muted-foreground uppercase">
            sur {max}
          </div>
        </div>
      </div>
      <span className="sr-only">
        Niveau {level} sur {max}
      </span>
    </div>
  )
}

/* ---------- Quality ---------- */

export const qualityText: Record<Quality, string> = {
  poor: 'text-q-poor',
  common: 'text-q-common',
  uncommon: 'text-q-uncommon',
  rare: 'text-q-rare',
  epic: 'text-q-epic',
  legendary: 'text-q-legendary',
}

export const qualityBorder: Record<Quality, string> = {
  poor: 'border-q-poor/30',
  common: 'border-q-common/30',
  uncommon: 'border-q-uncommon/40',
  rare: 'border-q-rare/45',
  epic: 'border-q-epic/50',
  legendary: 'border-q-legendary/55',
}

export const qualityLabel: Record<Quality, string> = {
  poor: 'Médiocre',
  common: 'Commun',
  uncommon: 'Inhabituel',
  rare: 'Rare',
  epic: 'Épique',
  legendary: 'Légendaire',
}

/* ---------- Money ---------- */

export function Money({ po, pa, pc, className }: { po: number; pa: number; pc: number; className?: string }) {
  const coin = (color: string) => (
    <span className="inline-block size-2.5 rounded-full align-middle" style={{ background: color }} aria-hidden="true" />
  )
  return (
    <span className={cn('inline-flex items-center gap-2 tabular-nums', className)}>
      <span className="inline-flex items-center gap-1">
        {po}
        {coin('oklch(0.8 0.13 85)')}
        <span className="sr-only">pièces d’or</span>
      </span>
      <span className="inline-flex items-center gap-1">
        {pa}
        {coin('oklch(0.82 0.01 260)')}
        <span className="sr-only">pièces d’argent</span>
      </span>
      <span className="inline-flex items-center gap-1">
        {pc}
        {coin('oklch(0.6 0.1 50)')}
        <span className="sr-only">pièces de cuivre</span>
      </span>
    </span>
  )
}

export function formatNumber(n: number) {
  return new Intl.NumberFormat('fr-FR').format(n)
}

export function PageHeading({
  eyebrow,
  title,
  description,
  children,
}: {
  eyebrow: string
  title: React.ReactNode
  description?: React.ReactNode
  children?: React.ReactNode
}) {
  return (
    <div className="rise mb-8 flex flex-col gap-4 sm:mb-10 lg:flex-row lg:items-end lg:justify-between">
      <div className="max-w-reading">
        <div className="eyebrow mb-2">{eyebrow}</div>
        <h1 className="font-display text-3xl font-bold tracking-wide text-gilded sm:text-4xl">{title}</h1>
        {description ? <p className="mt-3 text-base text-muted-foreground sm:text-lg">{description}</p> : null}
      </div>
      {children ? <div className="flex flex-wrap items-center gap-2">{children}</div> : null}
    </div>
  )
}
