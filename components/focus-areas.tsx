import { Bot, ClipboardCheck, Headset, type LucideIcon } from 'lucide-react'

const areas: { title: string; description: string; icon: LucideIcon }[] = [
  {
    title: 'AI agents',
    description: 'I build AI agents, test them and fix their errors.',
    icon: Bot,
  },
  {
    title: 'AI training and evaluation',
    description: 'I work in AI training and evaluation.',
    icon: ClipboardCheck,
  },
  {
    title: 'IT support',
    description: 'I have a background in IT support.',
    icon: Headset,
  },
]

export function FocusAreas() {
  return (
    <section aria-labelledby="focus-heading" className="bg-card px-6 py-20 sm:py-24">
      <div className="mx-auto flex max-w-5xl flex-col gap-14">
        <h2 id="focus-heading" className="sr-only">
          What I do
        </h2>
        <ul className="grid gap-10 md:grid-cols-3 md:gap-8">
          {areas.map(({ title, description, icon: Icon }) => (
            <li key={title} className="flex flex-col gap-4">
              <span className="flex size-12 items-center justify-center rounded-md bg-primary text-primary-foreground">
                <Icon className="size-6" aria-hidden="true" />
              </span>
              <h3 className="text-xl font-semibold tracking-tight text-foreground">{title}</h3>
              <p className="text-pretty leading-relaxed text-muted-foreground">{description}</p>
            </li>
          ))}
        </ul>
        <p className="border-t border-border pt-10 text-center font-mono text-sm tracking-widest text-foreground uppercase">
          Computer Science graduate
        </p>
      </div>
    </section>
  )
}
