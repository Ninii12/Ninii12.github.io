export type ThingsBuiltImage = {
  src: string
  alt: string
  caption: string
  width: number
  height: number
}

export type ThingsBuiltProject = {
  slug: string
  index: string
  title: string
  kind: string
  status: 'Built' | 'In progress'
  description: string
  tools: readonly string[]
  images: readonly ThingsBuiltImage[]
  source?: string
}

export const thingsBuilt: readonly ThingsBuiltProject[] = [
  {
    slug: 'stickynotes',
    index: '01',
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
    index: '02',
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
    index: '03',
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
