import { ArrowUp } from 'lucide-react'
import { site } from '@/content/site'
import { navItems } from './site-header'
import { SocialLinks } from './social-links'

export function SiteFooter() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto max-w-content px-5 py-10 sm:px-8">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div>
            <p className="font-semibold tracking-tight">{site.name}</p>
            <p className="mt-1 max-w-xs text-sm text-muted-foreground">
              {site.headline}
            </p>
          </div>
          <nav aria-label="Footer">
            <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
              {navItems.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className="rounded-sm text-muted-foreground transition-colors hover:text-foreground motion-reduce:transition-none"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <SocialLinks onlyAvailable />
        </div>
        <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-border pt-6 text-sm text-muted-foreground sm:flex-row">
          <p>
            © {new Date().getFullYear()} {site.name}. All rights reserved.
          </p>
          <a
            href="#about"
            className="inline-flex items-center gap-1.5 rounded-sm transition-colors hover:text-foreground motion-reduce:transition-none"
          >
            Back to top <ArrowUp className="size-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  )
}
