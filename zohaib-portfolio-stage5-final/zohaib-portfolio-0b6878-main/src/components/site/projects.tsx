import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from 'react'
import { ArrowUpRight } from 'lucide-react'
import { cn } from '@/lib/utils'
import { projects, type Project } from '@/content/projects'
import { GitHubIcon } from './brand-icons'
import { LinkOrPending } from './link-or-pending'
import { SectionHeading } from './section-heading'

export function Projects() {
  return (
    <section
      id="work"
      aria-labelledby="work-title"
      className="border-t border-border bg-muted/40 py-20 md:py-28"
    >
      <div className="mx-auto max-w-content px-5 sm:px-8">
        <SectionHeading
          eyebrow="Selected work"
          title="Projects I've built"
          id="work-title"
        >
          Hands-on projects where I apply automation and AI to real, everyday
          problems.
        </SectionHeading>

        <div className="mt-14 flex flex-col gap-10 md:gap-14">
          {projects.map((project, index) => (
            <ProjectCard key={project.slug} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}

const actionBase =
  'inline-flex h-10 items-center gap-2 rounded-md border px-4 text-sm font-medium transition-colors duration-200 motion-reduce:transition-none'

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const titleId = `${project.slug}-title`
  return (
    <article
      aria-labelledby={titleId}
      className="group overflow-hidden rounded-2xl border border-border bg-card transition-[border-color,box-shadow] duration-300 hover:border-brand/40 hover:shadow-[0_18px_60px_-30px_color-mix(in_oklab,var(--brand)_45%,transparent)] motion-reduce:transition-none"
    >
      <header className="p-6 sm:p-8 lg:p-10">
        <p className="font-mono text-xs tracking-[0.16em] text-brand uppercase">
          Project {String(index + 1).padStart(2, '0')}
        </p>
        <h3
          id={titleId}
          className="mt-3 max-w-3xl text-2xl font-semibold tracking-tight text-balance sm:text-3xl"
        >
          {project.title}
        </h3>
        <p className="mt-4 max-w-reading text-base leading-relaxed text-muted-foreground sm:text-lg">
          {project.summary}
        </p>
      </header>

      <div className="grid grid-cols-1 border-t border-border lg:grid-cols-12">
        <div className="dot-grid min-w-0 bg-muted/60 p-4 sm:p-6 lg:col-span-7 lg:flex lg:items-center lg:border-r lg:border-border lg:p-8">
          <DiagramScroller label={`${project.title} diagram`}>
            <div className="relative min-w-[34rem] lg:min-w-0">
              <img
                src={project.image.src}
                alt={project.image.alt}
                width={project.image.width}
                height={project.image.height}
                loading="lazy"
                decoding="async"
                className="h-auto w-full rounded-xl border border-border shadow-sm"
              />
              {project.image.isPlaceholder ? (
                <span className="absolute top-3 left-3 rounded-full bg-black/60 px-2.5 py-1 font-mono text-xs tracking-wider text-white/85 uppercase backdrop-blur-sm">
                  Illustrative diagram · not a screenshot
                </span>
              ) : null}
            </div>
          </DiagramScroller>
        </div>

        <div className="grid min-w-0 content-start gap-8 p-6 sm:p-8 lg:col-span-5 lg:p-10">
          <div>
            <h4 className="font-mono text-xs tracking-[0.14em] text-brand uppercase">
              Why it exists
            </h4>
            <p className="mt-3 leading-relaxed text-muted-foreground">
              {project.problem}
            </p>
          </div>
          <div>
            <h4 className="font-mono text-xs tracking-[0.14em] text-brand uppercase">
              Technologies
            </h4>
            <ul className="mt-3 grid gap-3">
              {project.stack.map((tool) => (
                <li
                  key={tool.name}
                  className="rounded-lg border border-border bg-background/50 px-3.5 py-2.5"
                >
                  <span className="block text-sm font-medium">{tool.name}</span>
                  <span className="mt-0.5 block text-sm leading-relaxed text-muted-foreground">
                    {tool.role}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-border bg-muted/30 p-6 sm:p-8 lg:p-10">
        <h4 className="font-mono text-xs tracking-[0.14em] text-brand uppercase">
          How it works
        </h4>
        <ol
          style={{ '--steps': project.steps.length } as CSSProperties}
          className="mt-7 grid gap-x-6 gap-y-7 sm:grid-cols-2 lg:grid-cols-[repeat(var(--steps),minmax(0,1fr))]"
        >
          {project.steps.map((step, i) => (
            <li
              key={step}
              className="relative border-t border-border pt-5 before:absolute before:-top-[5px] before:left-0 before:size-2.5 before:rounded-full before:bg-brand"
            >
              <span className="font-mono text-xs text-brand tabular-nums">
                {String(i + 1).padStart(2, '0')}
              </span>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {step}
              </p>
            </li>
          ))}
        </ol>

        {project.demoUrl || project.sourceUrl ? (
          <div className="mt-8 flex flex-wrap gap-2.5 border-t border-border pt-6">
            {project.demoUrl ? (
              <LinkOrPending
                href={project.demoUrl}
                className={cn(
                  actionBase,
                  'border-primary bg-primary text-primary-foreground hover:bg-primary/90',
                )}
              >
                View Project
                <ArrowUpRight className="size-4" />
              </LinkOrPending>
            ) : null}
            {project.sourceUrl ? (
              <LinkOrPending
                href={project.sourceUrl}
                className={cn(
                  actionBase,
                  'border-border bg-background hover:bg-muted',
                )}
              >
                <GitHubIcon className="size-4" />
                View on GitHub
              </LinkOrPending>
            ) : null}
          </div>
        ) : null}
      </div>
    </article>
  )
}

/** Scrolls sideways when the diagram is wider than its panel; only then is it a keyboard stop. */
function DiagramScroller({
  label,
  children,
}: {
  label: string
  children: ReactNode
}) {
  const ref = useRef<HTMLDivElement>(null)
  const [scrollable, setScrollable] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const check = () => setScrollable(el.scrollWidth > el.clientWidth + 1)
    check()
    const observer = new ResizeObserver(check)
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      {...(scrollable
        ? {
            role: 'region',
            tabIndex: 0,
            'aria-label': `${label} (scrolls sideways)`,
          }
        : {})}
      className="mx-auto w-full max-w-2xl overflow-x-auto rounded-xl focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-none"
    >
      {children}
    </div>
  )
}
