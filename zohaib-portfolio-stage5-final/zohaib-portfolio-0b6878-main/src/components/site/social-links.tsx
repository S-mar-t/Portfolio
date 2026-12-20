import { Mail } from 'lucide-react'
import { cn } from '@/lib/utils'
import { site } from '@/content/site'
import { GitHubIcon, LinkedInIcon } from './brand-icons'
import { LinkOrPending } from './link-or-pending'

const pill =
  'inline-flex items-center gap-2 rounded-full border border-border px-3.5 py-1.5 text-sm text-muted-foreground transition-colors duration-200 hover:border-foreground/25 hover:text-foreground motion-reduce:transition-none'
const pendingPill = 'hover:border-border hover:text-muted-foreground'

export function SocialLinks({
  className,
  includeEmail = false,
  onlyAvailable = false,
}: {
  className?: string
  includeEmail?: boolean
  onlyAvailable?: boolean
}) {
  const items = [
    { label: 'LinkedIn', href: site.linkedin, Icon: LinkedInIcon },
    { label: 'GitHub', href: site.github, Icon: GitHubIcon },
    ...(includeEmail
      ? [
          {
            label: 'Email',
            href: site.email ? `mailto:${site.email}` : null,
            Icon: Mail,
          },
        ]
      : []),
  ]
  const shown = onlyAvailable ? items.filter((i) => i.href) : items
  return (
    <ul className={cn('flex flex-wrap items-center gap-2.5', className)}>
      {shown.map(({ label, href, Icon }) => (
        <li key={label}>
          <LinkOrPending
            href={href}
            className={pill}
            pendingClassName={pendingPill}
            pendingLabel={`${label} link coming soon`}
          >
            <Icon className="size-3.5" />
            {label}
            {!href ? <span className="text-xs opacity-80">· soon</span> : null}
          </LinkOrPending>
        </li>
      ))}
    </ul>
  )
}
