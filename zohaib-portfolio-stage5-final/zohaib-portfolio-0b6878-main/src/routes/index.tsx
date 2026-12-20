import { createFileRoute } from '@tanstack/react-router'
import { site } from '@/content/site'
import { SiteHeader } from '@/components/site/site-header'
import { Hero } from '@/components/site/hero'
import { Projects } from '@/components/site/projects'
import { SkillsAndCertifications } from '@/components/site/skills'
import { Contact } from '@/components/site/contact'
import { SiteFooter } from '@/components/site/site-footer'

const personSchema = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: site.name,
  jobTitle: 'Computer Engineering Student',
  url: `${site.url}/`,
  knowsAbout: [
    'Artificial Intelligence',
    'Workflow Automation',
    'n8n',
    'Python',
  ],
  sameAs: [site.linkedin, site.github].filter((u): u is string => Boolean(u)),
}

export const Route = createFileRoute('/')({
  head: () => ({
    scripts: [
      { type: 'application/ld+json', children: JSON.stringify(personSchema) },
    ],
  }),
  component: Home,
})

function Home() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
      >
        Skip to content
      </a>
      <SiteHeader />
      <main id="main">
        <Hero />
        <Projects />
        <SkillsAndCertifications />
        <Contact />
      </main>
      <SiteFooter />
    </>
  )
}
