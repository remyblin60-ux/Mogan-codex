import type { Objective } from '../types'

/**
 * Goals & recommendations shown on the dashboard. These are FUTURE-facing and
 * must never be rendered inside a "current state" panel.
 * EXAMPLE DATA — later computed from the FDB1 snapshot + checklist state.
 */
export const objectives: Objective[] = [
  { id: 'lvl-44', title: 'Atteindre le niveau 44', detail: '35 386 XP restants — environ 14 quêtes de Tanaris avec le bonus de repos.', horizon: 'now', progress: 60, tag: 'Leveling' },
  { id: 'zf', title: 'Nettoyer Zul’Farrak', detail: 'Quêtes « Divino-matic », « Tiare des profondeurs » et « Gahz’rilla » en une seule sortie.', horizon: 'now', progress: 33, tag: 'Donjon' },
  { id: 'eng-225', title: 'Ingénierie 225', detail: 'Encore 20 points : grenades en fer puis lunettes de compétence.', horizon: 'now', progress: 82, tag: 'Métier' },
  { id: 'mining-250', title: 'Minage 250 → Thorium', detail: 'Boucle Gorge des Vents brûlants dès le niveau 48.', horizon: 'soon', progress: 76, tag: 'Métier' },
  { id: 'brd-attune', title: 'Harmonisation Rochenoire', detail: 'Clé de l’ombreforge et quête « Le Cœur de la montagne ».', horizon: 'soon', tag: 'Accès' },
  { id: 'epic-mount', title: 'Monture épique', detail: '1 000 po à réunir — Thorium et Arcanite au cours de la progression.', horizon: 'level60', progress: 4, tag: 'Or' },
  { id: 'build-60', title: 'Build 20 / 0 / 31', detail: 'Respé vers Illumination + Consécration une fois Vengeance complété.', horizon: 'level60', tag: 'Talents' },
  { id: 'fr-gear', title: 'Résistance au feu', detail: 'Viser ~120 de résistance feu pour les rencontres du Cœur du Magma.', horizon: 'raid', tag: 'Raid' },
  { id: 'mc-attune', title: 'Harmonisation Cœur du Magma', detail: 'Fragment du Cœur — quête « Le Cœur du Magma » depuis les Profondeurs de Rochenoire.', horizon: 'raid', tag: 'Raid' },
  { id: 'consumables', title: 'Stock de consommables', detail: 'Élixirs de la mangouste, Élixirs des géants, pierres à aiguiser denses, potions de soin majeures.', horizon: 'raid', tag: 'Raid' },
]

export const checklistPreview = {
  done: 47,
  total: 132,
  groups: [
    { name: 'Quêtes de classe', done: 6, total: 9 },
    { name: 'Donjons 40–60', done: 4, total: 15 },
    { name: 'Harmonisations', done: 0, total: 5 },
    { name: 'Métiers', done: 12, total: 28 },
  ],
}

export const nextSteps = [
  { label: 'Rendre « Le Gnome perdu » à Gadgetzan', zone: 'Tanaris', kind: 'Quête' },
  { label: 'Filons de vrai-argent — Trou de Lacorne', zone: 'Tanaris', kind: 'Farming' },
  { label: 'Groupe Zul’Farrak (LFG Gadgetzan)', zone: 'Tanaris', kind: 'Donjon' },
  { label: 'Former la Bénédiction de sagesse rang 4', zone: 'Fossoyeuse', kind: 'Classe' },
]
