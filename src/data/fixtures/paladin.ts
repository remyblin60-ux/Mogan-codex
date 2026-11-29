import type {
  GearRecommendation,
  LevelingStep,
  ProfessionAdvice,
  TalentTree,
} from '../types'

/**
 * Paladin guide content (recommendations, not current state).
 * EXAMPLE DATA — to be curated and verified against WoW Forever; later served from the database.
 */

export const paladinBuild = {
  name: 'Vindicte 20 / 0 / 31',
  summary:
    'Build hybride solide en leveling comme en PvP sauvage : Sceau d’autorité, Vengeance et Aura de sainteté pour les dégâts, Illumination et Consécration pour l’autonomie.',
}

export const paladinTalents: TalentTree[] = [
  {
    id: 'holy',
    name: 'Sacré',
    role: 'Soins & mana',
    talents: [
      { name: 'Force divine', tier: 1, col: 2, max: 5, current: 2, target: 5 },
      { name: 'Intelligence divine', tier: 1, col: 3, max: 5, current: 0, target: 5 },
      { name: 'Focalisation spirituelle', tier: 2, col: 2, max: 5, current: 0, target: 0 },
      { name: 'Sceau de piété amélioré', tier: 2, col: 3, max: 5, current: 0, target: 0 },
      { name: 'Lumière guérisseuse', tier: 3, col: 1, max: 3, current: 0, target: 0 },
      { name: 'Consécration', tier: 3, col: 2, max: 1, current: 0, target: 1, note: 'AoE indispensable en leveling.' },
      { name: 'Imposition des mains améliorée', tier: 3, col: 3, max: 2, current: 0, target: 2 },
      { name: 'Foi inébranlable', tier: 3, col: 4, max: 2, current: 0, target: 2 },
      { name: 'Illumination', tier: 4, col: 2, max: 5, current: 0, target: 5, note: 'Rend du mana sur les soins critiques.' },
      { name: 'Bénédiction de sagesse améliorée', tier: 4, col: 3, max: 2, current: 0, target: 0 },
      { name: 'Faveur divine', tier: 5, col: 2, max: 1, current: 0, target: 0 },
      { name: 'Jugement durable', tier: 5, col: 3, max: 3, current: 0, target: 0 },
      { name: 'Puissance sacrée', tier: 6, col: 3, max: 5, current: 0, target: 0 },
      { name: 'Horion sacré', tier: 7, col: 2, max: 1, current: 0, target: 0 },
    ],
  },
  {
    id: 'protection',
    name: 'Protection',
    role: 'Tank & survie',
    talents: [
      { name: 'Aura de dévotion améliorée', tier: 1, col: 2, max: 5, current: 0, target: 0 },
      { name: 'Redoute', tier: 1, col: 3, max: 5, current: 0, target: 0 },
      { name: 'Précision', tier: 2, col: 1, max: 3, current: 0, target: 0 },
      { name: 'Faveur du gardien', tier: 2, col: 2, max: 2, current: 0, target: 0 },
      { name: 'Robustesse', tier: 2, col: 4, max: 5, current: 0, target: 0 },
      { name: 'Bénédiction des rois', tier: 3, col: 1, max: 1, current: 0, target: 0 },
      { name: 'Fureur vertueuse améliorée', tier: 3, col: 2, max: 3, current: 0, target: 0 },
      { name: 'Spécialisation Bouclier', tier: 3, col: 3, max: 3, current: 0, target: 0 },
      { name: 'Anticipation', tier: 3, col: 4, max: 5, current: 0, target: 0 },
      { name: 'Marteau de la justice amélioré', tier: 4, col: 2, max: 3, current: 0, target: 0 },
      { name: 'Aura de concentration améliorée', tier: 4, col: 3, max: 3, current: 0, target: 0 },
      { name: 'Bénédiction du sanctuaire', tier: 5, col: 2, max: 1, current: 0, target: 0 },
      { name: 'Représailles', tier: 5, col: 3, max: 5, current: 0, target: 0 },
      { name: 'Spécialisation Arme à une main', tier: 6, col: 3, max: 5, current: 0, target: 0 },
      { name: 'Bouclier sacré', tier: 7, col: 2, max: 1, current: 0, target: 0 },
    ],
  },
  {
    id: 'retribution',
    name: 'Vindicte',
    role: 'Dégâts en mêlée',
    talents: [
      { name: 'Bénédiction de puissance améliorée', tier: 1, col: 2, max: 5, current: 0, target: 0 },
      { name: 'Bénédiction', tier: 1, col: 3, max: 5, current: 5, target: 5 },
      { name: 'Jugement amélioré', tier: 2, col: 1, max: 2, current: 2, target: 2 },
      { name: 'Sceau du Croisé amélioré', tier: 2, col: 2, max: 3, current: 0, target: 0 },
      { name: 'Déviation', tier: 2, col: 3, max: 5, current: 5, target: 4 },
      { name: 'Justification', tier: 3, col: 1, max: 3, current: 3, target: 3 },
      { name: 'Conviction', tier: 3, col: 2, max: 5, current: 5, target: 5 },
      { name: 'Sceau d’autorité', tier: 3, col: 3, max: 1, current: 1, target: 1, note: 'Cœur du build : gros procs sur arme lente.' },
      { name: 'Poursuite de la justice', tier: 3, col: 4, max: 2, current: 2, target: 2 },
      { name: 'Œil pour œil', tier: 4, col: 1, max: 2, current: 0, target: 0 },
      { name: 'Aura de vindicte améliorée', tier: 4, col: 3, max: 2, current: 0, target: 0 },
      { name: 'Spécialisation Arme à deux mains', tier: 5, col: 1, max: 3, current: 3, target: 3 },
      { name: 'Aura de sainteté', tier: 5, col: 3, max: 1, current: 1, target: 1 },
      { name: 'Vengeance', tier: 6, col: 2, max: 5, current: 5, target: 5 },
      { name: 'Repentir', tier: 7, col: 2, max: 1, current: 0, target: 0 },
    ],
  },
]

export const paladinGearRecommendations: GearRecommendation[] = [
  { slot: 'Arme', phase: 'leveling', name: 'Ravageur', quality: 'rare', source: 'Monastère écarlate — Armurerie', why: 'Arme lente idéale pour le Sceau d’autorité jusqu’au niveau 52 environ.' },
  { slot: 'Torse', phase: 'leveling', name: 'Cotte de gladiateur sauvage', quality: 'epic', source: 'Profondeurs de Rochenoire — Arène', why: 'Force, agilité et critique : énorme saut de dégâts dès 52.' },
  { slot: 'Bijou 1', phase: 'leveling', name: 'Main de justice', quality: 'rare', source: 'Profondeurs de Rochenoire — Général Forgehargne', why: 'Attaque supplémentaire : synergie directe avec le Sceau d’autorité.' },
  { slot: 'Cou', phase: 'leveling', name: 'Marque de Fordring', quality: 'rare', source: 'Quête — Maleterres de l’Est', why: 'Critique + puissance d’attaque, facile à obtenir vers 56.' },
  { slot: 'Mains', phase: 'leveling', name: 'Gantelets de diablosaure', quality: 'rare', source: 'Travail du cuir (achat HV)', why: 'Toucher + PA à bas prix, référence jusqu’au raid.' },
  { slot: 'Arme', phase: 'preraid', name: 'Faucheuse en arcanite', quality: 'epic', source: 'Forge — Fabricant de haches', why: 'Meilleure arme deux mains pré-raid accessible.' },
  { slot: 'Tête', phase: 'preraid', name: 'Heaume cœur-de-lion', quality: 'epic', source: 'Forge — plan rare', why: 'Force, critique et toucher sur un seul emplacement.' },
  { slot: 'Taille', phase: 'preraid', name: 'Ceinturon d’assaut', quality: 'epic', source: 'Pic de Rochenoire supérieur — Général Drakkisath', why: 'Gros bonus de force et toucher.' },
  { slot: 'Dos', phase: 'preraid', name: 'Cape du Baron noir', quality: 'rare', source: 'Stratholme — Baron Vaillefendre', why: 'Puissance d’attaque élevée.' },
  { slot: 'Jambes', phase: 'preraid', name: 'Jambières de diablosaure', quality: 'rare', source: 'Travail du cuir (achat HV)', why: 'Complète le bonus de set de diablosaure (+2 % toucher).' },
  { slot: 'Doigt 1', phase: 'preraid', name: 'Anneau elfique terni', quality: 'rare', source: 'Hache-Tripes', why: 'Toucher et critique, très bon rapport effort/gain.' },
  { slot: 'Bijou 2', phase: 'preraid', name: 'Carrure de Main-noire', quality: 'rare', source: 'Pic de Rochenoire supérieur', why: 'Critique passif, aucun temps de recharge à gérer.' },
]

export const paladinLeveling: LevelingStep[] = [
  { range: [30, 40], zones: ['Contreforts de Hautebrande', 'Mille pointes', 'Désolace'], dungeons: ['Monastère écarlate'], focus: 'Ravageur en Armurerie, puis Sceau d’autorité.', status: 'done' },
  { range: [40, 44], zones: ['Tanaris', 'Strangleronce', 'Marécage d’Âprefange'], dungeons: ['Zul’Farrak'], focus: 'Monture à 40, quêtes de Gadgetzan, ZF en groupe.', status: 'current' },
  { range: [44, 48], zones: ['Féralas', 'Les Hinterlands', 'Azshara'], dungeons: ['Maraudon'], focus: 'Enchaîner les quêtes de Féralas puis Revantusk.', status: 'next' },
  { range: [48, 52], zones: ['Gorge des Vents brûlants', 'Cratère d’Un’Goro', 'Terres foudroyées'], dungeons: ['Temple d’Atal’Hakkar'], focus: 'Cristaux d’Un’Goro, préparer l’harmonisation Rochenoire.', status: 'later' },
  { range: [52, 56], zones: ['Gangrebois', 'Steppes ardentes', 'Berceau-de-l’Hiver'], dungeons: ['Profondeurs de Rochenoire'], focus: 'Arène et Forgehargne : Cotte de gladiateur, Main de justice.', status: 'later' },
  { range: [56, 60], zones: ['Maleterres de l’Ouest', 'Maleterres de l’Est', 'Silithus'], dungeons: ['Stratholme', 'Scholomance', 'Pic de Rochenoire'], focus: 'Marque de Fordring, réputation Aube d’argent, pré-raid.', status: 'later' },
]

export const paladinProfessions: ProfessionAdvice[] = [
  {
    name: 'Minage',
    verdict: 'keep',
    summary: 'Revenu stable et minerais pour l’Ingénierie. Thorium dès 250 pour financer la monture épique.',
    milestones: [
      { skill: 230, unlock: 'Filons de vrai-argent courants' },
      { skill: 245, unlock: 'Thorium (Gorge des Vents brûlants, Un’Goro)' },
      { skill: 275, unlock: 'Gisements riches de thorium' },
    ],
  },
  {
    name: 'Ingénierie',
    verdict: 'keep',
    summary: 'Indispensable en PvP sauvage : bombes, filets, sapeurs. Spécialisation gobeline recommandée.',
    milestones: [
      { skill: 225, unlock: 'Bombes en mithril' },
      { skill: 260, unlock: 'Lunettes & filet de lien explosif' },
      { skill: 275, unlock: 'Charge de sapeur gobelin' },
    ],
  },
  {
    name: 'Secourisme',
    verdict: 'keep',
    summary: 'Soins gratuits hors mana entre deux packs, essentiel en PvP.',
    milestones: [{ skill: 300, unlock: 'Bandage épais en étoffe runique' }],
  },
  {
    name: 'Cuisine',
    verdict: 'consider',
    summary: 'Utile pour les plats de force et d’endurance en raid. Monter en parallèle de la Pêche.',
    milestones: [{ skill: 225, unlock: 'Plats +12 Endurance / Esprit' }],
  },
]

export const paladinPlaybooks = {
  pve: [
    { title: 'Rotation de base', body: 'Sceau du Croisé → Jugement → Sceau d’autorité. Rafraîchir le Croisé uniquement si le groupe ne le fait pas.' },
    { title: 'Gestion du mana', body: 'Bénédiction de sagesse hors combat, boire entre les packs, Consécration seulement sur 3 cibles ou plus.' },
    { title: 'Rôle en donjon', body: 'Off-heal et retrait de malédictions/poisons : gardez Purification sur une touche accessible.' },
  ],
  pvp: [
    { title: 'Ouverture', body: 'Marteau de la justice sur la cible ou sur le soigneur adverse, puis rafale avec Sceau d’autorité.' },
    { title: 'Survie', body: 'Bouclier divin puis soin complet ; Bénédiction de liberté contre les guerriers et les ralentissements.' },
    { title: 'Ingénierie', body: 'Filet et bombes pour enchaîner les contrôles sans temps de recharge partagé.' },
  ],
  stats: [
    { stat: 'Toucher', target: '6 %', note: 'Prioritaire jusqu’au plafond pour les monstres de même niveau.' },
    { stat: 'Force', target: '—', note: '1 Force = 2 PA. Stat principale.' },
    { stat: 'Critique', target: '—', note: 'Synergise avec Vengeance.' },
    { stat: 'Intelligence', target: '≈ 3 500 mana', note: 'Confort en leveling, secondaire en raid.' },
  ],
}
