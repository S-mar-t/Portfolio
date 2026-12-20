import { ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { site } from '@/content/site'
import { SocialLinks } from './social-links'

const focusAreas = ['AI integrations', 'Workflow automation', 'Python']

export function Hero() {
  const [role, interest] = site.headline.split(' | ')
  return (
    <div className="hero-bg">
      <section
        id="about"
        aria-labelledby="hero-title"
        className="mx-auto max-w-content px-5 pt-14 pb-20 sm:px-8 sm:pt-20 md:pb-28 lg:pt-28"
      >
        <div className="grid items-center gap-12 md:grid-cols-12 md:gap-10">
          <div className="fade-up md:col-span-7">
            <p className="inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-3 py-1 font-mono text-xs tracking-wide text-muted-foreground backdrop-blur-sm">
              <span
                className="size-1.5 rounded-full bg-brand"
                aria-hidden="true"
              />
              Hi, I&apos;m
            </p>
            <h1
              id="hero-title"
              className="mt-5 text-5xl leading-[1.02] font-semibold tracking-[-0.04em] sm:text-6xl lg:text-7xl"
            >
              {site.name}
            </h1>
            <p className="mt-5 text-lg font-medium text-foreground/80 sm:text-xl">
              {role}
              <span
                className="mx-2.5 hidden text-border lg:inline"
                aria-hidden="true"
              >
                |
              </span>
              <span className="sr-only"> — </span>
              <span className="block text-brand lg:inline">{interest}</span>
            </p>
            <p className="mt-6 max-w-[34rem] text-base leading-relaxed text-pretty text-muted-foreground sm:text-lg">
              I&apos;m a Computer Engineering student who enjoys turning
              everyday problems into practical tools. My focus right now is AI,
              workflow automation with n8n, and Python — learning by building
              projects that connect services, save time, and actually get used.
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Button asChild size="lg" className="group h-11 px-6">
                <a href="#work">
                  Explore My Work
                  <ArrowRight className="transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transition-none" />
                </a>
              </Button>
              <Button asChild size="lg" variant="outline" className="h-11 px-6">
                <a href="#contact">Contact Me</a>
              </Button>
            </div>

            <SocialLinks className="mt-8" onlyAvailable />
          </div>

          <div className="fade-up md:col-span-5 [animation-delay:120ms]">
            <ProfilePhoto />
            <ul
              aria-label="Current focus"
              className="mx-auto mt-6 flex max-w-[22rem] flex-wrap justify-center gap-2 text-center md:max-w-none"
            >
              {focusAreas.map((area) => (
                <li
                  key={area}
                  className="rounded-full border border-border px-2.5 py-1 font-mono text-xs text-muted-foreground"
                >
                  {area}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </div>
  )
}

function ProfilePhoto() {
  return (
    <div className="relative mx-auto aspect-[4/5] w-full max-w-[15rem] sm:max-w-[20rem] md:ml-auto md:max-w-none">
      <div
        className="absolute inset-0 translate-x-3 translate-y-3 rounded-[1.75rem] border border-brand/30"
        aria-hidden="true"
      />
      <div className="relative h-full overflow-hidden rounded-[1.75rem] border border-border bg-brand-soft shadow-[0_30px_80px_-40px_color-mix(in_oklab,var(--brand)_55%,transparent)]">
        {site.photo ? (
          <img
            src={site.photo}
            alt={`Portrait of ${site.name}`}
            width={800}
            height={1000}
            className="h-full w-full object-cover"
            fetchPriority="high"
          />
        ) : (
          <div
            role="img"
            aria-label="Profile photo placeholder"
            className="flex h-full flex-col items-center justify-center gap-4"
          >
            <span className="grid size-28 place-items-center rounded-full border border-brand/30 bg-background/60 text-4xl font-semibold tracking-tight text-brand">
              ZA
            </span>
            <span className="font-mono text-xs tracking-[0.16em] text-muted-foreground uppercase">
              Photo placeholder
            </span>
          </div>
        )}
      </div>
    </div>
  )
}
