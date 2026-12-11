import { SiteNav } from '@/components/site-nav'
import { Hero } from '@/components/hero'
import { AboutMe } from '@/components/about-me'
import { About } from '@/components/about'
import { LinuxCloud } from '@/components/linux-cloud'
import { Experience } from '@/components/experience'
import { Projects, Certificates } from '@/components/projects'
import { Contact } from '@/components/contact'
import { SiteFooter } from '@/components/site-footer'
import { PageWrapper } from '@/components/page-wrapper'
import { ScrollDrift } from '@/components/scroll-drift'
import { FloatingCubeBackground } from '@/components/floating-cube-bg'

export default function Page() {
  return (
    <PageWrapper>
      <ScrollDrift />
      <FloatingCubeBackground />
      <div className="sc-grain" aria-hidden="true" />
      <main className="relative z-10 min-h-screen">
        <SiteNav />
        <Hero />
        <AboutMe />
        <About />
        <LinuxCloud />
        <Experience />
        <Projects />
        <Certificates />
        <Contact />
        <SiteFooter />
      </main>
    </PageWrapper>
  )
}
