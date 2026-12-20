import {
  Award,
  BadgeCheck,
  Bot,
  Cloud,
  Code,
  GitBranch,
  Globe,
  Hourglass,
  AudioLines,
  Workflow,
  Zap,
  ArrowUpRight,
  type LucideIcon,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { skills, skillGroups, type SkillIcon } from '@/content/skills'
import { credentials, type Credential } from '@/content/credentials'
import { LinkOrPending } from './link-or-pending'
import { SectionHeading } from './section-heading'

const skillIcons: Record<SkillIcon, LucideIcon> = {
  python: Code,
  workflow: Workflow,
  ai: Bot,
  automation: Zap,
  voice: AudioLines,
  git: GitBranch,
  web: Globe,
  cloud: Cloud,
}

export function SkillsAndCertifications() {
  const real = credentials.filter((c) => !c.isPlaceholder)
  const earned = real.filter((c) => c.status === 'earned')
  const inProgress = real.filter((c) => c.status === 'in-progress')

  return (
    <section
      id="skills"
      aria-labelledby="skills-title"
      className="border-t border-border py-20 md:py-28"
    >
      <div className="mx-auto max-w-content px-5 sm:px-8">
        <SectionHeading
          eyebrow="Skills & certifications"
          title="What I work with and learn"
          id="skills-title"
        >
          The tools behind my projects, and the credentials that mark my
          learning so far.
        </SectionHeading>

        {/* Technical toolkit */}
        <div className="mt-14">
          <h3 className="text-sm font-semibold tracking-tight">
            Technical toolkit
          </h3>
          <div className="mt-5 grid gap-8 lg:grid-cols-3">
            {skillGroups.map((group) => (
              <div key={group} className="reveal">
                <h4 className="font-mono text-xs tracking-[0.14em] text-brand uppercase">
                  {group}
                </h4>
                <ul className="mt-4 grid gap-3">
                  {skills
                    .filter((skill) => skill.group === group)
                    .map((skill) => {
                      const Icon = skillIcons[skill.icon]
                      return (
                        <li
                          key={skill.name}
                          className="flex items-start gap-3.5 rounded-xl border border-border bg-card p-4 transition-colors duration-200 hover:border-brand/40 motion-reduce:transition-none"
                        >
                          <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-accent text-accent-foreground">
                            <Icon className="size-[18px]" aria-hidden="true" />
                          </span>
                          <span className="min-w-0">
                            <span className="block text-sm font-medium">
                              {skill.name}
                            </span>
                            <span className="mt-0.5 block text-xs leading-relaxed text-muted-foreground">
                              {skill.note}
                            </span>
                          </span>
                        </li>
                      )
                    })}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Earned certifications */}
        {earned.length > 0 ? (
          <div className="reveal mt-16 rounded-3xl border border-border bg-muted/50 p-5 sm:p-8 lg:p-10">
            <h3 className="text-xl font-semibold tracking-tight">
              Certifications
            </h3>
            <CredentialGroup
              label="Earned"
              icon={BadgeCheck}
              items={earned}
              className="mt-6"
            />
          </div>
        ) : null}

        {/* Learning goals, kept separate from earned credentials */}
        {inProgress.length > 0 ? (
          <div className="reveal mt-6 rounded-3xl border border-dashed border-input p-5 sm:p-8 lg:p-10">
            <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
              <h3 className="text-xl font-semibold tracking-tight">
                Learning goals
              </h3>
              <p className="text-sm text-muted-foreground">Not yet earned</p>
            </div>
            <CredentialGroup
              label="In progress"
              icon={Hourglass}
              items={inProgress}
              className="mt-6"
            />
          </div>
        ) : null}
      </div>
    </section>
  )
}

function CredentialGroup({
  label,
  icon: Icon,
  items,
  className,
}: {
  label: string
  icon: LucideIcon
  items: Credential[]
  className?: string
}) {
  if (items.length === 0) return null
  const headingId = `cred-${label.toLowerCase().replace(/\s+/g, '-')}`
  return (
    <div className={className}>
      <h4
        id={headingId}
        className="flex items-center gap-2 font-mono text-xs tracking-[0.14em] text-muted-foreground uppercase"
      >
        <Icon className="size-3.5 text-brand" aria-hidden="true" />
        {label}
        <span className="text-muted-foreground">({items.length})</span>
      </h4>
      <ul
        aria-labelledby={headingId}
        className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3"
      >
        {items.map((c) => (
          <li key={c.id}>
            <CredentialCard credential={c} />
          </li>
        ))}
      </ul>
    </div>
  )
}

function CredentialCard({ credential: c }: { credential: Credential }) {
  const earned = c.status === 'earned'
  return (
    <article className="flex h-full flex-col rounded-xl border border-border bg-card p-5 transition-colors duration-200 hover:border-foreground/15 motion-reduce:transition-none">
      <div className="flex items-start gap-4">
        <span className="grid size-12 shrink-0 place-items-center overflow-hidden rounded-lg border border-border bg-accent">
          {c.badge ? (
            <img
              src={c.badge}
              alt={`${c.name} badge`}
              width={48}
              height={48}
              loading="lazy"
              className="size-full object-contain"
            />
          ) : (
            <Award
              className="size-5 text-accent-foreground"
              aria-hidden="true"
            />
          )}
        </span>
        <div className="min-w-0 flex-1">
          <span
            className={cn(
              'inline-block rounded-full px-2 py-0.5 text-xs font-medium',
              earned
                ? 'bg-accent text-accent-foreground'
                : 'bg-secondary text-secondary-foreground',
            )}
          >
            {earned ? 'Earned' : 'In progress'}
          </span>
          <h5 className="mt-2 leading-snug font-medium">{c.name}</h5>
          {c.issuer || c.date ? (
            <p className="mt-1 text-sm text-muted-foreground">
              {c.issuer}
              {c.issuer && c.date ? ' · ' : null}
              {c.date}
            </p>
          ) : null}
        </div>
      </div>

      {!earned && c.progress != null ? (
        <ProgressNote progress={c.progress} />
      ) : null}

      {c.verifyUrl ? (
        <div className="mt-auto pt-5">
          <LinkOrPending
            href={c.verifyUrl}
            className="inline-flex items-center gap-1.5 rounded-sm text-sm font-medium text-brand underline-offset-4 hover:underline"
          >
            Verify credential{' '}
            <ArrowUpRight className="size-3.5" aria-hidden="true" />
          </LinkOrPending>
        </div>
      ) : null}
    </article>
  )
}

function ProgressNote({ progress }: { progress: number }) {
  const value = Math.max(0, Math.min(100, Math.round(progress)))
  return (
    <div className="mt-4">
      <div className="flex justify-between text-xs text-muted-foreground">
        <span>Progress</span>
        <span className="tabular-nums">{value}%</span>
      </div>
      <div
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={value}
        aria-label="Progress toward this credential"
        className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-secondary"
      >
        <div
          className="h-full rounded-full bg-brand"
          style={{ width: `${value}%` }}
        />
      </div>
    </div>
  )
}
