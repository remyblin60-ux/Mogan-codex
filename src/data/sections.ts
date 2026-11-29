import type { CodexSection } from './types'

/**
 * Codex chapters shown in the navigation. "live" chapters have a real screen;
 * "sealed" chapters render the chapter preview page until their milestone ships (see PLAN.md).
 */
export const sections: CodexSection[] = [
  { slug: 'tableau-de-bord', title: 'Tableau de bord', short: 'Accueil', status: 'live', to: '/' },
  { slug: 'personnages', title: 'Personnages', short: 'Mogan · Nagom · Mogana', status: 'live', to: '/personnages' },
  { slug: 'personnage', title: 'Mogan Dwork', short: 'Personnage', status: 'live', to: '/personnage' },
  { slug: 'paladin', title: 'Paladin', short: 'Guide de classe', status: 'live', to: '/paladin' },
  { slug: 'macros', title: 'Macros', short: 'Paladin & Rogue', status: 'live', to: '/macros' },
  {
    slug: 'rogue',
    title: 'Rogue',
    short: 'Mort-vivant 1–60',
    status: 'live',
    to: '/rogue',
    preview: [
      'Route de leveling optimisée 1–60 depuis Clairières de Tirisfal',
      'Donjons par tranche de niveau avec butin prioritaire',
      'Builds Combat épées, Assassinat dagues et Finesse PvP',
      'Poisons : quête du niveau 20, rangs et coût de fabrication',
      'Équipement par phase et métiers conseillés',
    ],
  },
  {
    slug: 'carte',
    title: 'Carte interactive',
    short: 'Zones & points',
    status: 'sealed',
    milestone: 4,
    preview: [
      'Carte stylisée des continents avec zoom et déplacement',
      'Calques filtrables : quêtes, donjons, spots XP, farming, métiers, pêche',
      'Boss rares, objets importants et points de progression',
      'Ajout de vos propres repères',
    ],
  },
  {
    slug: 'guides',
    title: 'Guides',
    short: 'Bibliothèque',
    status: 'live',
    to: '/guides',
  },
  {
    slug: 'checklist',
    title: 'Checklist',
    short: 'Progression',
    status: 'sealed',
    milestone: 2,
    preview: [
      'Cases à cocher sauvegardées : quêtes de classe, donjons, harmonisations',
      'Progression par groupe et barre globale',
      'Synchronisation automatique avec le tableau de bord',
    ],
  },
  {
    slug: 'objectifs-60',
    title: 'Objectifs 60 & raid',
    short: 'Préparation',
    status: 'sealed',
    milestone: 6,
    preview: [
      'Plan pré-raid et harmonisations (Cœur du Magma, Onyxia)',
      'Résistances, consommables et budget d’or',
      'Feuille de route après le niveau 60',
    ],
  },
  {
    slug: 'optimisation',
    title: 'Optimisation',
    short: 'Stats & build',
    status: 'sealed',
    milestone: 6,
    preview: [
      'Comparateur d’objets et poids de stats',
      'Plafond de toucher, critique et calcul de dégâts',
      'Suggestions automatiques à partir de l’équipement importé',
    ],
  },
  {
    slug: 'import-fdb1',
    title: 'Import / sauvegarde FDB1',
    short: 'Données',
    status: 'sealed',
    milestone: 2,
    preview: [
      'Coller ou déposer un export FDB1 pour mettre à jour le personnage',
      'Historique des instantanés et comparaison entre deux sauvegardes',
      'Export de sauvegarde complet du Codex',
    ],
  },
]

export const liveSections = sections.filter((s) => s.status === 'live')
export const sealedSections = sections.filter((s) => s.status === 'sealed')
