import type {
  FeedPreviewData,
  FeedTile,
  FeedTileItem,
  FeedTileMotif,
  GraphicFeedTile,
  PhotoFeedTile,
} from '../data/feedPreviews'
import styles from './FeedPreview.module.css'

type FeedPreviewProps = {
  feed: FeedPreviewData
}

function Motif({ motif }: { motif?: FeedTileMotif }) {
  if (!motif) return null

  return (
    <span className={styles.motif} data-motif={motif} aria-hidden="true">
      <span />
      <span />
      <span />
    </span>
  )
}

function TileItems({ tile }: { tile: FeedTile }) {
  if (!tile.items) return null

  const hasShortLabels = tile.items.some(
    (item: FeedTileItem) => item.shortLabel,
  )

  return (
    <ul
      className={`${styles.items} ${
        hasShortLabels ? styles.shortItems : ''
      }`}
    >
      {tile.items.map((item, index) => (
        <li key={`${tile.id}-${item.label}`} className={styles.item}>
          <span className={styles.itemNumber} aria-hidden="true">
            {String(index + 1).padStart(2, '0')}
          </span>
          <span className={styles.itemContent}>
            <span className={styles.itemLabel}>
              <span className={styles.itemLabelFull}>{item.label}</span>
              {item.shortLabel ? (
                <span className={styles.itemLabelShort}>
                  {item.shortLabel}
                </span>
              ) : null}
            </span>
            {item.detail ? (
              <span className={styles.itemDetail}>{item.detail}</span>
            ) : null}
          </span>
        </li>
      ))}
    </ul>
  )
}

function GraphicTile({ tile }: { tile: GraphicFeedTile }) {
  return (
    <div className={styles.graphic}>
      <Motif motif={tile.motif} />
      <div className={styles.graphicBody}>
        {tile.tag ? <p className={styles.tag}>{tile.tag}</p> : null}
        {tile.headline ? (
          <p className={styles.headline}>{tile.headline}</p>
        ) : null}
        {tile.supporting ? (
          <p className={styles.supporting}>{tile.supporting}</p>
        ) : null}
        <TileItems tile={tile} />
      </div>
      {tile.footnote ? (
        <p className={styles.footnote}>{tile.footnote}</p>
      ) : null}
    </div>
  )
}

function PhotoTile({ tile }: { tile: PhotoFeedTile }) {
  return (
    <figure className={styles.photo} data-image-ref={tile.imageRef}>
      <div className={styles.photoSurface} aria-hidden="true">
        <span className={styles.photoStamp}>
          Original
          <br />
          photograph
        </span>
      </div>
      <p className={styles.srOnly}>
        Placeholder for a future original photograph. The final image has not
        yet been added.
      </p>
      <figcaption className={styles.photoCopy}>
        {tile.tag ? <p className={styles.photoTag}>{tile.tag}</p> : null}
        {tile.headline ? (
          <p className={styles.photoHeadline}>{tile.headline}</p>
        ) : null}
        {tile.supporting ? (
          <p className={styles.photoSupporting}>{tile.supporting}</p>
        ) : null}
      </figcaption>
    </figure>
  )
}

export default function FeedPreview({ feed }: FeedPreviewProps) {
  const headingId = `${feed.slug}-feed-title`

  return (
    <section
      className={styles.feed}
      data-feed={feed.slug}
      aria-labelledby={headingId}
    >
      <header className={styles.header}>
        <div className={styles.intro}>
          <p className={styles.kicker}>
            Concept feed / {feed.discipline}
          </p>
          <h3 id={headingId} className={styles.identity}>
            {feed.identity}
          </h3>
          <p className={styles.summary}>{feed.summary}</p>
        </div>

        <div className={styles.sidebar}>
          <p className={styles.disclaimer} role="note">
            <strong>Self-directed concept feed — not client work.</strong>{' '}
            {feed.disclaimer}
          </p>
        </div>
      </header>

      <ol
        className={styles.grid}
        aria-label={`${feed.identity} concept feed, nine tiles`}
      >
        {feed.tiles.map((tile) => (
          <li
            key={tile.id}
            className={styles.tile}
            data-palette={tile.palette}
            data-layout={tile.layout}
            data-content={tile.contentType}
            data-tile={tile.id}
          >
            {tile.contentType === 'original-photograph' ? (
              <PhotoTile tile={tile} />
            ) : (
              <GraphicTile tile={tile} />
            )}
          </li>
        ))}
      </ol>

      <footer className={styles.footer}>
        <p>
          <span className={styles.footerLabel}>Grid rhythm</span>{' '}
          {feed.gridRhythm}
        </p>
        <p>{feed.footerNote}</p>
      </footer>
    </section>
  )
}
