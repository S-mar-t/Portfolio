import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

type Props = {
  href: string | null
  children: ReactNode
  /** Text shown (and announced) when there is no link yet. */
  pendingLabel?: string
  className?: string
  pendingClassName?: string
  ariaLabel?: string
}

/**
 * Renders an external link when `href` is set, otherwise a muted,
 * non-interactive label so the site never shows a broken link.
 */
export function LinkOrPending({
  href,
  children,
  pendingLabel = 'Coming soon',
  className,
  pendingClassName,
  ariaLabel,
}: Props) {
  if (href) {
    const external = /^https?:/i.test(href)
    return (
      <a
        href={href}
        className={className}
        aria-label={ariaLabel}
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      >
        {children}
      </a>
    )
  }
  return (
    <span
      className={cn(
        className,
        'cursor-default border-dashed',
        pendingClassName,
      )}
      title={pendingLabel}
      aria-label={
        ariaLabel ? `${ariaLabel} (${pendingLabel.toLowerCase()})` : undefined
      }
      data-pending=""
    >
      {children}
    </span>
  )
}
