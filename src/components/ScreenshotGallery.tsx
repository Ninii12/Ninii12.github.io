import { useEffect, useRef, useState } from 'react'
import type { KeyboardEvent } from 'react'
import type { ThingsBuiltImage } from '../data/thingsBuilt'
import styles from './ScreenshotGallery.module.css'

type Props = {
  id: string
  title: string
  images: readonly ThingsBuiltImage[]
}

export default function ScreenshotGallery({ id, title, images }: Props) {
  const [active, setActive] = useState(0)
  const [expanded, setExpanded] = useState(false)
  const dialog = useRef<HTMLDialogElement>(null)
  const opener = useRef<HTMLButtonElement>(null)
  const fullImage = useRef<HTMLDivElement>(null)
  const thumbnails = useRef<(HTMLButtonElement | null)[]>([])
  const image = images[active]

  useEffect(() => {
    if (!expanded || !dialog.current) return
    const element = dialog.current
    const previousOverflow = document.body.style.overflow
    element.showModal()
    document.body.style.overflow = 'hidden'
    return () => {
      element.close()
      document.body.style.overflow = previousOverflow
    }
  }, [expanded])

  useEffect(() => {
    if (fullImage.current) {
      fullImage.current.scrollTop = 0
      fullImage.current.scrollLeft = 0
    }
  }, [active])

  function close() {
    dialog.current?.close()
    setExpanded(false)
    opener.current?.focus({ preventScroll: true })
  }

  function move(offset: number) {
    setActive(current => (current + offset + images.length) % images.length)
  }

  function selectWithKeyboard(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    let next: number
    if (event.key === 'ArrowRight') next = (index + 1) % images.length
    else if (event.key === 'ArrowLeft') next = (index - 1 + images.length) % images.length
    else if (event.key === 'Home') next = 0
    else if (event.key === 'End') next = images.length - 1
    else return
    event.preventDefault()
    setActive(next)
    thumbnails.current[next]?.focus()
  }

  return (
    <div className={styles.gallery} role="group" aria-label={`${title} screenshots`}>
      <figure className={styles.preview} id={`${id}-preview`}>
        <button
          className={styles.enlarge}
          ref={opener}
          type="button"
          aria-label={`Enlarge ${title}: ${image.caption}`}
          aria-haspopup="dialog"
          onClick={() => setExpanded(true)}
        >
          <picture key={image.src}>
            {image.webpSrcSet && <source type="image/webp" srcSet={image.webpSrcSet} sizes="(max-width: 900px) 90vw, 55vw" />}
            <img
              src={image.src}
              srcSet={image.srcSet}
              sizes="(max-width: 900px) 90vw, 55vw"
              alt={image.alt}
              width={image.width}
              height={image.height}
              loading={active === 0 ? 'eager' : 'lazy'}
              decoding="async"
            />
          </picture>
          <span className={styles.enlargeLabel}>View larger <span aria-hidden="true">↗</span></span>
        </button>
        <figcaption className={styles.caption} aria-live="polite" aria-atomic="true">
          <span>{image.caption}</span>
          <span>{active + 1} / {images.length}</span>
        </figcaption>
      </figure>

      <div className={styles.thumbnails} role="group" aria-label="Choose a screenshot">
        {images.map((item, index) => (
          <button
            key={item.src}
            ref={element => { thumbnails.current[index] = element }}
            className={styles.thumbnail}
            type="button"
            aria-label={`Show ${item.caption}`}
            aria-pressed={active === index}
            aria-controls={`${id}-preview`}
            onClick={() => setActive(index)}
            onKeyDown={event => selectWithKeyboard(event, index)}
          >
            <picture>
              {item.thumbnailWebp && <source type="image/webp" srcSet={item.thumbnailWebp} />}
              <img src={item.thumbnail ?? item.src} alt="" width={item.width} height={item.height} loading="lazy" decoding="async" />
            </picture>
            <span>{item.caption}</span>
          </button>
        ))}
      </div>
      <p className={styles.hint}>Choose a view. Open it larger to read the details.</p>

      <dialog
        className={styles.dialog}
        ref={dialog}
        aria-labelledby={`${id}-viewer-title`}
        aria-describedby={`${id}-viewer-help`}
        onCancel={event => { event.preventDefault(); close() }}
        onKeyDown={event => {
          if (event.target === fullImage.current) return
          if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
            event.preventDefault()
            move(event.key === 'ArrowLeft' ? -1 : 1)
          }
        }}
      >
        {expanded && (
          <>
            <div className={styles.viewerHeader}>
              <h4 id={`${id}-viewer-title`}>{title} / Screenshots</h4>
              <button type="button" onClick={close} autoFocus>Close <span aria-hidden="true">×</span></button>
            </div>
            <p className={styles.viewerHelp} id={`${id}-viewer-help`}>Scroll to inspect the full-size screenshot. Use the arrow keys to change views; Escape closes the viewer.</p>
            <div className={styles.fullImage} ref={fullImage} tabIndex={0} role="region" aria-label="Full-size screenshot; scroll to inspect">
              <picture key={image.src}>
                {image.fullSizeWebp && <source type="image/webp" srcSet={image.fullSizeWebp} />}
                <img src={image.fullSize ?? image.src} alt={image.alt} width={image.width} height={image.height} decoding="async" />
              </picture>
            </div>
            <div className={styles.viewerFooter}>
              <button type="button" onClick={() => move(-1)} aria-label="Previous screenshot">← Previous</button>
              <p aria-live="polite" aria-atomic="true">{image.caption} · {active + 1} / {images.length}</p>
              <button type="button" onClick={() => move(1)} aria-label="Next screenshot">Next →</button>
            </div>
          </>
        )}
      </dialog>
    </div>
  )
}
