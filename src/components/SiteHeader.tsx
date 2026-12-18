import { site } from '../data/site'
import { useLocation } from '../lib/router'
import { Link } from './RouteLink'
import styles from './SiteHeader.module.css'

const navigation = [
  { label: 'Marketing', hash: '#marketing' },
  { label: 'Work', hash: '#work' },
  { label: 'Built', hash: '#things-built' },
  { label: 'About', hash: '#about' },
]

export default function SiteHeader() {
  const { pathname } = useLocation()
  const isHome = pathname === '/'

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <Link
          className={styles.brand}
          href="/"
          aria-label={`${site.name}, back to top`}
        >
          <span className={styles.brandMark} aria-hidden="true">
            N
          </span>
          <span className={styles.name}>{site.name}</span>
        </Link>

        <nav className={styles.nav} aria-label="Main navigation">
          <span className={styles.navMeta}>Social Media / 2026</span>
          <ul className={styles.navList}>
            {navigation.map((item) => (
              <li key={item.label}>
                <Link
                  className={styles.navLink}
                  href={isHome ? item.hash : `/${item.hash}`}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  )
}
