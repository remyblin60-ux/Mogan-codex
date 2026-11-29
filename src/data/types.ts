/**
 * Domain types for Forever Codex.
 *
 * Two families of data are kept strictly apart:
 *  - "Snapshot" types describe what the character IS right now (imported from an FDB1 save).
 *  - "Guide" / "Recommendation" types describe what the character SHOULD do next.
 * The UI never mixes them in the same panel.
 */

export type Quality = 'poor' | 'common' | 'uncommon' | 'rare' | 'epic' | 'legendary'

export type ClassId = 'paladin' | 'rogue'

/* ---------- Snapshot (current state) ---------- */

export interface ProfessionSnapshot {
  name: string
  kind: 'primary' | 'secondary'
  skill: number
  max: number
}

export interface GearItem {
  slot: GearSlot
  name: string
  quality: Quality
  itemLevel: number
  stats: string[]
  source?: string
}

export type GearSlot =
  | 'Tête'
  | 'Cou'
  | 'Épaules'
  | 'Dos'
  | 'Torse'
  | 'Poignets'
  | 'Mains'
  | 'Taille'
  | 'Jambes'
  | 'Pieds'
  | 'Doigt 1'
  | 'Doigt 2'
  | 'Bijou 1'
  | 'Bijou 2'
  | 'Arme'
  | 'Relique'

export interface CharacterSnapshot {
  name: string
  race: string
  className: string
  classId: ClassId
  faction: 'Horde' | 'Alliance'
  region: string
  realmType: string
  level: number
  maxLevel: number
  xp: { current: number; needed: number; rested: number }
  gold: { po: number; pa: number; pc: number }
  zone: string
  subzone: string
  playedHours: number
  spec: { name: string; points: [number, number, number] }
  stats: { label: string; value: string }[]
  professions: ProfessionSnapshot[]
  gear: GearItem[]
  reputations: { faction: string; standing: string; progress: number }[]
  /** Where this snapshot came from. */
  source: { kind: 'fixture' | 'fdb1'; label: string; capturedAt: string }
}

/* ---------- Recommendations & goals (future) ---------- */

export interface Objective {
  id: string
  title: string
  detail: string
  horizon: 'now' | 'soon' | 'level60' | 'raid'
  progress?: number
  tag: string
}

export interface GearRecommendation {
  slot: GearSlot
  phase: 'leveling' | 'preraid'
  name: string
  quality: Quality
  source: string
  why: string
}

export interface LevelingStep {
  range: [number, number]
  zones: string[]
  dungeons: string[]
  focus: string
  status: 'done' | 'current' | 'next' | 'later'
}

export interface Talent {
  name: string
  tier: number
  col: number
  max: number
  current: number
  target: number
  note?: string
}

export interface TalentTree {
  id: 'holy' | 'protection' | 'retribution'
  name: string
  role: string
  talents: Talent[]
}

export interface ProfessionAdvice {
  name: string
  verdict: 'keep' | 'consider' | 'skip'
  summary: string
  milestones: { skill: number; unlock: string }[]
}

/* ---------- Macros ---------- */

export interface Macro {
  id: string
  classId: ClassId
  name: string
  category: 'Combat' | 'Soins' | 'Contrôle' | 'Utilitaire' | 'PvP' | 'Poisons'
  description: string
  body: { fr: string; en: string }
  tags?: string[]
}

/* ---------- Navigation ---------- */

export interface CodexSection {
  slug: string
  title: string
  short: string
  status: 'live' | 'sealed'
  to?: '/' | '/personnage' | '/paladin' | '/macros'
  milestone?: number
  preview?: string[]
}
