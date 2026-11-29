import type { ReactNode } from 'react'
import { createFileRoute, Link } from '@tanstack/react-router'
import {
  ArrowRight,
  Clock,
  Compass,
  Hammer,
  Lock,
  MapPin,
  Sparkles,
  Target,
  TrendingUp,
} from 'lucide-react'

import {
  checklistPreview,
  mainCharacter as c,
  nextSteps,
  objectives,
  paladinGearRecommendations,
  paladinLeveling,
  sections,
  type Objective,
} from '@/data'
import {
  DataBadge,
  LevelRing,
  Meter,
  Money,
  Panel,
  PanelHeader,
  Tag,
  formatNumber,
  qualityText,
} from '@/components/codex/primitives'
import { cn } from '@/lib/utils'

export const Route = createFileRoute('/')({
  component: Dashboard,
})

const horizonLabels: Record<Objective['horizon'], string> = {
  now: 'Maintenant',
  soon: 'Bientôt',
  level60: 'Niveau 60',
  raid: 'Raid',
}

function Dashboard() {
  const xpPct = Math.round((c.xp.current / c.xp.needed) * 1000) / 10
  const equipped = c.gear.filter((g) => g.itemLevel > 0)
  const avgIlvl = Math.round((equipped.reduce((s, g) => s + g.itemLevel, 0) / equipped.length) * 10) / 10
  const emptySlots = c.gear.length - equipped.length
  const keyStats = c.stats.filter((s) =>
    ['Points de vie', 'Force', 'Puissance d’attaque', 'Critique'].includes(s.label),
  )
  const capturedAt = new Date(c.source.capturedAt).toLocaleDateString('fr-FR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
  const currentStep = paladinLeveling.find((s) => s.status === 'current')
  const topUpgrades = paladinGearRecommendations.filter((g) => g.phase === 'leveling').slice(1, 4)

  return (
    <div className="flex flex-col gap-10 sm:gap-14">
      {/* ---------- Hero ---------- */}
      <section className="panel panel-corners rise relative overflow-hidden">
        <img
          src="/.netlify/images?url=/img/hero.png&w=1600&fm=webp&q=75"
          srcSet="/.netlify/images?url=/img/hero.png&w=800&fm=webp&q=70 800w, /.netlify/images?url=/img/hero.png&w=1600&fm=webp&q=75 1600w"
          sizes="(min-width: 1024px) 70vw, 100vw"
          alt=""
          className="absolute inset-0 size-full object-cover object-[70%_center] opacity-70"
          fetchPriority="high"
        />
        <div
          className="absolute inset-0 bg-[linear-gradient(90deg,oklch(0.15_0.014_262/0.97)_0%,oklch(0.15_0.014_262/0.85)_45%,oklch(0.15_0.014_262/0.25)_100%)]"
          aria-hidden="true"
        />
        <div className="relative grid gap-8 p-6 sm:p-10 lg:grid-cols-[1fr_auto] lg:items-end">
          <div className="max-w-2xl">
            <div className="mb-4 flex flex-wrap items-center gap-2">
              <DataBadge kind="current" />
              <DataBadge kind="example">
                {c.source.label} · {capturedAt}
              </DataBadge>
            </div>
            <p className="eyebrow mb-2">Personnage principal</p>
            <h1 className="font-display text-4xl leading-tight font-bold tracking-wide text-gilded sm:text-6xl">
              {c.name}
            </h1>
            <p className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-base text-foreground/85 sm:text-lg">
              <span>{c.race}</span>
              <span className="text-gold-dim" aria-hidden="true">✦</span>
              <span>{c.className}</span>
              <span className="text-gold-dim" aria-hidden="true">✦</span>
              <span className="font-semibold text-[oklch(0.72_0.14_30)]">{c.faction}</span>
              <span className="text-gold-dim" aria-hidden="true">✦</span>
              <span>
                {c.region} {c.realmType}
              </span>
            </p>

            <div className="mt-7 max-w-xl">
              <div className="mb-2 flex items-baseline justify-between text-sm">
                <span className="text-muted-foreground">
                  Expérience · <span className="text-foreground">{xpPct} %</span>
                </span>
                <span className="tabular-nums text-muted-foreground">
                  {formatNumber(c.xp.current)} / {formatNumber(c.xp.needed)}
                </span>
              </div>
              <Meter
                value={c.xp.current}
                max={c.xp.needed}
                label="Expérience vers le niveau suivant"
                className="h-3"
                overlay={{ value: c.xp.rested, tone: 'rested' }}
              />
              <p className="mt-2 text-xs text-muted-foreground">
                <span className="text-q-rare">{formatNumber(c.xp.rested)} XP</span> de repos disponibles
              </p>
            </div>

            <dl className="mt-7 grid grid-cols-2 gap-x-6 gap-y-4 text-sm sm:grid-cols-3">
              <div>
                <dt className="flex items-center gap-1.5 text-muted-foreground">
                  <MapPin className="size-3.5" aria-hidden="true" /> Position
                </dt>
                <dd className="mt-0.5 font-medium">
                  {c.zone} · {c.subzone}
                </dd>
              </div>
              <div>
                <dt className="text-muted-foreground">Bourse</dt>
                <dd className="mt-0.5 font-medium">
                  <Money {...c.gold} />
                </dd>
              </div>
              <div>
                <dt className="flex items-center gap-1.5 text-muted-foreground">
                  <Clock className="size-3.5" aria-hidden="true" /> Temps de jeu
                </dt>
                <dd className="mt-0.5 font-medium tabular-nums">
                  {Math.floor(c.playedHours)} h {Math.round((c.playedHours % 1) * 60)} min
                </dd>
              </div>
            </dl>
          </div>
          <div className="flex items-center gap-5 lg:flex-col lg:items-end">
            <LevelRing level={c.level} max={c.maxLevel} size={132} />
            <div className="text-sm lg:text-right">
              <div className="text-muted-foreground">Spécialisation</div>
              <div className="font-medium">{c.spec.name}</div>
              <div className="mt-0.5 font-code text-xs text-gold">{c.spec.points.join(' / ')}</div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Folio I : current state ---------- */}
      <section aria-labelledby="folio-current" className="flex flex-col gap-5">
        <FolioHeader
          id="folio-current"
          numeral="I"
          title="État actuel"
          subtitle="Ce que le personnage possède et maîtrise aujourd’hui, tel qu’importé."
          badge={<DataBadge kind="current" />}
          tone="spectral"
        />
        <div className="grid gap-5 lg:grid-cols-12">
          <Panel className="rise lg:col-span-5" style={{ animationDelay: '80ms' }}>
            <PanelHeader eyebrow="Caractéristiques" title="Profil de combat" />
            <dl className="grid grid-cols-2 gap-3">
              {keyStats.map((s) => (
                <div key={s.label} className="rounded-md border border-border bg-background/40 p-3">
                  <dt className="text-xs text-muted-foreground">{s.label}</dt>
                  <dd className="mt-1 font-display text-2xl font-semibold tabular-nums">{s.value}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-5 flex items-center justify-between rounded-md border border-border bg-background/30 px-3 py-2.5 text-sm">
              <span className="text-muted-foreground">Niveau d’objet moyen</span>
              <span className="font-semibold tabular-nums">{String(avgIlvl).replace('.', ',')}</span>
            </div>
            <div className="mt-2 flex items-center justify-between rounded-md border border-border bg-background/30 px-3 py-2.5 text-sm">
              <span className="text-muted-foreground">Emplacements vides</span>
              <span className={cn('font-semibold', emptySlots > 0 && 'text-[oklch(0.72_0.14_30)]')}>
                {emptySlots}
              </span>
            </div>
            <Link
              to="/personnage"
              className="mt-5 inline-flex items-center gap-1.5 text-sm text-gold hover:underline"
            >
              Fiche complète du personnage <ArrowRight className="size-3.5" />
            </Link>
          </Panel>

          <Panel className="rise lg:col-span-4" style={{ animationDelay: '140ms' }}>
            <PanelHeader eyebrow="Savoir-faire" title="Métiers" />
            <ul className="flex flex-col gap-4">
              {c.professions.map((p) => (
                <li key={p.name}>
                  <div className="mb-1.5 flex items-baseline justify-between text-sm">
                    <span className="font-medium">
                      {p.name}
                      {p.kind === 'secondary' ? (
                        <span className="ml-1.5 text-xs text-muted-foreground">secondaire</span>
                      ) : null}
                    </span>
                    <span className="tabular-nums text-muted-foreground">
                      {p.skill} / {p.max}
                    </span>
                  </div>
                  <Meter value={p.skill} max={p.max} tone="spectral" label={`${p.name} ${p.skill} sur ${p.max}`} />
                </li>
              ))}
            </ul>
          </Panel>

          <Panel className="rise lg:col-span-3" style={{ animationDelay: '200ms' }}>
            <PanelHeader eyebrow="Allégeances" title="Réputations" />
            <ul className="flex flex-col gap-4">
              {c.reputations.map((r) => (
                <li key={r.faction}>
                  <div className="mb-1.5 flex items-baseline justify-between gap-2 text-sm">
                    <span className="truncate font-medium">{r.faction}</span>
                    <span className="shrink-0 text-xs text-muted-foreground">{r.standing}</span>
                  </div>
                  <Meter value={r.progress} tone="horde" label={`${r.faction} : ${r.standing}`} className="h-2" />
                </li>
              ))}
            </ul>
          </Panel>
        </div>
      </section>

      {/* ---------- Folio II : recommendations & goals ---------- */}
      <section aria-labelledby="folio-future" className="flex flex-col gap-5">
        <FolioHeader
          id="folio-future"
          numeral="II"
          title="Recommandations & objectifs"
          subtitle="Ce que le Codex conseille de faire ensuite. Rien ici n’est encore acquis."
          badge={
            <div className="flex flex-wrap gap-2">
              <DataBadge kind="reco" />
              <DataBadge kind="goal" />
            </div>
          }
          tone="gold"
        />

        <div className="grid gap-5 lg:grid-cols-12">
          <Panel className="lg:col-span-7">
            <PanelHeader
              eyebrow="Feuille de route"
              title="Objectifs par horizon"
              action={<Target className="size-5 text-gold-dim" aria-hidden="true" />}
            />
            <div className="grid gap-5 sm:grid-cols-2">
              {(Object.keys(horizonLabels) as Objective['horizon'][]).map((h) => (
                <div key={h}>
                  <div className="mb-2.5 flex items-center gap-2">
                    <span
                      className={cn(
                        'size-2 rounded-full',
                        h === 'now' && 'bg-gold',
                        h === 'soon' && 'bg-gold-dim',
                        h === 'level60' && 'bg-spectral',
                        h === 'raid' && 'bg-horde',
                      )}
                      aria-hidden="true"
                    />
                    <h3 className="font-display text-sm font-semibold tracking-wider uppercase">
                      {horizonLabels[h]}
                    </h3>
                  </div>
                  <ul className="flex flex-col gap-2.5">
                    {objectives
                      .filter((o) => o.horizon === h)
                      .map((o) => (
                        <li
                          key={o.id}
                          className="rounded-md border border-border bg-background/35 p-3 transition-colors hover:border-gold/35 motion-reduce:transition-none"
                        >
                          <div className="flex items-start justify-between gap-2">
                            <p className="text-sm font-semibold">{o.title}</p>
                            <Tag className="shrink-0 text-[0.65rem]">{o.tag}</Tag>
                          </div>
                          <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{o.detail}</p>
                          {o.progress !== undefined ? (
                            <div className="mt-2.5 flex items-center gap-2">
                              <Meter value={o.progress} label={`${o.title} : ${o.progress} %`} className="h-1.5" />
                              <span className="text-[0.7rem] text-muted-foreground tabular-nums">{o.progress} %</span>
                            </div>
                          ) : null}
                        </li>
                      ))}
                  </ul>
                </div>
              ))}
            </div>
          </Panel>

          <div className="flex flex-col gap-5 lg:col-span-5">
            <Panel>
              <PanelHeader
                eyebrow="Session suivante"
                title="Prochaines étapes"
                action={<Compass className="size-5 text-gold-dim" aria-hidden="true" />}
              />
              <ol className="flex flex-col gap-3">
                {nextSteps.map((s, i) => (
                  <li key={s.label} className="flex items-start gap-3">
                    <span className="grid size-7 shrink-0 place-items-center rounded-full border border-gold/40 font-display text-xs text-gold">
                      {i + 1}
                    </span>
                    <div className="min-w-0 pt-0.5">
                      <p className="text-sm font-medium">{s.label}</p>
                      <p className="text-xs text-muted-foreground">
                        {s.kind} · {s.zone}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
              {currentStep ? (
                <div className="mt-5 rounded-md border border-gold/25 bg-gold/5 p-3 text-sm">
                  <p className="eyebrow mb-1">
                    Tranche {currentStep.range[0]}–{currentStep.range[1]}
                  </p>
                  <p className="text-foreground/90">{currentStep.focus}</p>
                </div>
              ) : null}
            </Panel>

            <Panel>
              <PanelHeader
                eyebrow="Équipement"
                title="Améliorations prioritaires"
                action={<TrendingUp className="size-5 text-gold-dim" aria-hidden="true" />}
              />
              <ul className="flex flex-col gap-3">
                {topUpgrades.map((g) => (
                  <li key={g.name} className="flex items-start gap-3">
                    <span className="mt-0.5 w-16 shrink-0 text-xs text-muted-foreground">{g.slot}</span>
                    <div className="min-w-0">
                      <p className={cn('text-sm font-semibold', qualityText[g.quality])}>{g.name}</p>
                      <p className="text-xs text-muted-foreground">{g.source}</p>
                    </div>
                  </li>
                ))}
              </ul>
              <Link
                to="/paladin"
                search={{ onglet: 'equipement' }}
                className="mt-5 inline-flex items-center gap-1.5 text-sm text-gold hover:underline"
              >
                Comparer actuel et recommandé <ArrowRight className="size-3.5" />
              </Link>
            </Panel>
          </div>
        </div>

        <Panel className="grid gap-6 md:grid-cols-[auto_1fr] md:items-center">
          <div className="flex items-center gap-4">
            <div className="grid size-16 place-items-center rounded-full border border-gold/40 bg-background/40">
              <span className="font-display text-xl font-bold text-gilded">
                {Math.round((checklistPreview.done / checklistPreview.total) * 100)}%
              </span>
            </div>
            <div>
              <p className="eyebrow">Checklist de progression</p>
              <p className="text-sm text-muted-foreground">
                {checklistPreview.done} étapes sur {checklistPreview.total}
              </p>
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {checklistPreview.groups.map((g) => (
              <div key={g.name}>
                <div className="mb-1.5 flex justify-between text-xs">
                  <span>{g.name}</span>
                  <span className="text-muted-foreground tabular-nums">
                    {g.done}/{g.total}
                  </span>
                </div>
                <Meter value={g.done} max={g.total} label={`${g.name} : ${g.done} sur ${g.total}`} className="h-2" />
              </div>
            ))}
          </div>
        </Panel>
      </section>

      {/* ---------- Chapters ---------- */}
      <section aria-labelledby="chapters" className="flex flex-col gap-5">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="eyebrow mb-1.5">Sommaire</p>
            <h2 id="chapters" className="font-display text-2xl font-semibold tracking-wide">
              Chapitres du Codex
            </h2>
          </div>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {sections
            .filter((s) => s.slug !== 'tableau-de-bord')
            .map((s) => {
              const content = (
                <>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-display font-semibold tracking-wide">{s.title}</span>
                    {s.status === 'live' ? (
                      <Sparkles className="size-4 text-gold" aria-hidden="true" />
                    ) : (
                      <Lock className="size-4 text-muted-foreground" aria-hidden="true" />
                    )}
                  </div>
                  <p className="mt-1 text-sm text-muted-foreground">{s.short}</p>
                  <p className="mt-3 text-xs">
                    {s.status === 'live' ? (
                      <span className="text-spectral">Ouvert</span>
                    ) : (
                      <span className="text-muted-foreground">Étape {s.milestone} de la feuille de route</span>
                    )}
                  </p>
                </>
              )
              const cls =
                'panel block p-4 transition-[border-color,transform] duration-200 hover:-translate-y-0.5 hover:border-gold/50 motion-reduce:transition-none motion-reduce:hover:translate-y-0'
              return s.status === 'live' && s.to ? (
                <Link key={s.slug} to={s.to} className={cls}>
                  {content}
                </Link>
              ) : (
                <Link key={s.slug} to="/chapitre/$slug" params={{ slug: s.slug }} className={cn(cls, 'opacity-85')}>
                  {content}
                </Link>
              )
            })}
        </div>
      </section>

      <p className="flex items-center justify-center gap-2 pb-4 text-center text-xs text-muted-foreground">
        <Hammer className="size-3.5" aria-hidden="true" />
        Forever Codex — codex personnel non officiel. Aucune ressource graphique du jeu n’est utilisée.
      </p>
    </div>
  )
}

function FolioHeader({
  id,
  numeral,
  title,
  subtitle,
  badge,
  tone,
}: {
  id: string
  numeral: string
  title: string
  subtitle: string
  badge: ReactNode
  tone: 'spectral' | 'gold'
}) {
  return (
    <div
      className={cn(
        'flex flex-col gap-3 border-l-2 pl-4 sm:flex-row sm:items-end sm:justify-between',
        tone === 'spectral' ? 'border-spectral/60' : 'border-gold/70',
      )}
    >
      <div>
        <p className={cn('eyebrow mb-1', tone === 'spectral' ? 'text-spectral/80' : '')}>Folio {numeral}</p>
        <h2 id={id} className="font-display text-2xl font-semibold tracking-wide sm:text-3xl">
          {title}
        </h2>
        <p className="mt-1 text-sm text-muted-foreground">{subtitle}</p>
      </div>
      {badge}
    </div>
  )
}
