import * as React from 'react'
import { Link, useRouterState } from '@tanstack/react-router'
import {
  BookOpen,
  Castle,
  Crown,
  Gauge,
  HardDriveUpload,
  ListChecks,
  Lock,
  Map as MapIcon,
  Menu,
  ScrollText,
  Shield,
  Skull,
  Swords,
  type LucideIcon,
} from 'lucide-react'

import { sections, mainCharacter, type CodexSection } from '@/data'
import { Sheet, SheetContent, SheetDescription, SheetTitle, SheetTrigger } from '@/components/ui/sheet'
import { cn } from '@/lib/utils'
import { Sigil } from './primitives'

const icons: Record<string, LucideIcon> = {
  'tableau-de-bord': Castle,
  personnages: Skull,
  personnage: Skull,
  paladin: Shield,
  macros: ScrollText,
  rogue: Swords,
  carte: MapIcon,
  guides: BookOpen,
  checklist: ListChecks,
  'objectifs-60': Crown,
  optimisation: Gauge,
  'import-fdb1': HardDriveUpload,
}

function NavItem({ section, onNavigate }: { section: CodexSection; onNavigate?: () => void }) {
  const Icon = icons[section.slug] ?? BookOpen
  const base =
    'group relative flex items-center gap-3 rounded-md px-3 py-2.5 text-sm transition-colors motion-reduce:transition-none focus-visible:outline-2 focus-visible:outline-ring'
  const inner = (
    <>
      <span className="grid size-8 shrink-0 place-items-center rounded-md border border-sidebar-border bg-background/40 text-gold-dim transition-colors group-hover:text-gold group-data-[status=active]:border-gold/50 group-data-[status=active]:text-gold">
        <Icon className="size-4" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block truncate font-medium text-sidebar-foreground group-data-[status=active]:text-gold">
          {section.title}
        </span>
        <span className="block truncate text-xs text-muted-foreground">{section.short}</span>
      </span>
      {section.status === 'sealed' ? (
        <Lock className="size-3.5 shrink-0 text-muted-foreground/70" aria-label="Chapitre scellé" />
      ) : null}
    </>
  )
  const activeCls =
    'data-[status=active]:bg-sidebar-accent data-[status=active]:before:absolute data-[status=active]:before:inset-y-2 data-[status=active]:before:-left-px data-[status=active]:before:w-0.5 data-[status=active]:before:rounded-full data-[status=active]:before:bg-gold'

  if (section.status === 'live' && section.to) {
    return (
      <Link
        to={section.to}
        activeOptions={{ exact: section.to === '/' }}
        onClick={onNavigate}
        className={cn(base, 'hover:bg-sidebar-accent/70', activeCls)}
      >
        {inner}
      </Link>
    )
  }
  return (
    <Link
      to="/chapitre/$slug"
      params={{ slug: section.slug }}
      onClick={onNavigate}
      className={cn(base, 'opacity-80 hover:bg-sidebar-accent/50 hover:opacity-100', activeCls)}
    >
      {inner}
    </Link>
  )
}

function NavList({ onNavigate }: { onNavigate?: () => void }) {
  const live = sections.filter((s) => s.status === 'live')
  const sealed = sections.filter((s) => s.status === 'sealed')
  return (
    <nav aria-label="Chapitres du Codex" className="flex flex-col gap-6">
      <div>
        <div className="eyebrow mb-2 px-3">Ouverts</div>
        <div className="flex flex-col gap-0.5">
          {live.map((s) => (
            <NavItem key={s.slug} section={s} onNavigate={onNavigate} />
          ))}
        </div>
      </div>
      <div>
        <div className="eyebrow mb-2 px-3">À venir</div>
        <div className="flex flex-col gap-0.5">
          {sealed.map((s) => (
            <NavItem key={s.slug} section={s} onNavigate={onNavigate} />
          ))}
        </div>
      </div>
    </nav>
  )
}

function Brand() {
  return (
    <Link to="/" className="flex items-center gap-3 rounded-md focus-visible:outline-2 focus-visible:outline-ring">
      <Sigil className="size-10 shrink-0 drop-shadow-[0_4px_10px_oklch(0.5_0.1_80/0.35)]" />
      <span className="leading-tight">
        <span className="block font-display text-lg font-bold tracking-[0.08em] text-gilded">Forever Codex</span>
        <span className="block text-[0.68rem] tracking-[0.2em] text-muted-foreground uppercase">
          Grimoire WoW Forever
        </span>
      </span>
    </Link>
  )
}

function CharacterChip() {
  const c = mainCharacter
  return (
    <Link
      to="/personnages"
      className="flex items-center gap-3 rounded-lg border border-sidebar-border bg-background/40 p-2.5 transition-colors hover:border-gold/40 motion-reduce:transition-none"
    >
      <img
        src="/.netlify/images?url=/img/knight.png&w=96&h=96&fit=cover&fm=webp"
        alt=""
        width={40}
        height={40}
        className="size-10 rounded-md border border-gold/30 object-cover"
      />
      <span className="min-w-0 flex-1">
        <span className="block truncate text-sm font-semibold">{c.name}</span>
        <span className="block truncate text-xs text-muted-foreground">
          Niv. {c.level} · {c.className} · {c.faction}
        </span>
      </span>
    </Link>
  )
}

const mobileTabs = [
  { to: '/', label: 'Accueil', icon: Castle },
  { to: '/personnage', label: 'Perso', icon: Skull },
  { to: '/paladin', label: 'Paladin', icon: Shield },
  { to: '/macros', label: 'Macros', icon: ScrollText },
  { to: '/rogue', label: 'Rogue', icon: Swords },
] as const

export function AppShell({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = React.useState(false)
  const pathname = useRouterState({ select: (s) => s.location.pathname })

  return (
    <div className="grain min-h-svh lg:grid lg:grid-cols-[17rem_1fr]">
      {/* Desktop sidebar */}
      <aside className="sticky top-0 hidden h-svh flex-col gap-6 overflow-y-auto border-r border-sidebar-border bg-sidebar/90 px-4 py-6 backdrop-blur lg:flex">
        <div className="px-1">
          <Brand />
        </div>
        <div className="rune-divider" />
        <NavList />
        <div className="mt-auto flex flex-col gap-3">
          <CharacterChip />
          <p className="flex items-center gap-1.5 px-1 text-[0.7rem] text-muted-foreground">
            <Lock className="size-3" aria-hidden="true" /> Codex privé — accès propriétaire
          </p>
        </div>
      </aside>

      {/* Mobile header */}
      <header className="sticky top-0 z-40 flex items-center justify-between gap-3 border-b border-sidebar-border bg-sidebar/90 px-4 py-3 backdrop-blur lg:hidden">
        <Brand />
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger
            className="grid size-10 place-items-center rounded-md border border-sidebar-border text-gold transition-colors hover:bg-sidebar-accent focus-visible:outline-2 focus-visible:outline-ring"
            aria-label="Ouvrir le menu du Codex"
          >
            <Menu className="size-5" />
          </SheetTrigger>
          <SheetContent side="left" className="w-[85vw] max-w-xs overflow-y-auto border-sidebar-border bg-sidebar px-4 py-6">
            <SheetTitle className="sr-only">Menu du Codex</SheetTitle>
            <SheetDescription className="sr-only">Naviguer entre les chapitres du Codex</SheetDescription>
            <Brand />
            <div className="rune-divider" />
            <NavList onNavigate={() => setOpen(false)} />
            <div className="mt-2">
              <CharacterChip />
            </div>
          </SheetContent>
        </Sheet>
      </header>

      <main className="min-w-0 pb-24 lg:pb-0">
        <div className="mx-auto w-full max-w-content px-4 py-6 sm:px-6 sm:py-10 lg:px-10">{children}</div>
      </main>

      {/* Mobile tab bar */}
      <nav
        aria-label="Navigation rapide"
        className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-5 border-t border-sidebar-border bg-sidebar/95 pb-[env(safe-area-inset-bottom)] backdrop-blur lg:hidden"
      >
        {mobileTabs.map(({ to, label, icon: Icon }) => {
          const active = to === '/' ? pathname === '/' : pathname.startsWith(to)
          return (
            <Link
              key={to}
              to={to}
              className={cn(
                'flex flex-col items-center gap-1 py-2.5 text-[0.7rem] transition-colors motion-reduce:transition-none',
                active ? 'text-gold' : 'text-muted-foreground hover:text-foreground',
              )}
            >
              <Icon className="size-5" aria-hidden="true" />
              {label}
            </Link>
          )
        })}
      </nav>
    </div>
  )
}
