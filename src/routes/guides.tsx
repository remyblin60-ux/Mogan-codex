import { createFileRoute, Link } from '@tanstack/react-router'
import { ArrowLeft, Check, Coins, MapPin, ScrollText, Sparkles } from 'lucide-react'

import { Panel, PanelHeader, Tag } from '@/components/codex/primitives'

export const Route = createFileRoute('/guides')({ component: GuidesPage })

const cloth = [
  ['Laine', '60', '+150', 'Dès le niveau 12'],
  ['Soie', '60', '+150', 'Dès le niveau 26'],
  ['Tisse-mage', '60', '+150', 'Dès le niveau 40'],
  ['Étoffe runique', '60', '+150', 'Dès le niveau 50'],
]

function GuidesPage() {
  return (
    <div className="mx-auto flex max-w-5xl flex-col gap-8">
      <Link to="/rogue" className="inline-flex w-fit items-center gap-1.5 text-sm text-muted-foreground hover:text-gold">
        <ArrowLeft className="size-4" /> Retour à Mogana Dwork
      </Link>

      <section className="panel panel-corners rise p-6 sm:p-10">
        <div className="flex flex-wrap items-center gap-2">
          <Tag><ScrollText className="mr-1 size-3" /> Réputation</Tag>
          <Tag>Horde</Tag>
          <Tag>Objectif Exalté</Tag>
        </div>
        <h1 className="mt-4 font-display text-4xl font-bold tracking-wide text-gilded sm:text-5xl">Trolls Sombrelance</h1>
        <p className="mt-3 max-w-3xl text-muted-foreground">
          Feuille de route de Mogana Dwork pour monter la réputation Trolls Sombrelance jusqu’à Exalté et préparer l’achat du raptor.
        </p>
        <div className="mt-6 rounded-md border border-gold/30 bg-gold/5 p-4 text-sm">
          <strong className="text-foreground">Progression actuelle :</strong>{' '}
          la réputation exacte de Mogana reste à saisir. Le Codex ne l'invente pas ; dès que la valeur en jeu est connue, elle pourra être suivie ici.
        </div>
      </section>

      <section className="grid gap-5 md:grid-cols-3">
        {[
          ['Neutre', '0 → 2 999'],
          ['Amical', '3 000 → 8 999'],
          ['Honoré', '9 000 → 20 999'],
          ['Révéré', '21 000 → 41 999'],
          ['Exalté', '42 000'],
        ].map(([name, value]) => (
          <Panel key={name} className={name === 'Exalté' ? 'border-gold/50 bg-gold/5' : ''}>
            <div className="text-xs uppercase tracking-wider text-muted-foreground">Palier</div>
            <div className="mt-1 font-display text-xl font-semibold text-gilded">{name}</div>
            <div className="mt-1 text-sm tabular-nums text-muted-foreground">{value}</div>
          </Panel>
        ))}
      </section>

      <section className="grid gap-5 lg:grid-cols-12">
        <Panel className="lg:col-span-7">
          <PanelHeader eyebrow="Route recommandée" title="Quêtes avant le farm de tissu" />
          <ol className="flex flex-col gap-3">
            {[
              ['Durotar', 'Faire les quêtes qui donnent de la réputation Trolls Sombrelance.'],
              ['Orgrimmar', 'Profiter des quêtes de capitale et des donneurs de réputation.'],
              ['Strangleronce', 'Prendre les quêtes Horde qui rapportent de la réputation Sombrelance.'],
              ['Autres zones', 'Feralas et les autres quêtes Horde peuvent compléter la réputation avant le farm répétable.'],
            ].map(([zone, text], i) => (
              <li key={zone} className="flex gap-3 rounded-md border border-border bg-background/30 p-4">
                <span className="grid size-7 shrink-0 place-items-center rounded-full border border-gold/30 text-xs text-gold">{i + 1}</span>
                <div><div className="font-medium">{zone}</div><div className="mt-1 text-sm text-muted-foreground">{text}</div></div>
              </li>
            ))}
          </ol>
        </Panel>

        <Panel className="lg:col-span-5">
          <PanelHeader eyebrow="Tissu" title="Les quatre donations" />
          <div className="overflow-hidden rounded-md border border-border">
            <table className="w-full text-left text-sm">
              <thead className="bg-background/50 text-xs uppercase tracking-wider text-muted-foreground"><tr><th className="p-3">Tissu</th><th className="p-3">Qté</th><th className="p-3">Rep.</th></tr></thead>
              <tbody>{cloth.map(([name, qty, rep, level]) => <tr key={name} className="border-t border-border"><td className="p-3"><div className="font-medium">{name}</div><div className="text-xs text-muted-foreground">{level}</div></td><td className="p-3 tabular-nums">{qty}</td><td className="p-3 tabular-nums text-gold">{rep}</td></tr>)}</tbody>
            </table>
          </div>
          <p className="mt-3 text-xs text-muted-foreground">Les quatre donations sont à faire dès que leur niveau requis est atteint.</p>
        </Panel>
      </section>

      <section className="grid gap-5 md:grid-cols-2">
        <Panel>
          <PanelHeader eyebrow="Farm principal" title="Étoffe runique" />
          <div className="flex gap-3"><div className="grid size-10 shrink-0 place-items-center rounded-md border border-gold/30 bg-background/40 text-gold"><Sparkles className="size-5" /></div><div><p className="text-sm text-muted-foreground">Après les donations, la quête répétable demande <strong className="text-foreground">20 étoffes runiques</strong> pour <strong className="text-gold">+50 réputation</strong>.</p><p className="mt-2 text-sm text-muted-foreground">Révéré → Exalté représente 21 000 points. Avec 20 étoffes runiques pour 50 réputation, cela représente 420 remises, soit 8 400 étoffes runiques si aucune autre source de réputation ne réduit le besoin.</p></div></div>
        </Panel>
        <Panel>
          <PanelHeader eyebrow="Récompense" title="Le raptor" />
          <div className="flex gap-3"><div className="grid size-10 shrink-0 place-items-center rounded-md border border-gold/30 bg-background/40 text-gold"><Coins className="size-5" /></div><div><p className="text-sm text-muted-foreground">À Exalté, <strong className="text-foreground">Zjolnir</strong> à Sen’jin vend les raptors aux races Horde concernées.</p><div className="mt-3 flex flex-wrap gap-2"><Tag><MapPin className="mr-1 size-3" /> Village de Sen’jin</Tag><Tag>Exalté</Tag><Tag>Raptor</Tag></div></div></div>
        </Panel>
      </section>

      <Panel>
        <PanelHeader eyebrow="Checklist Mogana" title="Objectif Exalté" />
        <div className="grid gap-2 sm:grid-cols-2">
          {[
            'Noter la réputation actuelle de Mogana',
            'Faire les quêtes Trolls Sombrelance disponibles',
            'Donation de laine',
            'Donation de soie',
            'Donation de tisse-mage',
            'Donation d’étoffe runique',
            'Farmer l’étoffe runique',
            'Atteindre Honoré',
            'Atteindre Révéré',
            'Atteindre Exalté',
            'Aller voir Zjolnir à Sen’jin',
            'Acheter le raptor',
          ].map((item) => <div key={item} className="flex items-center gap-3 rounded-md border border-border bg-background/30 px-3 py-2.5 text-sm"><Check className="size-4 text-gold" />{item}</div>)}
        </div>
      </Panel>

      <p className="text-xs text-muted-foreground">
        Données de route vérifiées sur des bases WoW Forever mises à jour en novembre 2026 ; certains détails de quêtes peuvent évoluer avec les données serveur.
      </p>
    </div>
  )
}
