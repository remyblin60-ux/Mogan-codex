import { createFileRoute, Link } from '@tanstack/react-router'
import { ArrowRight, Shield, Swords, Sparkles } from 'lucide-react'

import { mainCharacter, shamanCharacter, rogueCharacter } from '@/data'
import { DataBadge, LevelRing, Meter, PageHeading, Panel, PanelHeader, Tag } from '@/components/codex/primitives'
import type { CharacterSnapshot } from '@/data/types'

export const Route = createFileRoute('/personnages')({
  head: () => ({ meta: [{ title: 'Personnages — Forever Codex' }] }),
  component: CharactersPage,
})

const cards = [
  { data: mainCharacter, icon: Shield, href: '/personnage', label: 'Fiche complète', tone: 'Paladin' },
  { data: shamanCharacter, icon: Sparkles, href: '/personnages', label: 'Fiche Armory', tone: 'Chaman Heal' },
  { data: rogueCharacter, icon: Swords, href: '/rogue', label: 'Fiche Rogue', tone: 'Voleur' },
] as const

function CharactersPage() {
  return (
    <div className="flex flex-col gap-8">
      <PageHeading
        eyebrow="Roster personnel"
        title="Mes personnages"
        description="Les trois personnages suivis dans le Forever Codex. Les données Armory sont distinguées des informations saisies manuellement."
      >
        <DataBadge kind="current">3 personnages</DataBadge>
        <DataBadge kind="reco">EU PvP</DataBadge>
      </PageHeading>

      <div className="grid gap-5 lg:grid-cols-3">
        {cards.map(({ data, icon: Icon, href, label, tone }) => (
          <CharacterCard key={data.name} data={data} Icon={Icon} href={href} label={label} tone={tone} />
        ))}
      </div>

      <Panel>
        <PanelHeader eyebrow="Suivi global" title="Progression vers le niveau 60" />
        <div className="grid gap-4 md:grid-cols-3">
          {cards.map(({ data }) => (
            <div key={data.name} className="rounded-md border border-border bg-background/30 p-4">
              <div className="flex items-center justify-between gap-3">
                <span className="font-medium">{data.name}</span>
                <span className="font-code text-gold">{data.level}/60</span>
              </div>
              <Meter value={data.level} max={60} tone="horde" label={`${data.name} niveau ${data.level} sur 60`} className="mt-3" />
              <p className="mt-2 text-xs text-muted-foreground">
                {data.level === 60 ? 'Niveau maximum atteint.' : `${60 - data.level} niveaux à parcourir.`}
              </p>
            </div>
          ))}
        </div>
      </Panel>

      <Panel>
        <PanelHeader eyebrow="État des données" title="Ce que le Codex sait actuellement" />
        <ul className="grid gap-2 text-sm text-muted-foreground md:grid-cols-3">
          <li className="rounded-md border border-border p-3"><strong className="text-foreground">Mogan</strong> · équipement, stats, talents, métiers et réputations Armory.</li>
          <li className="rounded-md border border-border p-3"><strong className="text-foreground">Nagom</strong> · équipement, stats, talents, métiers et réputations Armory.</li>
          <li className="rounded-md border border-border p-3"><strong className="text-foreground">Mogana</strong> · niveau 23 confirmé ; les données détaillées seront enrichies sans inventer de valeurs.</li>
        </ul>
      </Panel>
    </div>
  )
}

function CharacterCard({
  data,
  Icon,
  href,
  label,
  tone,
}: {
  data: CharacterSnapshot
  Icon: typeof Shield
  href: string
  label: string
  tone: string
}) {
  return (
    <Panel className="rise flex min-h-64 flex-col">
      <div className="flex items-start justify-between gap-3">
        <div className="grid size-12 place-items-center rounded-lg border border-gold/30 bg-gold/5 text-gold">
          <Icon className="size-6" />
        </div>
        <Tag>{tone}</Tag>
      </div>
      <h2 className="mt-5 font-display text-2xl font-semibold text-gilded">{data.name}</h2>
      <p className="mt-1 text-sm text-muted-foreground">{data.race} · {data.className} · {data.spec.name}</p>
      <div className="mt-5 flex items-center gap-4">
        <LevelRing level={data.level} max={data.maxLevel} size={64} />
        <div>
          <p className="font-semibold">Niveau {data.level}</p>
          <p className="text-xs text-muted-foreground">{data.faction} · {data.region} {data.realmType}</p>
        </div>
      </div>
      <Link to={href as any} className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm text-gold hover:underline">
        {label} <ArrowRight className="size-3.5" />
      </Link>
    </Panel>
  )
}
