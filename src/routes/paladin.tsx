import * as React from 'react'
import { createFileRoute, useNavigate } from '@tanstack/react-router'
import { ArrowRight, Check, CircleDot, Swords, Shield, Sparkles } from 'lucide-react'

import {
  mainCharacter as c,
  paladinBuild,
  paladinGearRecommendations,
  paladinLeveling,
  paladinPlaybooks,
  paladinProfessions,
  paladinTalents,
  type GearRecommendation,
} from '@/data'
import { DataBadge, PageHeading, Panel, PanelHeader, Tag, qualityText, Meter } from '@/components/codex/primitives'
import { GearSlotCard } from '@/components/codex/GearSlot'
import { TalentLegend, TalentTreeView, treePoints } from '@/components/codex/TalentTree'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { cn } from '@/lib/utils'

const tabs = [
  { id: 'talents', label: 'Talents' },
  { id: 'equipement', label: 'Équipement' },
  { id: 'leveling', label: 'Leveling' },
  { id: 'pve', label: 'PvE' },
  { id: 'pvp', label: 'PvP' },
  { id: 'metiers', label: 'Métiers' },
  { id: 'optimisation', label: 'Optimisation' },
] as const
type TabId = (typeof tabs)[number]['id']

export const Route = createFileRoute('/paladin')({
  validateSearch: (search: Record<string, unknown>): { onglet?: TabId } => {
    const v = search.onglet
    return tabs.some((t) => t.id === v) ? { onglet: v as TabId } : {}
  },
  head: () => ({ meta: [{ title: 'Paladin — Forever Codex' }] }),
  component: PaladinGuide,
})

function PaladinGuide() {
  const { onglet = 'talents' } = Route.useSearch()
  const navigate = useNavigate({ from: '/paladin' })

  return (
    <div className="flex flex-col gap-8">
      <PageHeading
        eyebrow="Guide de classe"
        title="Paladin"
        description="Talents, équipement, leveling, PvE, PvP, métiers et optimisation — chaque conseil est comparé à l’état actuel de Mogan Dwork."
      >
        <DataBadge kind="reco" />
        <DataBadge kind="example" />
      </PageHeading>

      <Tabs
        value={onglet}
        onValueChange={(v) => void navigate({ search: { onglet: v as TabId }, replace: true, resetScroll: false })}
        className="gap-6"
      >
        <div className="-mx-4 overflow-x-auto px-4 sm:mx-0 sm:px-0">
          <TabsList className="h-auto w-max gap-1 border border-border bg-card/80 p-1">
            {tabs.map((t) => (
              <TabsTrigger
                key={t.id}
                value={t.id}
                className="px-3.5 py-1.5 font-display text-xs tracking-wider uppercase data-[state=active]:bg-gold/15 data-[state=active]:text-gold sm:text-sm"
              >
                {t.label}
              </TabsTrigger>
            ))}
          </TabsList>
        </div>

        <TabsContent value="talents">
          <TalentsTab />
        </TabsContent>
        <TabsContent value="equipement">
          <GearTab />
        </TabsContent>
        <TabsContent value="leveling">
          <LevelingTab />
        </TabsContent>
        <TabsContent value="pve">
          <PlaybookTab
            icon={<Shield className="size-5 text-gold-dim" />}
            title="PvE — donjons & raids"
            items={paladinPlaybooks.pve}
          />
        </TabsContent>
        <TabsContent value="pvp">
          <PlaybookTab
            icon={<Swords className="size-5 text-gold-dim" />}
            title="PvP — royaume JcJ"
            items={paladinPlaybooks.pvp}
          />
        </TabsContent>
        <TabsContent value="metiers">
          <ProfessionsTab />
        </TabsContent>
        <TabsContent value="optimisation">
          <OptimisationTab />
        </TabsContent>
      </Tabs>
    </div>
  )
}

/* ---------------- Talents ---------------- */

function TalentsTab() {
  const current = paladinTalents.map((t) => treePoints(t, 'current'))
  const target = paladinTalents.map((t) => treePoints(t, 'target'))
  return (
    <div className="flex flex-col gap-5">
      <Panel className="grid gap-5 md:grid-cols-[1fr_auto] md:items-center">
        <div>
          <p className="eyebrow mb-1">Build cible niveau 60</p>
          <h2 className="font-display text-xl font-semibold tracking-wide">{paladinBuild.name}</h2>
          <p className="mt-2 max-w-reading text-sm text-muted-foreground">{paladinBuild.summary}</p>
        </div>
        <div className="flex items-center gap-4 rounded-lg border border-border bg-background/40 px-4 py-3">
          <div className="text-center">
            <p className="text-[0.65rem] tracking-widest text-spectral uppercase">Actuel</p>
            <p className="font-code text-lg tabular-nums">{current.join(' / ')}</p>
          </div>
          <ArrowRight className="size-4 text-muted-foreground" aria-hidden="true" />
          <div className="text-center">
            <p className="text-[0.65rem] tracking-widest text-gold uppercase">Cible</p>
            <p className="font-code text-lg text-gold tabular-nums">{target.join(' / ')}</p>
          </div>
        </div>
      </Panel>
      <TalentLegend />
      <div className="grid gap-5 md:grid-cols-3">
        {paladinTalents.map((t) => (
          <TalentTreeView key={t.id} tree={t} mode="compare" />
        ))}
      </div>
    </div>
  )
}

/* ---------------- Gear ---------------- */

function GearTab() {
  const [phase, setPhase] = React.useState<GearRecommendation['phase']>('leveling')
  const recos = paladinGearRecommendations.filter((g) => g.phase === phase)

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div role="radiogroup" aria-label="Phase d’équipement" className="inline-flex rounded-lg border border-border bg-card/80 p-1">
          {(
            [
              ['leveling', 'Leveling 43–60'],
              ['preraid', 'Pré-raid 60'],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              role="radio"
              aria-checked={phase === id}
              onClick={() => setPhase(id)}
              className={cn(
                'rounded-md px-3.5 py-1.5 text-sm transition-colors focus-visible:outline-2 focus-visible:outline-ring motion-reduce:transition-none',
                phase === id ? 'bg-gold/15 text-gold' : 'text-muted-foreground hover:text-foreground',
              )}
            >
              {label}
            </button>
          ))}
        </div>
        <p className="text-sm text-muted-foreground">
          {recos.length} améliorations · {c.gear.length - recos.length} emplacements à conserver
        </p>
      </div>

      <div className="hidden grid-cols-[1fr_2rem_1fr] gap-3 px-1 md:grid">
        <DataBadge kind="current">Porté actuellement</DataBadge>
        <span />
        <DataBadge kind="reco">Recommandé</DataBadge>
      </div>

      <ul className="flex flex-col gap-3">
        {recos.map((r) => {
          const cur = c.gear.find((g) => g.slot === r.slot)
          return (
            <li key={r.slot + r.name} className="panel grid gap-3 p-3 md:grid-cols-[1fr_2rem_1fr] md:items-center">
              <div>
                <p className="mb-1.5 text-[0.65rem] tracking-widest text-spectral uppercase md:hidden">Actuel</p>
                {cur ? <GearSlotCard item={cur} /> : null}
              </div>
              <ArrowRight className="mx-auto hidden size-5 text-gold md:block" aria-hidden="true" />
              <div className="rounded-md border border-gold/30 bg-gold/5 p-3">
                <p className="mb-1 text-[0.65rem] tracking-widest text-gold uppercase md:hidden">Recommandé</p>
                <p className={cn('font-semibold', qualityText[r.quality])}>{r.name}</p>
                <p className="text-xs text-muted-foreground">{r.source}</p>
                <p className="mt-1.5 text-sm text-foreground/85">{r.why}</p>
              </div>
            </li>
          )
        })}
      </ul>
    </div>
  )
}

/* ---------------- Leveling ---------------- */

function LevelingTab() {
  return (
    <Panel>
      <PanelHeader
        eyebrow="Route Horde"
        title="Leveling 30 → 60"
        action={<DataBadge kind="current">Niveau {c.level}</DataBadge>}
      />
      <ol className="relative flex flex-col gap-4 before:absolute before:top-2 before:bottom-2 before:left-[0.95rem] before:w-px before:bg-border">
        {paladinLeveling.map((s) => (
          <li key={s.range.join('-')} className="relative flex gap-4">
            <span
              className={cn(
                'relative z-10 grid size-8 shrink-0 place-items-center rounded-full border bg-card',
                s.status === 'done' && 'border-spectral/60 text-spectral',
                s.status === 'current' && 'border-gold text-gold shadow-[0_0_14px_-3px_oklch(0.78_0.11_82/0.7)]',
                (s.status === 'next' || s.status === 'later') && 'border-border text-muted-foreground',
              )}
              aria-hidden="true"
            >
              {s.status === 'done' ? <Check className="size-4" /> : s.status === 'current' ? <CircleDot className="size-4" /> : <span className="size-1.5 rounded-full bg-current" />}
            </span>
            <div
              className={cn(
                'flex-1 rounded-md border p-4',
                s.status === 'current' ? 'border-gold/40 bg-gold/5' : 'border-border bg-background/30',
              )}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-display text-base font-semibold tracking-wide">
                  Niveaux {s.range[0]}–{s.range[1]}
                </h3>
                <span className="text-xs text-muted-foreground">
                  {s.status === 'done' ? 'Terminé' : s.status === 'current' ? 'En cours' : s.status === 'next' ? 'Prochaine étape' : 'Plus tard'}
                </span>
              </div>
              <p className="mt-1.5 text-sm text-foreground/85">{s.focus}</p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {s.zones.map((z) => (
                  <Tag key={z}>{z}</Tag>
                ))}
                {s.dungeons.map((d) => (
                  <Tag key={d} className="border-horde/40 bg-horde/10 text-[oklch(0.8_0.08_30)]">
                    {d}
                  </Tag>
                ))}
              </div>
            </div>
          </li>
        ))}
      </ol>
    </Panel>
  )
}

/* ---------------- Playbooks ---------------- */

function PlaybookTab({
  icon,
  title,
  items,
}: {
  icon: React.ReactNode
  title: string
  items: { title: string; body: string }[]
}) {
  return (
    <div className="grid gap-5 lg:grid-cols-3">
      <Panel className="lg:col-span-3">
        <PanelHeader eyebrow="Conseils" title={title} action={icon} />
        <div className="grid gap-4 md:grid-cols-3">
          {items.map((it, i) => (
            <article key={it.title} className="rounded-md border border-border bg-background/35 p-4">
              <p className="font-display text-2xl text-gold/40">{String(i + 1).padStart(2, '0')}</p>
              <h3 className="mt-1 font-semibold">{it.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{it.body}</p>
            </article>
          ))}
        </div>
      </Panel>
    </div>
  )
}

/* ---------------- Professions ---------------- */

const verdictLabel = { keep: 'À garder', consider: 'Optionnel', skip: 'À éviter' } as const

function ProfessionsTab() {
  return (
    <div className="grid gap-5 md:grid-cols-2">
      {paladinProfessions.map((p) => {
        const cur = c.professions.find((x) => x.name === p.name)
        return (
          <Panel key={p.name}>
            <PanelHeader
              eyebrow={verdictLabel[p.verdict]}
              title={p.name}
              action={
                cur ? (
                  <DataBadge kind="current">
                    {cur.skill} / {cur.max}
                  </DataBadge>
                ) : null
              }
            />
            <p className="text-sm text-muted-foreground">{p.summary}</p>
            {cur ? <Meter value={cur.skill} max={cur.max} tone="spectral" className="mt-4" label={`${p.name} actuel`} /> : null}
            <ul className="mt-4 flex flex-col gap-2">
              {p.milestones.map((m) => {
                const reached = cur ? cur.skill >= m.skill : false
                return (
                  <li key={m.skill} className="flex items-center gap-3 text-sm">
                    <span
                      className={cn(
                        'w-12 shrink-0 rounded border px-1.5 py-0.5 text-center font-code text-xs',
                        reached ? 'border-spectral/50 text-spectral' : 'border-gold/40 text-gold',
                      )}
                    >
                      {m.skill}
                    </span>
                    <span className={reached ? 'text-muted-foreground line-through' : ''}>{m.unlock}</span>
                  </li>
                )
              })}
            </ul>
          </Panel>
        )
      })}
    </div>
  )
}

/* ---------------- Optimisation ---------------- */

function OptimisationTab() {
  return (
    <div className="grid gap-5 lg:grid-cols-12">
      <Panel className="lg:col-span-7">
        <PanelHeader eyebrow="Priorités" title="Poids des caractéristiques" action={<Sparkles className="size-5 text-gold-dim" />} />
        <ol className="flex flex-col gap-3">
          {paladinPlaybooks.stats.map((s, i) => (
            <li key={s.stat} className="flex items-start gap-3 rounded-md border border-border bg-background/35 p-3">
              <span className="font-display text-lg text-gold">{i + 1}</span>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <span className="font-semibold">{s.stat}</span>
                  <span className="font-code text-xs text-gold">{s.target}</span>
                </div>
                <p className="text-sm text-muted-foreground">{s.note}</p>
              </div>
            </li>
          ))}
        </ol>
      </Panel>
      <Panel className="lg:col-span-5">
        <PanelHeader eyebrow="Écart" title="Toucher actuel vs cible" />
        <div className="flex items-end gap-3">
          <span className="font-display text-4xl font-bold text-spectral">1 %</span>
          <span className="pb-1.5 text-sm text-muted-foreground">sur 6 % recommandés</span>
        </div>
        <Meter value={1} max={6} tone="spectral" className="mt-4" label="Toucher actuel sur 6 %" />
        <p className="mt-4 text-sm text-muted-foreground">
          Les Gantelets de diablosaure et le Heaume cœur-de-lion comblent à eux seuls 3 % du manque. Le comparateur
          d’objets complet arrive avec le chapitre Optimisation.
        </p>
      </Panel>
    </div>
  )
}
