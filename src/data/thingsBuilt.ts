export type ThingsBuiltImage = {
  src: string
  alt: string
  caption: string
  width: number
  height: number
  srcSet?: string
  webpSrcSet?: string
  thumbnail?: string
  thumbnailWebp?: string
  fullSize?: string
  fullSizeWebp?: string
}

export type ThingsBuiltProject = {
  slug: string
  index: string
  title: string
  kind: string
  status: 'Built' | 'In progress' | 'Live'
  version?: string
  tagline?: string
  featured?: boolean
  description: string
  tools: readonly string[]
  images: readonly ThingsBuiltImage[]
  source?: string
  liveDemo?: string
}

export const thingsBuilt: readonly ThingsBuiltProject[] = [
  {
    slug: 'content-club',
    index: '01',
    title: 'Content Club',
    tagline: 'A quiet place to plan.',
    kind: 'Social Media Planning & Productivity',
    status: 'Live',
    version: 'v1.0.0',
    featured: true,
    description:
      'A local-first social media planning workspace for creators and content managers, featuring a content calendar, post editor, searchable content library, campaign management and social account organisation.',
    tools: ['React', 'TypeScript', 'Vite', 'IndexedDB'],
    images: [
      {
        src: '/things-built/content-club/dashboard-1280.jpg',
        srcSet: '/things-built/content-club/dashboard-640.jpg 640w, /things-built/content-club/dashboard-1280.jpg 1280w, /things-built/content-club/dashboard-1920.jpg 1920w',
        alt: 'Content Club dashboard with one saved draft, overview cards, a December calendar and the upcoming-posts panel.',
        caption: 'Dashboard & content calendar',
        width: 2908,
        height: 1614,
        thumbnail: '/things-built/content-club/dashboard-320.jpg',
        thumbnailWebp: '/things-built/content-club/dashboard-320.webp',
        webpSrcSet: '/things-built/content-club/dashboard-640.webp 640w, /things-built/content-club/dashboard-1280.webp 1280w, /things-built/content-club/dashboard-1920.webp 1920w',
        fullSizeWebp: '/things-built/content-club/dashboard-full.webp',
        fullSize: '/things-built/content-club/dashboard-full.jpg',
      },
      {
        src: '/things-built/content-club/library-1280.jpg',
        srcSet: '/things-built/content-club/library-640.jpg 640w, /things-built/content-club/library-1280.jpg 1280w, /things-built/content-club/library-1920.jpg 1920w',
        alt: 'Content Library with title and caption search, status and platform filters, and a saved Instagram draft named Test post.',
        caption: 'Searchable content library',
        width: 2908,
        height: 1614,
        thumbnail: '/things-built/content-club/library-320.jpg',
        thumbnailWebp: '/things-built/content-club/library-320.webp',
        webpSrcSet: '/things-built/content-club/library-640.webp 640w, /things-built/content-club/library-1280.webp 1280w, /things-built/content-club/library-1920.webp 1920w',
        fullSizeWebp: '/things-built/content-club/library-full.webp',
        fullSize: '/things-built/content-club/library-full.jpg',
      },
      {
        src: '/things-built/content-club/campaigns-1280.jpg',
        srcSet: '/things-built/content-club/campaigns-640.jpg 640w, /things-built/content-club/campaigns-1280.jpg 1280w, /things-built/content-club/campaigns-1920.jpg 1920w',
        alt: 'Campaigns workspace in its empty state, explaining how related posts are grouped and offering Create your first campaign.',
        caption: 'Campaign management',
        width: 2908,
        height: 1614,
        thumbnail: '/things-built/content-club/campaigns-320.jpg',
        thumbnailWebp: '/things-built/content-club/campaigns-320.webp',
        webpSrcSet: '/things-built/content-club/campaigns-640.webp 640w, /things-built/content-club/campaigns-1280.webp 1280w, /things-built/content-club/campaigns-1920.webp 1920w',
        fullSizeWebp: '/things-built/content-club/campaigns-full.webp',
        fullSize: '/things-built/content-club/campaigns-full.jpg',
      },
      {
        src: '/things-built/content-club/accounts-1280.jpg',
        srcSet: '/things-built/content-club/accounts-640.jpg 640w, /things-built/content-club/accounts-1280.jpg 1280w, /things-built/content-club/accounts-1920.jpg 1920w',
        alt: 'Social Accounts workspace in its empty state with guidance for organising profiles and an Add your first account button.',
        caption: 'Social account organisation',
        width: 2908,
        height: 1614,
        thumbnail: '/things-built/content-club/accounts-320.jpg',
        thumbnailWebp: '/things-built/content-club/accounts-320.webp',
        webpSrcSet: '/things-built/content-club/accounts-640.webp 640w, /things-built/content-club/accounts-1280.webp 1280w, /things-built/content-club/accounts-1920.webp 1920w',
        fullSizeWebp: '/things-built/content-club/accounts-full.webp',
        fullSize: '/things-built/content-club/accounts-full.jpg',
      },
    ],
    liveDemo: 'https://ninii12.github.io/Content-Club/',
    source: 'https://github.com/Ninii12/Content-Club',
  },
  {
    slug: 'stickynotes',
    index: '02',
    title: 'StickyNotes',
    kind: 'Native macOS app',
    status: 'Built',
    description:
      'A native macOS sticky notes app for quick, personal notes — multiple floating windows, pastel colours, custom fonts and text colours, photo backgrounds, always-on-top pinning, and local auto-save.',
    tools: ['Swift 6', 'SwiftUI', 'AppKit', 'macOS 13+'],
    images: [
      {
        src: '/things-built/stickies-multiple.jpg',
        alt: 'StickyNotes desktop with several pastel floating notes, including one note with a photo background.',
        caption: 'Multiple floating notes',
        width: 1522,
        height: 914,
      },
    ],
    source: 'https://github.com/Ninii12/StickyNotes',
  },
  {
    slug: 'archive-library',
    index: '03',
    title: 'Archive Library',
    kind: 'Flutter reading tracker',
    status: 'Built',
    description:
      'A Flutter reading tracker and collection space built around a sketch-style room, illustrated bookshelves, reading-status shelves, and a vinyl-inspired wall for favourite anime and movies.',
    tools: ['Flutter', 'Dart', 'shared_preferences'],
    images: [
      {
        src: '/things-built/archive-library-populated.jpg',
        alt: 'Archive Library sketch-style room with books on illustrated shelves, a reading table, and a vinyl-inspired wall of favourite anime and movie titles.',
        caption: 'Populated room',
        width: 1600,
        height: 960,
      },
      {
        src: '/things-built/archive-library-empty.jpg',
        alt: 'Archive Library sketch-style room in an earlier, sparse state with one book on a shelf and one favourite title on the vinyl wall.',
        caption: 'Earlier state',
        width: 1600,
        height: 960,
      },
    ],
    source: 'https://github.com/Ninii12/Archive-Library',
  },
  {
    slug: 'miwa',
    index: '04',
    title: 'Miwa',
    kind: 'AI Creative Director / Prototype',
    status: 'In progress',
    description:
      'A work-in-progress creative studio prototype with a React dashboard and an empty Creative Chat workspace for exploring campaign, reel, and visual ideas. AI-assisted features are planned but not yet implemented.',
    tools: ['React 19', 'TypeScript', 'Vite', 'CSS Modules'],
    images: [
      {
        src: '/things-built/miwa-dashboard.jpg',
        alt: 'Miwa dashboard with a sidebar, a welcome panel, and creative tool cards.',
        caption: 'Dashboard',
        width: 1578,
        height: 843,
      },
      {
        src: '/things-built/miwa-creative-chat.jpg',
        alt: 'Miwa Creative Chat workspace with an empty conversation and a message composer marked Messaging coming soon.',
        caption: 'Creative Chat',
        width: 1578,
        height: 843,
      },
    ],
  },
]
