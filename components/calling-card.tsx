const LINKEDIN_URL = 'https://www.linkedin.com/in/terhemba-alumo-5a6ba3278'

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="size-4">
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z" />
    </svg>
  )
}

export function CallingCard() {
  return (
    <article className="animate-card-rise flex w-full max-w-xl flex-col gap-7 rounded-md border border-t-[6px] border-border border-t-primary bg-card px-8 py-10">
      <header className="flex flex-col gap-2.5">
        <h1 className="text-balance text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
          Terhemba Jonathan Alumo
        </h1>
        <p className="text-lg font-medium leading-relaxed">AI engineer building and evaluating AI agents</p>
      </header>

      <p className="text-pretty text-[15px] leading-relaxed text-muted-foreground">
        I build AI agents, test them and fix their errors. I also work in AI training and evaluation, and have a
        background in IT support. Computer Science graduate.
      </p>

      <footer className="flex flex-wrap items-center justify-between gap-4 border-t border-border pt-6">
        <span className="font-mono text-sm text-muted-foreground">Doha, Qatar</span>
        <a
          href={LINKEDIN_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-sm bg-primary px-4 py-2.5 text-[15px] font-medium text-primary-foreground transition-colors hover:bg-primary-hover focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-ring"
        >
          <LinkedInIcon />
          Connect on LinkedIn
          <span className="sr-only">(opens in a new tab)</span>
        </a>
      </footer>
    </article>
  )
}
