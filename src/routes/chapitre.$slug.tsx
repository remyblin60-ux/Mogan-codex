import { createFileRoute, Link, notFound } from '@tanstack/react-router'
import { ArrowLeft, Feather } from 'lucide-react'

import { sections } from '@/data'
import { DataBadge, Panel } from '@/components/codex/primitives'
import { Button } from '@/components/ui/button'

export const Route = createFileRoute('/chapitre/$slug')({
  loader: ({ params }) => {
    const section = sections.find((s) => s.slug === params.slug && s.status === 'sealed')
    if (!section) throw notFound()
    return { section }
  },
  head: ({ loaderData }) => ({
    meta: [{ title: `${loaderData?.section.title ?? 'Chapitre'} — Forever Codex` }],
  }),
  component: SealedChapter,
})

function WaxSeal() {
  return (
    <svg viewBox="0 0 120 120" className="size-28 drop-shadow-[0_10px_20px_oklch(0.1_0.02_30/0.7)] sm:size-36" aria-hidden="true">
      <defs>
        <radialGradient id="wax" cx="40%" cy="35%" r="70%">
          <stop offset="0" stopColor="oklch(0.6 0.16 28)" />
          <stop offset="1" stopColor="oklch(0.33 0.11 25)" />
        </radialGradient>
      </defs>
      <path
        d="M60 6c8 0 10 7 17 9s14-2 19 4 0 12 3 19 10 9 10 17-7 10-9 17 2 14-4 19-12 0-19 3-9 10-17 10-10-7-17-9-14 2-19-4 0-12-3-19S11 68 11 60s7-10 9-17-2-14 4-19 12 0 19-3S52 6 60 6z"
        fill="url(#wax)"
      />
      <circle cx="60" cy="60" r="34" fill="none" stroke="oklch(0.72 0.12 30 / 0.55)" strokeWidth="2" />
      <path
        d="M60 36 L64 54 L82 58 L64 62 L60 84 L56 62 L38 58 L56 54 Z"
        fill="oklch(0.78 0.11 32 / 0.85)"
      />
    </svg>
  )
}

function SealedChapter() {
  const { section } = Route.useLoaderData()
  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-8">
      <Link to="/" className="inline-flex w-fit items-center gap-1.5 text-sm text-muted-foreground hover:text-gold">
        <ArrowLeft className="size-4" /> Tableau de bord
      </Link>

      <Panel className="rise flex flex-col items-center gap-6 px-6 py-12 text-center sm:px-12">
        <WaxSeal />
        <div>
          <DataBadge kind="sealed" />
          <h1 className="mt-4 font-display text-3xl font-bold tracking-wide text-gilded sm:text-4xl">{section.title}</h1>
          <p className="mt-2 text-muted-foreground">
            Ce chapitre est en cours de rédaction — étape {section.milestone} de la feuille de route du Codex.
          </p>
        </div>

        <div className="rune-divider w-full" />

        <div className="w-full text-left">
          <p className="eyebrow mb-3 flex items-center gap-2">
            <Feather className="size-3.5" aria-hidden="true" /> Contenu prévu
          </p>
          <ul className="flex flex-col gap-2.5">
            {section.preview?.map((p) => (
              <li key={p} className="flex items-start gap-3 rounded-md border border-border bg-background/35 px-4 py-3 text-sm">
                <span className="mt-1.5 size-1.5 shrink-0 rotate-45 bg-gold" aria-hidden="true" />
                {p}
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-wrap justify-center gap-3">
          <Button asChild>
            <Link to="/personnage">Voir la fiche du personnage</Link>
          </Button>
          <Button asChild variant="outline">
            <Link to="/macros">Ouvrir les macros</Link>
          </Button>
        </div>
      </Panel>
    </div>
  )
}
