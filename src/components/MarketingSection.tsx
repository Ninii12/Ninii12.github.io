import styles from './MarketingSection.module.css'

const portfolioUrl =
  `${import.meta.env.BASE_URL}marketing/Nancy_Lawrance_Marketing_Portfolio.pdf`

export default function MarketingSection() {
  return (
    <section id="marketing" className={styles.section} aria-labelledby="marketing-title">
      <div className={styles.inner}>
        <header className={styles.header}>
          <h2 id="marketing-title">Marketing portfolio</h2>
          <a className={styles.portfolioLink} href={portfolioUrl}>
            Open full portfolio (PDF) <span aria-hidden="true">↗</span>
          </a>
        </header>

        <div className={styles.projects}>
          <article className={styles.campaign}>
            <p className="eyebrow">Spec campaign</p>
            <h3>The Indoor Hunt</h3>
            <p>A 30-day Instagram launch plan for Pounce Pocket, a fictional cat puzzle toy for apartment cat parents.</p>
            <ul className={styles.deliverables}>
              <li><a href={`${portfolioUrl}#page=2`}>30-day content calendar</a></li>
              <li><a href={`${portfolioUrl}#page=5`}>Three paid-social hooks</a></li>
              <li><a href={`${portfolioUrl}#page=6`}>Landing page teardown with three improvements</a></li>
            </ul>
          </article>

          <article className={styles.caseStudy}>
            <p className="eyebrow">Published Instagram Reel</p>
            <h3>Mumbai 66</h3>
            <p>An anime-inspired mystery teaser about a train that appears at 2 a.m. I developed the concept, shaped the visual and sound direction, and edited the Reel in DaVinci Resolve.</p>
            <dl className={styles.metrics} aria-label="Self-reported results after three days">
              <div><dt>Views</dt><dd>~2,500</dd></div>
              <div><dt>Follows</dt><dd>3</dd></div>
              <div><dt>Likes</dt><dd>7</dd></div>
            </dl>
            <a href={`${portfolioUrl}#page=7`}>Read the Mumbai 66 case study</a>
          </article>
        </div>
      </div>
    </section>
  )
}
