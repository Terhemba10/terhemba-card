import Image from 'next/image'

const LINKEDIN_URL = 'https://www.linkedin.com/in/terhemba-alumo-5a6ba3278'

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="size-4">
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z" />
    </svg>
  )
}

export function Hero() {
  return (
    <header className="relative isolate flex min-h-[88dvh] items-center justify-center overflow-hidden px-6 py-24">
      <Image
        src="/images/doha-skyline-dusk.png"
        alt="The Doha skyline over the water at dusk"
        fill
        priority
        sizes="100vw"
        className="-z-20 object-cover"
      />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-primary/80" />

      <div className="flex max-w-5xl flex-col items-center gap-6 text-center text-primary-foreground">
        <p className="animate-rise rounded-full border border-primary-foreground/30 bg-primary-foreground/10 px-4 py-1.5 font-mono text-xs font-medium tracking-widest backdrop-blur-sm sm:text-sm">
          {'AI ENGINEER · DOHA, QATAR'}
        </p>
        <h1 className="animate-rise text-balance text-5xl font-bold leading-[1.05] tracking-tight [animation-delay:100ms] sm:text-7xl lg:text-8xl">
          Terhemba Jonathan Alumo
        </h1>
        <p className="animate-rise text-base font-medium text-primary-foreground/85 [animation-delay:150ms] sm:text-lg">
          Now on GitHub
        </p>
        <p className="animate-rise max-w-xl text-pretty text-lg leading-relaxed text-primary-foreground/85 [animation-delay:200ms] sm:text-xl">
          AI engineer: I build AI agents, test them and fix their errors
        </p>
        <a
          href={LINKEDIN_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="animate-rise mt-2 inline-flex items-center gap-2 rounded-md bg-primary-foreground px-6 py-3 text-base font-semibold text-primary transition-colors [animation-delay:300ms] hover:bg-primary-foreground/90 focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-primary-foreground"
        >
          <LinkedInIcon />
          Connect on LinkedIn
          <span className="sr-only">(opens in a new tab)</span>
        </a>
      </div>
    </header>
  )
}
