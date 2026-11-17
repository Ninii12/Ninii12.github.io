import { site } from '../data/site'
import styles from './InfoSections.module.css'

const aboutIntro =
  'I’m a Social Media Strategist / Manager interested in the space between what brands want to say and what audiences actually need. This page is about how I think, what I’m building and where I want to go next.'

const principles = [
  {
    title: 'Listen before making',
    text: 'The best starting point is usually a better question. I want to understand the audience, the category and the business before deciding what the content should be.',
  },
  {
    title: 'Make the useful thing interesting',
    text: 'Utility and creativity are not opposites. A clear explanation, a good story and a beautiful execution can all live in the same post.',
  },
  {
    title: 'Measure honestly, then ask why',
    text: 'Numbers tell you what happened, not why. I want to pair platform data with qualitative signals and be willing to change my mind.',
  },
]

export function AboutSection() {
  return (
    <section
      id="about"
      className={styles.about}
      aria-labelledby="about-title"
    >
      <div className={styles.inner}>
        <div className={styles.aboutTop}>
          <div>
            <p className="eyebrow">About / 04</p>
            <h2 id="about-title" className={styles.aboutTitle}>
              Curious about people.
              <span>Deliberate about content.</span>
            </h2>
          </div>

          <div className={styles.aboutLead}>
            <p className={styles.lede}>{aboutIntro}</p>
          </div>
        </div>

        <div className={styles.aboutGrid}>
          <aside className={styles.facts} aria-label="At a glance">
            <p className="eyebrow">At a glance</p>
            <dl>
              <div>
                <dt>Role</dt>
                <dd>{site.title}</dd>
              </div>
              <div>
                <dt>Location</dt>
                <dd>{site.location}</dd>
              </div>
              <div>
                <dt>Availability</dt>
                <dd>{site.availability}</dd>
              </div>
            </dl>
            <p className={styles.factsNote}>
              This is a concept portfolio. The work is self-directed and the
              thinking is shared as a proposal, not as client experience.
            </p>
          </aside>

          <div className={styles.principlesWrap}>
            <div className={styles.principlesHead}>
              <p className="eyebrow">Working principles</p>
              <p>
                Not rules. More like a set of habits for making better decisions.
              </p>
            </div>

            <ol className={styles.principles}>
              {principles.map((principle, index) => (
                <li key={principle.title}>
                  <span className={styles.principleIndex} aria-hidden="true">
                    0{index + 1}
                  </span>
                  <h3>{principle.title}</h3>
                  <p>{principle.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  )
}
