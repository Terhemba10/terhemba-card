import { FocusAreas } from '@/components/focus-areas'
import { Hero } from '@/components/hero'

export default function Page() {
  return (
    <>
      <Hero />
      <main>
        <FocusAreas />
      </main>
      <footer className="border-t border-border px-6 py-8">
        <p className="text-center text-sm text-muted-foreground">
          Built with v0, run from my own terminal.
        </p>
      </footer>
    </>
  )
}
