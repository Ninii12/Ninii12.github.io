import {
  useEffect,
  useRef,
  useState,
  type FocusEvent as ReactFocusEvent,
  type KeyboardEvent as ReactKeyboardEvent,
  type MouseEvent as ReactMouseEvent,
  type PointerEvent as ReactPointerEvent,
} from 'react'
import { projects } from '../data/projects'
import { Link } from './RouteLink'
import styles from './WorkSection.module.css'

const SWIPE_THRESHOLD = 48
const DRAG_THRESHOLD = 10

type PointerStart = {
  id: number
  activeIndex: number
  x: number
  y: number
  captured: boolean
}

function normalizeIndex(index: number, total: number) {
  return ((index % total) + total) % total
}

function getOffset(index: number, activeIndex: number, total: number) {
  const half = Math.floor(total / 2)
  return ((index - activeIndex + half) % total + total) % total - half
}

export default function WorkSection() {
  const [activeIndex, setActiveIndex] = useState(0)
  const listRef = useRef<HTMLOListElement>(null)
  const pendingFocusRef = useRef<number | null>(null)
  const pointerStartRef = useRef<PointerStart | null>(null)
  const selectOnlyRef = useRef(false)
  const suppressClickRef = useRef(false)

  const total = projects.length
  const activeProject = projects[activeIndex]
  const totalLabel = String(total).padStart(2, '0')

  useEffect(() => {
    const index = pendingFocusRef.current
    if (index === null) return

    pendingFocusRef.current = null
    const links =
      listRef.current?.querySelectorAll<HTMLAnchorElement>('li > a')
    links?.[index]?.focus()
  }, [activeIndex])

  const selectIndex = (index: number) => {
    pendingFocusRef.current = null
    setActiveIndex(normalizeIndex(index, total))
  }

  const focusIndex = (index: number) => {
    const next = normalizeIndex(index, total)
    pendingFocusRef.current = next
    setActiveIndex(next)
  }

  const moveBy = (delta: number) => {
    pendingFocusRef.current = null
    setActiveIndex((current) => normalizeIndex(current + delta, total))
  }

  const handleKeyDown = (event: ReactKeyboardEvent<HTMLOListElement>) => {
    if (event.metaKey || event.ctrlKey || event.altKey) return

    if (event.key === 'ArrowLeft') {
      event.preventDefault()
      focusIndex(activeIndex - 1)
    } else if (event.key === 'ArrowRight') {
      event.preventDefault()
      focusIndex(activeIndex + 1)
    }
  }

  const handleCardFocus = (
    event: ReactFocusEvent<HTMLAnchorElement>,
    index: number,
  ) => {
    pendingFocusRef.current = null

    if (pointerStartRef.current) return
    if (!event.currentTarget.matches(':focus-visible')) return

    setActiveIndex(index)
  }

  const handleCardClick = (
    event: ReactMouseEvent<HTMLAnchorElement>,
    index: number,
  ) => {
    const isPointerClick = event.detail > 0

    if (isPointerClick && suppressClickRef.current) {
      event.preventDefault()
      suppressClickRef.current = false
      selectOnlyRef.current = false
      return
    }

    if (
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return
    }

    if (isPointerClick && selectOnlyRef.current) {
      event.preventDefault()
      selectOnlyRef.current = false
      selectIndex(index)
    }
  }

  const handlePointerDown = (event: ReactPointerEvent<HTMLOListElement>) => {
    if (pointerStartRef.current) return
    if (event.pointerType === 'mouse' && event.button !== 0) return
    if (!(event.target instanceof Element)) return

    const slide = event.target.closest<HTMLElement>('[data-slide-index]')
    if (!slide) return

    const index = Number(slide.dataset.slideIndex)
    if (!Number.isInteger(index)) return

    pointerStartRef.current = {
      id: event.pointerId,
      activeIndex,
      x: event.clientX,
      y: event.clientY,
      captured: false,
    }
    selectOnlyRef.current = index !== activeIndex
    suppressClickRef.current = false
  }

  const handlePointerMove = (event: ReactPointerEvent<HTMLOListElement>) => {
    const start = pointerStartRef.current
    if (!start || start.id !== event.pointerId) return

    const dx = event.clientX - start.x
    const dy = event.clientY - start.y
    const horizontal = Math.abs(dx) > Math.abs(dy)

    if (!start.captured && horizontal && Math.abs(dx) > DRAG_THRESHOLD) {
      event.currentTarget.setPointerCapture(event.pointerId)
      start.captured = true
      suppressClickRef.current = true
    }
  }

  const handlePointerUp = (event: ReactPointerEvent<HTMLOListElement>) => {
    const start = pointerStartRef.current
    if (!start || start.id !== event.pointerId) return

    const dx = event.clientX - start.x
    const dy = event.clientY - start.y
    pointerStartRef.current = null

    if (Math.abs(dx) >= SWIPE_THRESHOLD && Math.abs(dx) > Math.abs(dy)) {
      suppressClickRef.current = true
      selectIndex(start.activeIndex + (dx < 0 ? 1 : -1))
    }
  }

  const handlePointerLeave = () => {
    if (pointerStartRef.current && !pointerStartRef.current.captured) {
      pointerStartRef.current = null
    }
  }

  const handlePointerCancel = () => {
    pointerStartRef.current = null
  }

  return (
    <section id="work" className={styles.work} aria-labelledby="work-title">
      <div className={styles.inner}>
        <div className={styles.heading}>
          <div>
            <p className="eyebrow">Index / 01—05</p>
            <h2 id="work-title" className={styles.title}>
              Five concept worlds.
              <span>One strategic point of view.</span>
            </h2>
          </div>

          <div className={styles.note}>
            <p>
              Each project is a self-directed concept study: a proposed strategy,
              not client work.
            </p>
            <p>
              There are no invented clients, testimonials, performance outcomes or
              campaign results here — only the thinking, the audience questions
              and the ideas worth testing.
            </p>
          </div>
        </div>

        <div
          className={styles.carousel}
          role="region"
          aria-roledescription="carousel"
          aria-label="Case studies"
          aria-describedby="case-study-instructions"
        >
          <p id="case-study-instructions" className={styles.srOnly}>
            Use the left and right arrow keys to move between case studies. Press
            Enter to open the active case study. Swipe left or right on a touch
            screen.
          </p>

          <ol
            ref={listRef}
            id="case-study-cards"
            className={styles.stack}
            role="list"
            aria-label="Case study cards"
            aria-keyshortcuts="ArrowLeft ArrowRight"
            onKeyDown={handleKeyDown}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerLeave={handlePointerLeave}
            onPointerCancel={handlePointerCancel}
            onLostPointerCapture={handlePointerCancel}
            onDragStart={(event) => event.preventDefault()}
          >
            {projects.map((project, index) => {
              const isActive = index === activeIndex

              return (
                <li
                  key={project.slug}
                  className={styles.slide}
                  role="listitem"
                  data-slide-index={index}
                  data-offset={getOffset(index, activeIndex, total)}
                  data-active={isActive ? 'true' : undefined}
                >
                  <Link
                    className={styles.card}
                    href={`/work/${project.slug}`}
                    data-project={project.accent}
                    aria-label={`${project.title} — concept project`}
                    aria-current={isActive ? 'true' : undefined}
                    draggable={false}
                    onFocus={(event) => handleCardFocus(event, index)}
                    onClick={(event) => handleCardClick(event, index)}
                  >
                    <span className={styles.index} aria-hidden="true">
                      {project.index}
                    </span>

                    <div className={styles.content}>
                      <div className={styles.meta}>
                        <span className={styles.category}>{project.category}</span>
                        <span className={styles.concept}>Concept project</span>
                      </div>

                      <h3 className={styles.cardTitle}>{project.title}</h3>
                      <span className={styles.deck}>{project.deck}</span>
                      <span className={styles.description}>
                        {project.cardDescription}
                      </span>

                      <span className={styles.action}>
                        View concept
                        <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                          <path d="M4 12h15M13 6l6 6-6 6" />
                        </svg>
                      </span>
                    </div>
                  </Link>
                </li>
              )
            })}
          </ol>

          <div
            className={styles.controls}
            role="group"
            aria-label="Case study navigation"
          >
            <button
              type="button"
              className={styles.control}
              onClick={() => moveBy(-1)}
              aria-label="Previous case study"
              aria-controls="case-study-cards"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                <path d="M20 12H5M11 6l-6 6 6 6" />
              </svg>
            </button>

            <button
              type="button"
              className={styles.control}
              onClick={() => moveBy(1)}
              aria-label="Next case study"
              aria-controls="case-study-cards"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                <path d="M4 12h15M13 6l6 6-6 6" />
              </svg>
            </button>
          </div>

          <p className={styles.srOnly} aria-live="polite" aria-atomic="true">
            Case study {activeProject.index} of {totalLabel}: {activeProject.title}
          </p>
        </div>
      </div>
    </section>
  )
}
