import type { ReactNode } from 'react'

export function SectionHeading({
  eyebrow,
  title,
  id,
  children,
}: {
  eyebrow: string
  title: string
  id: string
  children?: ReactNode
}) {
  return (
    <div className="max-w-reading">
      <p className="font-mono text-xs font-medium tracking-[0.18em] text-brand uppercase">
        {eyebrow}
      </p>
      <h2
        id={id}
        className="mt-3 text-3xl font-semibold tracking-tight text-balance sm:text-4xl"
      >
        {title}
      </h2>
      {children ? (
        <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
          {children}
        </p>
      ) : null}
    </div>
  )
}
