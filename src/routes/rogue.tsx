import { createFileRoute, Link } from '@tanstack/react-router'
import { ArrowRight, Check, LockKeyhole, MapPin, Skull, Target } from 'lucide-react'

import { rogueCharacter as c, rogueLeveling } from '@/data'
import { DataBadge, LevelRing, Meter, Panel, PanelHeader, Tag } from '@/components/codex/primitives'

export const Route = createFileRoute('/rogue')({
  component: RoguePage,
})

function RoguePage() {
  const current = rogueLeveling.find((step) => step.status === 'current')

  return (
    <div className="flex flex-col gap-8 sm:gap-10">
      <section className="panel panel-corners rise relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,oklch(0.35_0.08_28/0.22),transparent_45%)]" aria-hidden="true" />
        <div className="relative grid gap-8 p-6 sm:p-10 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <div className="mb-4 flex flex-wrap items-center gap-2">
              <DataBadge kind="current">Progression réelle</DataBadge>
              <DataBadge kind="reco">Guide Rogue</DataBadge>
            </div>
            <p className="eyebrow mb-2">Personnage secondaire</p>
            <h1 className="font-display text-4xl font-bold tracking-wide text-gilded sm:text-6xl">{c.name}</h1>
            <p className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-base text-foreground/85 sm:text-lg">
              <span>{c.race}</span><span className="text-gold-dim">✦</span><span>{c.className}</span>
              <span className="text-gold-dim">✦</span><span className="text-[oklch(0.72_0.14_30)]">{c.faction}</span>
            </p>
            <p className="mt-4 max-w-2xl text-sm text-muted-foreground">
              Le suivi de Mogana commence ici. Niveau actuel : <strong className="text-foreground">23</strong>. Les champs de statistiques, équipement et métiers seront complétés au fur et à mesure de la progression.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              <Tag>Voleur</Tag><Tag>Mort-vivant</Tag><Tag>Horde PvP</Tag><Tag>Niveau 23</Tag>
            </div>
          </div>
          <div className="flex items-center gap-5 lg:flex-col lg:items-end">
            <LevelRing level={23} max={60} size={132} />
            <div className="text-sm lg:text-right"><div className="text-muted-foreground">Orientation</div><div className="font-medium">Leveling / PvP</div></div>
          </div>
        </div>
      </section>

      <section className="grid gap-5 lg:grid-cols-12">
        <Panel className="lg:col-span-7">
          <PanelHeader eyebrow="Progression" title="Route de leveling" />
          <div className="flex flex-col gap-3">
            {rogueLeveling.map((step) => (
              <div key={`${step.range[0]}-${step.range[1]}`} className={`rounded-md border p-4 ${step.status === 'current' ? 'border-gold/50 bg-gold/5' : 'border-border bg-background/30'}`}>
                <div className="flex items-start gap-3">
                  <div className="mt-0.5 grid size-8 shrink-0 place-items-center rounded-full border border-border bg-background/60 text-gold">
                    {step.status === 'done' ? <Check className="size-4" /> : step.status === 'current' ? <Target className="size-4" /> : <LockKeyhole className="size-3.5" />}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="font-display text-lg font-semibold">Niveaux {step.range[0]}–{step.range[1]}</h3>
                      <span className="text-xs uppercase tracking-wider text-muted-foreground">{step.status}</span>
                    </div>
                    <p className="mt-1 text-sm text-muted-foreground">{step.focus}</p>
                    <div className="mt-3 flex flex-wrap gap-2 text-xs">
                      {step.zones.map((zone) => <Tag key={zone}><MapPin className="mr-1 inline size-3" />{zone}</Tag>)}
                      {step.dungeons.map((dungeon) => <Tag key={dungeon}>{dungeon}</Tag>)}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Panel>

        <div className="flex flex-col gap-5 lg:col-span-5">
          <Panel>
            <PanelHeader eyebrow="Objectif actuel" title="Niveau 23 → 25" />
            <p className="text-sm text-muted-foreground">{current?.focus}</p>
            <Meter value={1} max={2} tone="horde" label="Palier 20–25" className="mt-5" />
            <p className="mt-2 text-xs text-muted-foreground">Prochaine étape : atteindre le niveau 25.</p>
          </Panel>
          <Panel>
            <PanelHeader eyebrow="À suivre" title="Outils du voleur" />
            <ul className="flex flex-col gap-3 text-sm text-muted-foreground">
              <li>☐ Monter le crochetage avec les outils adaptés</li>
              <li>☐ Poursuivre le dépeçage pendant le leveling</li>
              <li>☐ Débloquer et monter les poisons</li>
              <li>☐ Compléter le stuff PvE/PvP par palier</li>
              <li>☐ Préparer les armes pour le prochain donjon</li>
            </ul>
          </Panel>
          <Panel>
            <PanelHeader eyebrow="Réputation" title="Trolls Sombrelance" />
            <p className="text-sm text-muted-foreground">Objectif : monter la réputation jusqu’à Exalté pour débloquer l’achat du raptor.</p>
            <Link to="/chapitre/$slug" params={{ slug: 'guides' }} className="mt-4 inline-flex items-center gap-1.5 text-sm text-gold hover:underline">
              Voir les guides <ArrowRight className="size-3.5" />
            </Link>
          </Panel>
        </div>
      </section>

      <section className="grid gap-5 md:grid-cols-2">
        <Panel>
          <PanelHeader eyebrow="Métiers" title="Progression à renseigner" />
          <div className="grid grid-cols-2 gap-3 text-sm">
            {c.professions.map((p) => <div key={p.name} className="rounded-md border border-border bg-background/30 p-3"><div className="font-medium">{p.name}</div><div className="mt-1 text-xs text-muted-foreground">{p.skill ? `${p.skill} / ${p.max}` : 'Non renseigné'}</div></div>)}
          </div>
        </Panel>
        <Panel>
          <PanelHeader eyebrow="Identité" title="Mogana Dwork" />
          <div className="flex items-center gap-4"><div className="grid size-12 place-items-center rounded-lg border border-gold/30 bg-background/50 text-gold"><Skull className="size-6" /></div><div><div className="font-semibold">Mort-vivant · Voleur</div><div className="text-sm text-muted-foreground">Horde · EU PvP · Niveau 23</div></div></div>
        </Panel>
      </section>
    </div>
  )
}
