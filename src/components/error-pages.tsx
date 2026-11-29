import {
  Link,
  useRouter,
  type ErrorComponentProps,
} from '@tanstack/react-router'
import { Button } from '@/components/ui/button'

export function NotFoundPage() {
  return (
    <main className="grid min-h-[60svh] place-items-center px-6 py-16">
      <div className="max-w-md space-y-6 text-center">
        <p className="text-sm font-medium text-muted-foreground">404</p>
        <h1 className="font-display text-3xl font-semibold tracking-wide text-gilded">
          Page introuvable
        </h1>
        <p className="text-muted-foreground">
          Cette page n’existe pas dans le Codex. Vérifiez l’adresse ou revenez au tableau de bord.
        </p>
        <Button asChild>
          <Link to="/">Tableau de bord</Link>
        </Button>
      </div>
    </main>
  )
}

export function RouteErrorPage({ reset }: ErrorComponentProps) {
  const router = useRouter()

  return (
    <main className="grid min-h-[60svh] place-items-center px-6 py-16">
      <div className="max-w-md space-y-6 text-center">
        <h1 className="font-display text-3xl font-semibold tracking-wide text-gilded">
          Cette page n’a pas pu se charger
        </h1>
        <p role="alert" className="text-muted-foreground">
          Réessayez, ou revenez au tableau de bord.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <Button
            onClick={() => {
              void router.invalidate()
              reset()
            }}
          >
            Réessayer
          </Button>
          <Button variant="outline" asChild>
            <a href="/">Tableau de bord</a>
          </Button>
        </div>
      </div>
    </main>
  )
}
