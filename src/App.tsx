import { useEffect } from 'react'
import './App.css'
import CaseStudyPage from './components/CaseStudyPage'
import CertificationsSection from './components/CertificationsSection'
import HeroSection from './components/HeroSection'
import MarketingSection from './components/MarketingSection'
import { AboutSection } from './components/InfoSections'
import PersonalProjectSection from './components/PersonalProjectSection'
import ProcessSection from './components/ProcessSection'
import { Link } from './components/RouteLink'
import SiteHeader from './components/SiteHeader'
import ThingsBuiltSection from './components/ThingsBuiltSection'
import WorkSection from './components/WorkSection'
import { getProject } from './data/projects'
import { parseRoute, useLocation } from './lib/router'

function NotFound() {
  return (
    <section className="not-found" aria-labelledby="not-found-title">
      <div className="not-found__inner">
        <p className="eyebrow">404 / Not found</p>
        <h1 id="not-found-title">That page is not in the archive.</h1>
        <p>
          The work lives in five concept studies. Start from the index and choose
          a chapter.
        </p>
        <Link className="not-found__link" href="/#work">
          Back to the work
          <span aria-hidden="true">↗</span>
        </Link>
      </div>
    </section>
  )
}

function App() {
  const location = useLocation()
  const route = parseRoute(location.pathname)
  const project =
    route.name === 'case-study' ? getProject(route.slug) : undefined

  useEffect(() => {
    if (location.hash) {
      const id = decodeURIComponent(location.hash.slice(1))
      const frame = window.requestAnimationFrame(() => {
        document.getElementById(id)?.scrollIntoView()
      })

      return () => window.cancelAnimationFrame(frame)
    }

    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [location.hash, location.pathname])

  return (
    <div className="app-shell">
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <SiteHeader />
      <main id="main">
        {route.name === 'home' && (
          <>
            <HeroSection />
            <AboutSection />
            <CertificationsSection />
            <ProcessSection />
            <MarketingSection />
            <WorkSection />
            <ThingsBuiltSection />
            <PersonalProjectSection />
          </>
        )}

        {route.name === 'case-study' && project && (
          <CaseStudyPage project={project} />
        )}

        {(route.name === 'not-found' ||
          (route.name === 'case-study' && !project)) && <NotFound />}
      </main>
    </div>
  )
}

export default App
