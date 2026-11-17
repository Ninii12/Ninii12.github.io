import { site } from '../data/site'
import styles from './HeroSection.module.css'

const role = 'Aspiring Social Media Strategist'

const introduction =
  'I build social presences with a point of view — the kind that make a brand feel unmistakable, not merely visible.'

export default function HeroSection() {
  return (
    <section id="top" className={styles.hero} aria-labelledby="hero-title">
      <div className={styles.inner}>
        <h1 id="hero-title" className={styles.name}>
          {site.name}
        </h1>

        <p className={styles.role}>{role}</p>

        <p className={styles.intro}>{introduction}</p>

        <div className={styles.actions}>
          <a className={styles.emailButton} href={`mailto:${site.email}`}>
            {site.email}
          </a>

          <a
            className={styles.githubLink}
            href={site.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub / Ninii12 (opens in a new tab)"
          >
            GitHub / Ninii12
            <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </section>
  )
}
