import { processStages } from '../data/process'
import { Link } from './RouteLink'
import styles from './ProcessSection.module.css'

export default function ProcessSection() {
  return (
    <section
      id="process"
      className={styles.process}
      aria-labelledby="process-title"
    >
      <div className={styles.inner}>
        <div className={styles.panel}>
          <div className={styles.intro}>
            <p className="eyebrow">Process / 06</p>

            <h2 id="process-title" className={styles.title}>
              A working method.
              <span>Not a formula.</span>
            </h2>

            <p className={styles.lede}>
              Six stages I use to move from a brand’s context to a content plan.
              They are iterative, not a straight line, and they change with the
              brief.
            </p>

            <p className={styles.scopeNote} role="note">
              A working method developed through self-directed concept projects.
              Not a record of client engagements.
            </p>
          </div>

          <div className={styles.ledger}>
            <ol
              className={styles.stages}
              aria-label="Six-stage creative process"
            >
              {processStages.map((stage) => (
                <li key={stage.index} className={styles.stage}>
                  <span className={styles.stageIndex} aria-hidden="true">
                    {stage.index}
                  </span>

                  <div className={styles.stageBody}>
                    <h3 className={styles.stageTitle}>{stage.title}</h3>
                    <p className={styles.stageDescription}>
                      {stage.description}
                    </p>
                    <p className={styles.stageOutput}>
                      <span className={styles.outputLabel}>Working output</span>
                      <span className={styles.outputValue}>{stage.output}</span>
                    </p>
                  </div>
                </li>
              ))}
            </ol>

            <Link className={styles.workLink} href="/#work">
              See it applied in the concept studies
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
