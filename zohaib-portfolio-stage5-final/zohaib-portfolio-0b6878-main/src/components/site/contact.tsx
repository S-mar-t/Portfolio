import { Mail } from 'lucide-react'
import type { ComponentType, SVGProps } from 'react'
import { site } from '@/content/site'
import { GitHubIcon, LinkedInIcon } from './brand-icons'
import { ContactForm } from './contact-form'
import { LinkOrPending } from './link-or-pending'
import { SectionHeading } from './section-heading'

export function Contact() {
  const methods: {
    label: string
    value: string
    href: string | null
    Icon: ComponentType<SVGProps<SVGSVGElement>>
  }[] = [
    {
      label: 'Email',
      value: site.email ?? 'Email address coming soon',
      href: site.email ? `mailto:${site.email}` : null,
      Icon: Mail,
    },
    {
      label: 'LinkedIn',
      value: site.linkedin ? 'Connect on LinkedIn' : 'Profile link coming soon',
      href: site.linkedin,
      Icon: LinkedInIcon,
    },
    {
      label: 'GitHub',
      value: site.github ? 'See my code on GitHub' : 'Profile link coming soon',
      href: site.github,
      Icon: GitHubIcon,
    },
  ]

  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="border-t border-border bg-muted/40 py-20 md:py-28"
    >
      <div className="mx-auto grid max-w-content gap-12 px-5 sm:px-8 md:grid-cols-12 md:gap-10">
        <div className="md:col-span-5">
          <SectionHeading
            eyebrow="Contact"
            title="Let's connect"
            id="contact-title"
          >
            Have a question about one of my projects, an opportunity to share,
            or just want to talk about AI and automation? I&apos;d be glad to
            hear from you.
          </SectionHeading>

          <ul className="mt-10 grid gap-3">
            {methods
              .filter((m) => m.href)
              .map(({ label, value, href, Icon }) => (
                <li key={label}>
                  <LinkOrPending
                    href={href}
                    pendingLabel={`${label} coming soon`}
                    className="group flex items-center gap-4 rounded-xl border border-border bg-card p-4 transition-colors duration-200 hover:border-brand/40 motion-reduce:transition-none"
                    pendingClassName="hover:border-border"
                  >
                    <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-accent text-accent-foreground">
                      <Icon className="size-[18px]" aria-hidden="true" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-xs text-muted-foreground">
                        {label}
                      </span>
                      <span className="block truncate text-sm font-medium">
                        {value}
                      </span>
                    </span>
                  </LinkOrPending>
                </li>
              ))}
          </ul>
        </div>

        <div className="md:col-span-7 md:pt-8">
          <ContactForm />
        </div>
      </div>
    </section>
  )
}
