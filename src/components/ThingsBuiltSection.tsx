import { thingsBuilt } from '../data/thingsBuilt'
import styles from './ThingsBuiltSection.module.css'

export default function ThingsBuiltSection() {
  return (
    <section
      id="things-built"
      className={styles.thingsBuilt}
      aria-labelledby="things-built-title"
    >
      <div className={styles.inner}>
        <div className={styles.heading}>
          <div>
            <p className="eyebrow">Things I’ve Built / 07</p>
            <h2 id="things-built-title" className={styles.title}>
              Things I’ve built.
              <span>A few ideas, made tangible.</span>
            </h2>
          </div>

          <p className={styles.note}>
            Personal builds rather than client work. Two are working apps; Miwa
            is an early prototype with its AI-assisted features still to come.
          </p>
        </div>

        <ol className={styles.projects} aria-label="Built projects">
          {thingsBuilt.map((project) => (
            <li key={project.slug}>
              <article
                className={styles.card}
                aria-labelledby={`${project.slug}-title`}
              >
                <div className={styles.content}>
                  <div className={styles.meta}>
                    <span className={styles.index} aria-hidden="true">
                      {project.index}
                    </span>
                    <span
                      className={styles.status}
                      data-status={
                        project.status === 'Built' ? 'built' : 'in-progress'
                      }
                    >
                      {project.status}
                    </span>
                  </div>

                  <p className={styles.kind}>{project.kind}</p>
                  <h3
                    id={`${project.slug}-title`}
                    className={styles.cardTitle}
                  >
                    {project.title}
                  </h3>
                  <p className={styles.description}>{project.description}</p>

                  <ul
                    className={styles.tools}
                    aria-label={`${project.title} tools`}
                  >
                    {project.tools.map((tool) => (
                      <li key={tool}>{tool}</li>
                    ))}
                  </ul>

                  {project.source && (
                    <a
                      className={styles.source}
                      href={project.source}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`View ${project.title} source on GitHub (opens in a new tab)`}
                    >
                      View source
                      <span aria-hidden="true">↗</span>
                    </a>
                  )}
                </div>

                <div className={styles.media} data-count={project.images.length}>
                  {project.images.map((image) => (
                    <figure key={image.src} className={styles.figure}>
                      <img
                        src={image.src}
                        alt={image.alt}
                        width={image.width}
                        height={image.height}
                        loading="lazy"
                        decoding="async"
                      />
                      <figcaption>{image.caption}</figcaption>
                    </figure>
                  ))}
                </div>
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
