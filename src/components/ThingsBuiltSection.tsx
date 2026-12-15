import { thingsBuilt } from '../data/thingsBuilt'
import ScreenshotGallery from './ScreenshotGallery'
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
            Personal builds rather than client work. Three are working apps; Miwa
            is an early prototype with its AI-assisted features still to come.
          </p>
        </div>

        <ol className={styles.projects} aria-label="Built projects">
          {thingsBuilt.map((project) => (
            <li key={project.slug}>
              <article
                className={styles.card}
                data-featured={project.featured || undefined}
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
                        project.status === 'In progress' ? 'in-progress' : 'built'
                      }
                    >
                      {project.status}
                      {project.version && ` — ${project.version}`}
                    </span>
                  </div>

                  {project.featured && (
                    <p className={styles.featured}>Featured project</p>
                  )}
                  <p className={styles.kind}>{project.kind}</p>
                  <h3
                    id={`${project.slug}-title`}
                    className={styles.cardTitle}
                  >
                    {project.title}
                  </h3>
                  {project.tagline && (
                    <p className={styles.tagline}>{project.tagline}</p>
                  )}
                  <p className={styles.description}>{project.description}</p>

                  <ul
                    className={styles.tools}
                    aria-label={`${project.title} tools`}
                  >
                    {project.tools.map((tool) => (
                      <li key={tool}>{tool}</li>
                    ))}
                  </ul>

                  <div className={styles.links}>
                    {project.liveDemo && (
                      <a
                        className={styles.source}
                        href={project.liveDemo}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Open ${project.title} live demo (opens in a new tab)`}
                      >
                        Live Demo
                        <span aria-hidden="true">↗</span>
                      </a>
                    )}
                    {project.source && (
                      <a
                        className={styles.source}
                        href={project.source}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`View ${project.title} source on GitHub (opens in a new tab)`}
                      >
                        {project.featured ? 'GitHub' : 'View source'}
                        <span aria-hidden="true">↗</span>
                      </a>
                    )}
                  </div>
                </div>

                {project.featured ? (
                  <ScreenshotGallery
                    images={project.images}
                    title={project.title}
                    id={project.slug}
                  />
                ) : (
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
                )}
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
