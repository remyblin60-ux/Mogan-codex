import { createFileRoute, Link } from '@tanstack/react-router'
import { ArrowRight, Clock, MapPin } from 'lucide-react'

import { mainCharacter as c, paladinTalents } from '@/data'
import {
  DataBadge,
  LevelRing,
  Meter,
  Money,
  PageHeading,
  Panel,
  PanelHeader,
  formatNumber,
} from '@/components/codex/primitives'
import { GearSlotCard } from '@/components/codex/GearSlot'
import { TalentTreeView } from '@/components/codex/TalentTree'

export const Route = createFileRoute('/personnage')({
  head: () => ({ meta: [{ title: 'Mogan Dwork — Forever Codex' }] }),
  component: CharacterSheet,
})

const leftSlots = ['Tête', 'Cou', 'Épaules', 'Dos', 'Torse', 'Poignets']
const rightSlots = ['Mains', 'Taille', 'Jambes', 'Pieds', 'Doigt 1', 'Doigt 2']
const bottomSlots = ['Bijou 1', 'Bijou 2', 'Arme', 'Relique']

function CharacterSheet() {
  const bySlot = (names: string[]) => c.gear.filter((g) => names.includes(g.slot))
  const capturedAt = new Date(c.source.capturedAt).toLocaleString('fr-FR', {
    day: 'numeric',
    month: 'long',
    hour: '2-digit',
    minute: '2-digit',
  })

  return (
    <div className="flex flex-col gap-8">
      <PageHeading
        eyebrow="Personnage principal · fiche actuelle"
        title={c.name}
        description={`${c.race} ${c.className.toLowerCase()} de la ${c.faction}, royaume ${c.region} ${c.realmType}. Cette fiche montre uniquement l’état réel du personnage.`}
      >
        <DataBadge kind="current" />
        <DataBadge kind="example">Instantané du {capturedAt}</DataBadge>
      </PageHeading>

      {/* Paper doll */}
      <Panel className="rise">
        <PanelHeader
          eyebrow="Équipement porté"
          title="Feuille d’équipement"
          action={
            <Link
              to="/paladin"
              search={{ onglet: 'equipement' }}
              className="inline-flex items-center gap-1.5 text-sm text-gold hover:underline"
            >
              Recommandations <ArrowRight className="size-3.5" />
            </Link>
          }
        />
        <div className="grid gap-4 lg:grid-cols-[1fr_minmax(15rem,20rem)_1fr]">
          <div className="flex flex-col gap-2.5">
            {bySlot(leftSlots).map((g) => (
              <GearSlotCard key={g.slot} item={g} />
            ))}
          </div>

          <figure className="relative order-first overflow-hidden rounded-lg border border-gold/30 lg:order-none">
            <img
              src="/.netlify/images?url=/img/knight.png&w=640&fm=webp&q=75"
              alt="Illustration d’un chevalier mort-vivant en armure de plaques dorées"
              width={640}
              height={853}
              className="h-72 w-full object-cover object-top sm:h-96 lg:h-full"
            />
            <div className="absolute inset-0 bg-linear-to-t from-[oklch(0.14_0.013_262)] via-transparent to-transparent" aria-hidden="true" />
            <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4">
              <div>
                <p className="font-display text-xl font-bold text-gilded">{c.name}</p>
                <p className="text-xs text-foreground/80">
                  {c.spec.name} · <span className="font-code text-gold">{c.spec.points.join('/')}</span>
                </p>
              </div>
              <LevelRing level={c.level} max={c.maxLevel} size={72} />
            </figcaption>
          </figure>

          <div className="flex flex-col gap-2.5">
            {bySlot(rightSlots).map((g) => (
              <GearSlotCard key={g.slot} item={g} align="right" />
            ))}
          </div>
        </div>
        <div className="mt-4 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
          {bySlot(bottomSlots).map((g) => (
            <GearSlotCard key={g.slot} item={g} />
          ))}
        </div>
      </Panel>

      <div className="grid gap-5 lg:grid-cols-12">
        <Panel className="lg:col-span-4">
          <PanelHeader eyebrow="Progression" title="Niveau & ressources" />
          <div className="mb-1.5 flex justify-between text-sm">
            <span className="text-muted-foreground">XP niveau {c.level}</span>
            <span className="tabular-nums">
              {formatNumber(c.xp.current)} / {formatNumber(c.xp.needed)}
            </span>
          </div>
          <Meter value={c.xp.current} max={c.xp.needed} label="Expérience" overlay={{ value: c.xp.rested, tone: 'rested' }} />
          <dl className="mt-5 flex flex-col gap-3 text-sm">
            <div className="flex justify-between gap-3">
              <dt className="flex items-center gap-1.5 text-muted-foreground">
                <MapPin className="size-3.5" aria-hidden="true" /> Position
              </dt>
              <dd>
                {c.zone} · {c.subzone}
              </dd>
            </div>
            <div className="flex justify-between gap-3">
              <dt className="text-muted-foreground">Bourse</dt>
              <dd>
                <Money {...c.gold} />
              </dd>
            </div>
            <div className="flex justify-between gap-3">
              <dt className="flex items-center gap-1.5 text-muted-foreground">
                <Clock className="size-3.5" aria-hidden="true" /> Temps de jeu
              </dt>
              <dd className="tabular-nums">{String(c.playedHours).replace('.', ',')} h</dd>
            </div>
          </dl>
        </Panel>

        <Panel className="lg:col-span-8">
          <PanelHeader eyebrow="Feuille de personnage" title="Caractéristiques" />
          <dl className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 md:grid-cols-4">
            {c.stats.map((s) => (
              <div key={s.label} className="rounded-md border border-border bg-background/40 px-3 py-2.5">
                <dt className="text-xs text-muted-foreground">{s.label}</dt>
                <dd className="mt-0.5 font-display text-lg font-semibold tabular-nums">{s.value}</dd>
              </div>
            ))}
          </dl>
        </Panel>
      </div>

      <section aria-labelledby="talents-actuels" className="flex flex-col gap-4">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="eyebrow mb-1">Arbres de talents</p>
            <h2 id="talents-actuels" className="font-display text-2xl font-semibold tracking-wide">
              Talents actuels
            </h2>
          </div>
          <Link
            to="/paladin"
            search={{ onglet: 'talents' }}
            className="inline-flex items-center gap-1.5 text-sm text-gold hover:underline"
          >
            Comparer au build cible <ArrowRight className="size-3.5" />
          </Link>
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          {paladinTalents.map((t) => (
            <TalentTreeView key={t.id} tree={t} mode="current" />
          ))}
        </div>
      </section>

      <div className="grid gap-5 md:grid-cols-2">
        <Panel>
          <PanelHeader eyebrow="Savoir-faire" title="Métiers" />
          <ul className="flex flex-col gap-4">
            {c.professions.map((p) => (
              <li key={p.name}>
                <div className="mb-1.5 flex justify-between text-sm">
                  <span className="font-medium">{p.name}</span>
                  <span className="tabular-nums text-muted-foreground">
                    {p.skill} / {p.max}
                  </span>
                </div>
                <Meter value={p.skill} max={p.max} tone="spectral" label={`${p.name} ${p.skill} sur ${p.max}`} />
              </li>
            ))}
          </ul>
        </Panel>
        <Panel>
          <PanelHeader eyebrow="Allégeances" title="Réputations" />
          <ul className="flex flex-col gap-4">
            {c.reputations.map((r) => (
              <li key={r.faction}>
                <div className="mb-1.5 flex justify-between text-sm">
                  <span className="font-medium">{r.faction}</span>
                  <span className="text-muted-foreground">
                    {r.standing} · {r.progress} %
                  </span>
                </div>
                <Meter value={r.progress} tone="horde" label={`${r.faction} : ${r.standing}`} />
              </li>
            ))}
          </ul>
        </Panel>
      </div>
    </div>
  )
}
