import type { CharacterSnapshot, LevelingStep } from '../types'

/**
 * Current snapshot for Mogana Dwork.
 * Update this fixture whenever the character's in-game state changes.
 */
export const rogueCharacter: CharacterSnapshot = {
  name: 'Mogana Dwork',
  race: 'Mort-vivant',
  className: 'Voleur',
  classId: 'rogue',
  faction: 'Horde',
  region: 'EU',
  realmType: 'PvP',
  level: 23,
  maxLevel: 60,
  xp: { current: 0, needed: 0, rested: 0 },
  gold: { po: 0, pa: 0, pc: 0 },
  zone: 'À mettre à jour',
  subzone: 'À mettre à jour',
  playedHours: 0,
  spec: { name: 'Combat / leveling', points: [0, 0, 0] },
  stats: [],
  professions: [
    { name: 'Dépeçage', kind: 'primary', skill: 0, max: 0 },
    { name: 'Crochetage', kind: 'secondary', skill: 0, max: 0 },
    { name: 'Poisons', kind: 'secondary', skill: 0, max: 0 },
    { name: 'Secourisme', kind: 'secondary', skill: 0, max: 0 },
  ],
  gear: [],
  reputations: [
    { faction: 'Trolls Sombrelance', standing: 'Neutre', progress: 0 },
  ],
  source: { kind: 'manual', label: 'Niveau confirmé en jeu — données Armory à compléter', capturedAt: '2026-11-29T11:00:00Z' },
}

export const rogueLeveling: LevelingStep[] = [
  { range: [1, 10], zones: ['Clairières de Tirisfal'], dungeons: [], focus: 'Prise en main du voleur, premiers poisons et progression rapide.', status: 'done' },
  { range: [10, 20], zones: ['Clairières de Tirisfal', 'Forêt des Pins argentés'], dungeons: ['Les Mortemines'], focus: 'Crochetage, pickpocket et amélioration des armes.', status: 'done' },
  { range: [20, 25], zones: ['Contreforts de Hautebrande', 'Les Paluns'], dungeons: ['Cavernes des Lamentations', 'Donjon d’Ombrecroc'], focus: 'Poisons, équipement de leveling et quêtes de classe.', status: 'current' },
  { range: [25, 30], zones: ['Vallée de Strangleronce', 'Les Paluns'], dungeons: ['Le Gouffre de Ragefeu', 'Les Mortemines'], focus: 'Poursuivre les quêtes Horde et préparer le prochain palier de donjons.', status: 'next' },
  { range: [30, 40], zones: ['Strangleronce', 'Hinterlands', 'Mille pointes'], dungeons: ['Monastère écarlate'], focus: 'Optimiser les armes, les poisons et le matériel PvP de leveling.', status: 'later' },
  { range: [40, 50], zones: ['Tanaris', 'Gorges des Vents brûlants', 'Feralas'], dungeons: ['Zul’Farrak', 'Maraudon'], focus: 'Préparer le passage vers le contenu de haut niveau.', status: 'later' },
  { range: [50, 60], zones: ['Maleterres', 'Terres foudroyées', 'Silithus'], dungeons: ['Stratholme', 'Scholomance'], focus: 'Finaliser l’équipement et les objectifs 60.', status: 'later' },
]
