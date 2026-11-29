import type { Macro } from '../types'

/**
 * Macro library. Each macro ships in a French-client and an English-client version.
 * Conditional syntax ([@mouseover], [stealth], /castsequence) requires a client that supports it.
 * EXAMPLE CONTENT — curated starter set, later editable and stored in the database.
 */
export const macros: Macro[] = [
  /* ---------------- Paladin ---------------- */
  {
    id: 'pal-seal-twist',
    classId: 'paladin',
    name: 'Croisé → Jugement → Autorité',
    category: 'Combat',
    description: 'Ouverture Vindicte en une touche : pose le Croisé, le juge, puis rescelle en Autorité. Se réinitialise au changement de cible.',
    body: {
      fr: '#showtooltip\n/castsequence reset=target Sceau du Croisé, Jugement, Sceau d’autorité\n/startattack',
      en: '#showtooltip\n/castsequence reset=target Seal of the Crusader, Judgement, Seal of Command\n/startattack',
    },
    tags: ['leveling', 'rotation'],
  },
  {
    id: 'pal-judge',
    classId: 'paladin',
    name: 'Jugement + attaque',
    category: 'Combat',
    description: 'Juge la cible et lance l’attaque automatique pour ne jamais perdre de coups blancs.',
    body: {
      fr: '#showtooltip Jugement\n/startattack\n/cast Jugement',
      en: '#showtooltip Judgement\n/startattack\n/cast Judgement',
    },
  },
  {
    id: 'pal-flash-mo',
    classId: 'paladin',
    name: 'Éclair lumineux intelligent',
    category: 'Soins',
    description: 'Soigne la cible survolée, sinon la cible amicale, sinon vous-même. Aucun changement de cible.',
    body: {
      fr: '#showtooltip Éclair lumineux\n/cast [@mouseover,help,nodead][help,nodead][@player] Éclair lumineux',
      en: '#showtooltip Flash of Light\n/cast [@mouseover,help,nodead][help,nodead][@player] Flash of Light',
    },
    tags: ['mouseover'],
  },
  {
    id: 'pal-holy-light-self',
    classId: 'paladin',
    name: 'Lumière sacrée sur soi',
    category: 'Soins',
    description: 'Gros soin sur vous-même sans perdre la cible ennemie. À combiner avec le Bouclier divin.',
    body: {
      fr: '#showtooltip Lumière sacrée\n/cast [@player] Lumière sacrée',
      en: '#showtooltip Holy Light\n/cast [@player] Holy Light',
    },
  },
  {
    id: 'pal-cleanse-mo',
    classId: 'paladin',
    name: 'Purification survol',
    category: 'Soins',
    description: 'Retire poison, maladie ou magie sur la cible survolée ou sur vous.',
    body: {
      fr: '#showtooltip Purification\n/cast [@mouseover,help,nodead][help,nodead][@player] Purification',
      en: '#showtooltip Cleanse\n/cast [@mouseover,help,nodead][help,nodead][@player] Cleanse',
    },
    tags: ['mouseover', 'donjon'],
  },
  {
    id: 'pal-hoj-mo',
    classId: 'paladin',
    name: 'Marteau de la justice survol',
    category: 'Contrôle',
    description: 'Étourdit la cible survolée (idéal sur le soigneur adverse), sinon votre cible.',
    body: {
      fr: '#showtooltip Marteau de la justice\n/cast [@mouseover,harm,nodead][] Marteau de la justice',
      en: '#showtooltip Hammer of Justice\n/cast [@mouseover,harm,nodead][] Hammer of Justice',
    },
    tags: ['mouseover', 'pvp'],
  },
  {
    id: 'pal-bubble-hearth',
    classId: 'paladin',
    name: 'Bouclier + Pierre de foyer',
    category: 'Utilitaire',
    description: 'Échappatoire d’urgence : Bouclier divin puis canalisation de la Pierre de foyer.',
    body: {
      fr: '#showtooltip Bouclier divin\n/cast Bouclier divin\n/use Pierre de foyer',
      en: '#showtooltip Divine Shield\n/cast Divine Shield\n/use Hearthstone',
    },
    tags: ['urgence'],
  },
  {
    id: 'pal-cancel-bubble',
    classId: 'paladin',
    name: 'Annuler le Bouclier',
    category: 'Utilitaire',
    description: 'Retire le Bouclier divin pour reprendre l’attaque sans attendre la fin de l’effet.',
    body: {
      fr: '/cancelaura Bouclier divin\n/cancelaura Protection divine',
      en: '/cancelaura Divine Shield\n/cancelaura Divine Protection',
    },
  },
  {
    id: 'pal-bop-mo',
    classId: 'paladin',
    name: 'Protection survol',
    category: 'PvP',
    description: 'Bénédiction de protection sur l’allié survolé, sinon vous-même. Annonce en groupe.',
    body: {
      fr: '#showtooltip Bénédiction de protection\n/cast [@mouseover,help,nodead][help,nodead][@player] Bénédiction de protection\n/gr Bénédiction de protection posée !',
      en: '#showtooltip Blessing of Protection\n/cast [@mouseover,help,nodead][help,nodead][@player] Blessing of Protection\n/p Blessing of Protection up!',
    },
    tags: ['mouseover', 'pvp'],
  },
  {
    id: 'pal-freedom',
    classId: 'paladin',
    name: 'Liberté réflexe',
    category: 'PvP',
    description: 'Bénédiction de liberté sur l’allié survolé ou sur vous pour casser racines et ralentissements.',
    body: {
      fr: '#showtooltip Bénédiction de liberté\n/cast [@mouseover,help,nodead][@player] Bénédiction de liberté',
      en: '#showtooltip Blessing of Freedom\n/cast [@mouseover,help,nodead][@player] Blessing of Freedom',
    },
    tags: ['pvp'],
  },
  {
    id: 'pal-loh',
    classId: 'paladin',
    name: 'Imposition des mains annoncée',
    category: 'Soins',
    description: 'Imposition des mains sur la cible amicale ou vous-même, avec annonce au groupe.',
    body: {
      fr: '#showtooltip Imposition des mains\n/cast [help,nodead][@player] Imposition des mains\n/gr Imposition des mains utilisée.',
      en: '#showtooltip Lay on Hands\n/cast [help,nodead][@player] Lay on Hands\n/p Lay on Hands used.',
    },
  },
  {
    id: 'pal-exorcism',
    classId: 'paladin',
    name: 'Exorcisme + attaque',
    category: 'Combat',
    description: 'Contre morts-vivants et démons : Exorcisme à distance puis engagement au corps à corps.',
    body: {
      fr: '#showtooltip Exorcisme\n/cast Exorcisme\n/startattack',
      en: '#showtooltip Exorcism\n/cast Exorcism\n/startattack',
    },
    tags: ['donjon'],
  },

  /* ---------------- Rogue ---------------- */
  {
    id: 'rog-opener',
    classId: 'rogue',
    name: 'Ouverture intelligente',
    category: 'Combat',
    description: 'En camouflage : Coup bas. Hors camouflage : Attaque pernicieuse. Une seule touche pour tout.',
    body: {
      fr: '#showtooltip\n/cast [stealth] Coup bas; Attaque pernicieuse\n/startattack [nostealth]',
      en: '#showtooltip\n/cast [stealth] Cheap Shot; Sinister Strike\n/startattack [nostealth]',
    },
    tags: ['leveling'],
  },
  {
    id: 'rog-ambush',
    classId: 'rogue',
    name: 'Embuscade / Attaque sournoise',
    category: 'Combat',
    description: 'Build dague : Embuscade en camouflage, Attaque sournoise ensuite.',
    body: {
      fr: '#showtooltip\n/cast [stealth] Embuscade; Attaque sournoise',
      en: '#showtooltip\n/cast [stealth] Ambush; Backstab',
    },
  },
  {
    id: 'rog-sap-mo',
    classId: 'rogue',
    name: 'Assommer survol',
    category: 'Contrôle',
    description: 'Assomme la cible survolée sans changer de cible, idéal pour les packs en donjon.',
    body: {
      fr: '#showtooltip Assommer\n/cast [@mouseover,harm,nodead][] Assommer',
      en: '#showtooltip Sap\n/cast [@mouseover,harm,nodead][] Sap',
    },
    tags: ['mouseover', 'donjon'],
  },
  {
    id: 'rog-kick-mo',
    classId: 'rogue',
    name: 'Coup de pied survol',
    category: 'Contrôle',
    description: 'Interrompt la cible survolée, sinon la cible actuelle.',
    body: {
      fr: '#showtooltip Coup de pied\n/cast [@mouseover,harm,nodead][] Coup de pied',
      en: '#showtooltip Kick\n/cast [@mouseover,harm,nodead][] Kick',
    },
    tags: ['mouseover', 'pvp'],
  },
  {
    id: 'rog-blind-mo',
    classId: 'rogue',
    name: 'Cécité survol',
    category: 'PvP',
    description: 'Aveugle le second adversaire survolé pendant que vous gardez votre cible principale.',
    body: {
      fr: '#showtooltip Cécité\n/cast [@mouseover,harm,nodead][] Cécité',
      en: '#showtooltip Blind\n/cast [@mouseover,harm,nodead][] Blind',
    },
    tags: ['mouseover', 'pvp'],
  },
  {
    id: 'rog-gouge-bandage',
    classId: 'rogue',
    name: 'Suriner + Bandage',
    category: 'Utilitaire',
    description: 'Suriner puis appliquer un bandage sur vous : arrête l’attaque pour ne pas briser le contrôle.',
    body: {
      fr: '#showtooltip Suriner\n/stopattack\n/cast Suriner\n/use [@player] Bandage épais en étoffe runique',
      en: '#showtooltip Gouge\n/stopattack\n/cast Gouge\n/use [@player] Heavy Runecloth Bandage',
    },
  },
  {
    id: 'rog-vanish',
    classId: 'rogue',
    name: 'Disparition propre',
    category: 'PvP',
    description: 'Arrête l’attaque automatique puis lance Disparition pour éviter la sortie immédiate du camouflage.',
    body: {
      fr: '#showtooltip Disparition\n/stopattack\n/cast Disparition',
      en: '#showtooltip Vanish\n/stopattack\n/cast Vanish',
    },
    tags: ['pvp', 'urgence'],
  },
  {
    id: 'rog-pickpocket',
    classId: 'rogue',
    name: 'Vol à la tire + Assommer',
    category: 'Utilitaire',
    description: 'Fait les poches puis assomme : profit gratuit avant chaque pull.',
    body: {
      fr: '#showtooltip Vol à la tire\n/cast Vol à la tire\n/cast Assommer',
      en: '#showtooltip Pick Pocket\n/cast Pick Pocket\n/cast Sap',
    },
    tags: ['farming'],
  },
  {
    id: 'rog-poison-mh',
    classId: 'rogue',
    name: 'Poison main droite',
    category: 'Poisons',
    description: 'Applique le Poison instantané sur l’arme principale et valide automatiquement la confirmation.',
    body: {
      fr: '/use Poison instantané VI\n/use 16\n/click StaticPopup1Button1',
      en: '/use Instant Poison VI\n/use 16\n/click StaticPopup1Button1',
    },
  },
  {
    id: 'rog-poison-oh',
    classId: 'rogue',
    name: 'Poison main gauche',
    category: 'Poisons',
    description: 'Poison mortel (PvE) ou affaiblissant (PvP) sur l’arme secondaire.',
    body: {
      fr: '/use Poison mortel IV\n/use 17\n/click StaticPopup1Button1',
      en: '/use Deadly Poison IV\n/use 17\n/click StaticPopup1Button1',
    },
  },
  {
    id: 'rog-escape',
    classId: 'rogue',
    name: 'Sprint + Évasion',
    category: 'Utilitaire',
    description: 'Fuite d’urgence : Évasion d’abord, puis Sprint au second appui.',
    body: {
      fr: '#showtooltip\n/castsequence reset=30 Évasion, Sprint',
      en: '#showtooltip\n/castsequence reset=30 Evasion, Sprint',
    },
    tags: ['urgence'],
  },
]
