import * as React from 'react'
import { createFileRoute } from '@tanstack/react-router'
import { Check, Copy, Search, ScrollText, X } from 'lucide-react'
import { toast } from 'sonner'

import { macros, type ClassId, type Macro } from '@/data'
import { DataBadge, PageHeading, Tag } from '@/components/codex/primitives'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { cn } from '@/lib/utils'

type ClassFilter = 'all' | ClassId
type Lang = 'fr' | 'en'

export const Route = createFileRoute('/macros')({
  validateSearch: (search: Record<string, unknown>): { classe?: ClassId } => {
    return search.classe === 'paladin' || search.classe === 'rogue' ? { classe: search.classe } : {}
  },
  head: () => ({ meta: [{ title: 'Macros — Forever Codex' }] }),
  component: MacroLibrary,
})

const categories = ['Combat', 'Soins', 'Contrôle', 'Utilitaire', 'PvP', 'Poisons'] as const
const LANG_KEY = 'forever-codex:macro-lang'
const MAX_CHARS = 255

async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    const ta = document.createElement('textarea')
    ta.value = text
    ta.setAttribute('readonly', '')
    ta.style.position = 'fixed'
    ta.style.opacity = '0'
    document.body.appendChild(ta)
    ta.select()
    const ok = document.execCommand('copy')
    document.body.removeChild(ta)
    return ok
  }
}

function MacroLibrary() {
  const { classe } = Route.useSearch()
  const navigate = Route.useNavigate()
  const cls: ClassFilter = classe ?? 'all'
  const [category, setCategory] = React.useState<(typeof categories)[number] | null>(null)
  const [query, setQuery] = React.useState('')
  const [lang, setLang] = React.useState<Lang>('fr')

  React.useEffect(() => {
    const saved = window.localStorage.getItem(LANG_KEY)
    if (saved === 'fr' || saved === 'en') setLang(saved)
  }, [])

  const changeLang = (l: Lang) => {
    setLang(l)
    window.localStorage.setItem(LANG_KEY, l)
  }

  const q = query.trim().toLowerCase()
  const filtered = macros.filter(
    (m) =>
      (cls === 'all' || m.classId === cls) &&
      (!category || m.category === category) &&
      (!q ||
        m.name.toLowerCase().includes(q) ||
        m.description.toLowerCase().includes(q) ||
        m.body[lang].toLowerCase().includes(q) ||
        m.tags?.some((t) => t.includes(q))),
  )

  const counts = {
    all: macros.length,
    paladin: macros.filter((m) => m.classId === 'paladin').length,
    rogue: macros.filter((m) => m.classId === 'rogue').length,
  }

  const resetFilters = () => {
    setCategory(null)
    setQuery('')
    void navigate({ search: {}, replace: true })
  }

  return (
    <div className="flex flex-col gap-8">
      <PageHeading
        eyebrow="Bibliothèque"
        title="Macros"
        description="Macros Paladin et Rogue prêtes à coller dans le jeu. Choisissez la langue de votre client, puis copiez en un clic."
      >
        <DataBadge kind="reco">{macros.length} macros</DataBadge>
      </PageHeading>

      {/* Filters */}
      <div className="panel flex flex-col gap-4 p-4 sm:p-5">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div role="radiogroup" aria-label="Classe" className="inline-flex w-fit rounded-lg border border-border bg-background/50 p-1">
            {(
              [
                ['all', 'Toutes'],
                ['paladin', 'Paladin'],
                ['rogue', 'Rogue'],
              ] as const
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                role="radio"
                aria-checked={cls === id}
                onClick={() => void navigate({ search: id === 'all' ? {} : { classe: id }, replace: true })}
                className={cn(
                  'rounded-md px-3 py-1.5 text-sm transition-colors focus-visible:outline-2 focus-visible:outline-ring motion-reduce:transition-none',
                  cls === id ? 'bg-gold/15 text-gold' : 'text-muted-foreground hover:text-foreground',
                )}
              >
                {label} <span className="ml-1 text-xs opacity-70 tabular-nums">{counts[id]}</span>
              </button>
            ))}
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="relative sm:w-72">
              <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
              <Input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Rechercher : sceau, mouseover, poison…"
                aria-label="Rechercher une macro"
                className="bg-background/50 pl-9"
              />
            </div>
            <div role="radiogroup" aria-label="Langue du client" className="inline-flex w-fit rounded-lg border border-border bg-background/50 p-1">
              {(
                [
                  ['fr', 'Client FR'],
                  ['en', 'Client EN'],
                ] as const
              ).map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  role="radio"
                  aria-checked={lang === id}
                  onClick={() => changeLang(id)}
                  className={cn(
                    'rounded-md px-3 py-1.5 text-sm transition-colors focus-visible:outline-2 focus-visible:outline-ring motion-reduce:transition-none',
                    lang === id ? 'bg-spectral/15 text-spectral' : 'text-muted-foreground hover:text-foreground',
                  )}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-wrap gap-2" aria-label="Catégories">
          <button
            type="button"
            onClick={() => setCategory(null)}
            aria-pressed={category === null}
            className={cn(
              'rounded-full border px-3 py-1 text-xs transition-colors focus-visible:outline-2 focus-visible:outline-ring',
              category === null ? 'border-gold/60 bg-gold/10 text-gold' : 'border-border text-muted-foreground hover:text-foreground',
            )}
          >
            Toutes catégories
          </button>
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(category === cat ? null : cat)}
              aria-pressed={category === cat}
              className={cn(
                'rounded-full border px-3 py-1 text-xs transition-colors focus-visible:outline-2 focus-visible:outline-ring',
                category === cat ? 'border-gold/60 bg-gold/10 text-gold' : 'border-border text-muted-foreground hover:text-foreground',
              )}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <p className="-mt-4 text-sm text-muted-foreground" aria-live="polite">
        {filtered.length} {filtered.length > 1 ? 'macros affichées' : 'macro affichée'}
      </p>

      {filtered.length === 0 ? (
        <div className="panel panel-corners grid place-items-center gap-3 px-6 py-16 text-center">
          <ScrollText className="size-10 text-gold-dim" aria-hidden="true" />
          <h2 className="font-display text-xl font-semibold">Aucune macro ne correspond</h2>
          <p className="max-w-sm text-sm text-muted-foreground">
            Essayez un autre mot-clé ou retirez un filtre pour revoir toute la bibliothèque.
          </p>
          <Button variant="outline" onClick={resetFilters}>
            <X /> Réinitialiser les filtres
          </Button>
        </div>
      ) : (
        <ul className="grid gap-4 md:grid-cols-2 2xl:grid-cols-3">
          {filtered.map((m, i) => (
            <MacroCard key={m.id} macro={m} lang={lang} index={i} />
          ))}
        </ul>
      )}

      <p className="text-xs text-muted-foreground">
        Les conditions <code className="text-foreground/80">[@mouseover]</code>, <code className="text-foreground/80">[stealth]</code> et{' '}
        <code className="text-foreground/80">/castsequence</code> nécessitent un client qui les prend en charge. Limite en jeu :{' '}
        {MAX_CHARS} caractères par macro.
      </p>
    </div>
  )
}

function MacroCard({ macro, lang, index }: { macro: Macro; lang: Lang; index: number }) {
  const [copied, setCopied] = React.useState(false)
  const body = macro.body[lang]
  const length = body.length
  const over = length > MAX_CHARS

  React.useEffect(() => {
    if (!copied) return
    const t = window.setTimeout(() => setCopied(false), 1800)
    return () => window.clearTimeout(t)
  }, [copied])

  const onCopy = async () => {
    const ok = await copyText(body)
    if (ok) {
      setCopied(true)
      toast.success(`« ${macro.name} » copiée`, { description: 'Collez-la dans l’éditeur de macros du jeu.' })
    } else {
      toast.error('Copie impossible', { description: 'Sélectionnez le texte et copiez-le manuellement.' })
    }
  }

  return (
    <li
      className="panel rise flex flex-col p-4 sm:p-5"
      style={{ animationDelay: `${Math.min(index, 8) * 40}ms` }}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="mb-1.5 flex flex-wrap items-center gap-1.5">
            <span
              className={cn(
                'rounded px-1.5 py-0.5 text-[0.65rem] font-semibold tracking-widest uppercase',
                macro.classId === 'paladin' ? 'bg-gold/15 text-gold' : 'bg-q-uncommon/15 text-q-uncommon',
              )}
            >
              {macro.classId === 'paladin' ? 'Paladin' : 'Rogue'}
            </span>
            <Tag className="text-[0.65rem]">{macro.category}</Tag>
          </div>
          <h3 className="font-display text-base font-semibold tracking-wide">{macro.name}</h3>
        </div>
        <Button
          size="sm"
          variant={copied ? 'secondary' : 'default'}
          onClick={onCopy}
          aria-label={`Copier la macro ${macro.name}`}
          className="shrink-0 font-semibold"
        >
          {copied ? <Check /> : <Copy />}
          {copied ? 'Copiée' : 'Copier'}
        </Button>
      </div>
      <p className="mt-2 text-sm text-muted-foreground">{macro.description}</p>
      <pre className="mt-4 overflow-x-auto rounded-md border border-border bg-[oklch(0.13_0.012_262)] p-3 text-[0.8rem] leading-relaxed text-[oklch(0.88_0.04_160)]">
        <code>{body}</code>
      </pre>
      <div className="mt-3 flex items-center justify-between gap-2 text-xs">
        <div className="flex flex-wrap gap-1.5">
          {macro.tags?.map((t) => (
            <span key={t} className="text-muted-foreground">
              #{t}
            </span>
          ))}
        </div>
        <span className={cn('shrink-0 tabular-nums', over ? 'text-destructive-foreground' : 'text-muted-foreground')}>
          {length} / {MAX_CHARS}
        </span>
      </div>
    </li>
  )
}
