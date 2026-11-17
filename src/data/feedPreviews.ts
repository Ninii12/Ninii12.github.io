export type FeedSlug = 'beauty-skincare' | 'pet-brands' | 'travel'

export type FeedTileContentType = 'original-photograph' | 'graphic-only'

export type FeedTilePalette =
  | 'ivory'
  | 'sand'
  | 'butter'
  | 'blue'
  | 'charcoal'

export type FeedTileLayout =
  | 'manifesto'
  | 'ingredient'
  | 'quote'
  | 'checklist'
  | 'myth'
  | 'photo'
  | 'route'
  | 'itinerary'
  | 'comparison'
  | 'prompt'

export type FeedTileMotif =
  | 'bottles'
  | 'droplet'
  | 'steps'
  | 'split'
  | 'paw'
  | 'arrow'
  | 'route'

export type FeedTileItem = {
  label: string
  shortLabel?: string
  detail?: string
}

type FeedTileBase = {
  id: string
  position: {
    row: 1 | 2 | 3
    column: 1 | 2 | 3
  }
  purpose: string
  visualDirection: string
  headline?: string
  supporting?: string
  tag?: string
  items?: FeedTileItem[]
  footnote?: string
  colorDirection: string
  alt: string
  palette: FeedTilePalette
  motif?: FeedTileMotif
}

export type PhotoFeedTile = FeedTileBase & {
  contentType: 'original-photograph'
  layout: 'photo'
  imageRef: string
}

export type GraphicFeedTile = FeedTileBase & {
  contentType: 'graphic-only'
  layout: Exclude<FeedTileLayout, 'photo'>
}

export type FeedTile = PhotoFeedTile | GraphicFeedTile

export type FeedPreviewData = {
  slug: FeedSlug
  identity: string
  discipline: string
  kicker: string
  summary: string
  disclaimer: string
  gridRhythm: string
  productionNote: string
  footerNote: string
  tiles: readonly [
    FeedTile,
    FeedTile,
    FeedTile,
    FeedTile,
    FeedTile,
    FeedTile,
    FeedTile,
    FeedTile,
    FeedTile,
  ]
}

const beautyFeed: FeedPreviewData = {
  slug: 'beauty-skincare',
  identity: 'The Quiet Label',
  discipline: 'Beauty & Skincare',
  kicker: 'Concept feed / nine tiles',
  summary:
    'A calm editorial apothecary for first-time skincare buyers: fewer steps, plain-English ingredients and honest expectations.',
  disclaimer:
    'Products are unbranded, the routine is hypothetical and no performance or treatment claims are made.',
  gridRhythm:
    'Type → still life → education → real skin → belief → checklist → texture → myth → save.',
  productionNote: '4 future original photographs · 5 typographic tiles',
  footerNote:
    'Unbranded product styling and hypothetical scenarios only. Patch-test and professional-advice notes stay visible in the concept copy.',
  tiles: [
    {
      id: 'B01',
      position: { row: 1, column: 1 },
      contentType: 'graphic-only',
      layout: 'manifesto',
      palette: 'ivory',
      motif: 'bottles',
      purpose:
        'Manifesto cover. Establishes the “fewer steps” premise before showing product.',
      visualDirection:
        'Oversized Fraunces statement on ivory, with three small line-drawn bottle silhouettes matched to cleanse, moisturise and protect. One thin dusty-blue rule below.',
      headline: 'Start with three steps, not twelve.',
      colorDirection:
        'Ivory ground; charcoal type; dusty-blue rule; three minimal bottle outlines.',
      alt: 'Typography-led concept post reading “Start with three steps, not twelve” above three simple skincare bottle outlines.',
    },
    {
      id: 'B02',
      position: { row: 1, column: 2 },
      contentType: 'original-photograph',
      layout: 'photo',
      palette: 'sand',
      purpose:
        'Makes the three-step routine tangible as a real shelf moment.',
      visualDirection:
        'Unbranded amber-glass bottles on a sand-coloured ceramic tray, ivory linen, soft side light, slightly off-centre crop, shallow depth of field.',
      headline: 'Cleanse / Moisturise / Protect.',
      colorDirection: 'Ivory, sand, warm amber and charcoal.',
      alt: 'Three unbranded skincare bottles on a sand-coloured tray in soft morning light, labelled “Cleanse, moisturise, protect”.',
      imageRef:
        'feed-previews/beauty/b02-three-step-shelf.webp',
    },
    {
      id: 'B03',
      position: { row: 1, column: 3 },
      contentType: 'graphic-only',
      layout: 'ingredient',
      palette: 'ivory',
      purpose:
        'Ingredient literacy without a promise. Explains one commonly discussed cosmetic ingredient and makes its limits clear.',
      visualDirection:
        'Off-white fact-card layout with three short rows: “What it is”, “What it is not” and “Check first”. A fine droplet diagram and a small footnote. No efficacy claims.',
      headline: 'Niacinamide, in plain English.',
      items: [
        {
          label: 'What it is',
          detail:
            'A cosmetic ingredient used in many leave-on products.',
        },
        {
          label: 'What it is not',
          detail:
            'Not a treatment for a skin condition, or a replacement for a routine.',
        },
        {
          label: 'Check first',
          detail:
            'Patch test new products; ask a professional about persistent concerns.',
        },
      ],
      colorDirection: 'Ivory, dusty blue, charcoal and sand.',
      alt: 'Educational concept card stating that niacinamide is a cosmetic ingredient used in leave-on products, that it is not a treatment for a skin condition or a replacement for a routine, and that new products should be patch tested.',
    },
    {
      id: 'B04',
      position: { row: 2, column: 1 },
      contentType: 'original-photograph',
      layout: 'photo',
      palette: 'ivory',
      purpose:
        'Real skin and humanity. Counters the perfection of typical beauty feeds.',
      visualDirection:
        'Close crop of a cheek and hand applying serum. Visible pores and texture, no retouching, soft window light. No before-and-after framing.',
      headline: 'Real skin / no retouching.',
      colorDirection: 'Warm ivory, natural skin tones and sand.',
      alt: 'Close-up of real skin texture and a hand applying serum in soft daylight, with the caption “Real skin, no retouching”.',
      imageRef: 'feed-previews/beauty/b04-real-skin-serum.webp',
    },
    {
      id: 'B05',
      position: { row: 2, column: 2 },
      contentType: 'graphic-only',
      layout: 'quote',
      palette: 'butter',
      purpose:
        'Brand belief. Gives the grid an emotional centre and a memorable line.',
      visualDirection:
        'Large italic Fraunces quote on a butter field. Small “Clarity first” footnote. No product.',
      headline: 'Your skin is not a trend cycle.',
      footnote: 'Clarity first.',
      colorDirection: 'Butter, charcoal and a tiny dusty-blue detail.',
      alt: 'Typography-led concept post with the italic line “Your skin is not a trend cycle” on a butter-yellow background.',
    },
    {
      id: 'B06',
      position: { row: 2, column: 3 },
      contentType: 'graphic-only',
      layout: 'checklist',
      palette: 'ivory',
      purpose:
        'Saveable utility. Turns the philosophy into a clear, repeatable three-step routine.',
      visualDirection:
        'Three numbered rows with checkboxes and a small morning/evening marker. One action per row, generous spacing and a micro-footnote at the bottom.',
      headline: 'A routine you can repeat.',
      items: [
        {
          label: 'Cleanse',
          detail: 'Gently, morning and night.',
        },
        {
          label: 'Moisturise',
          detail: 'While skin is still slightly damp.',
        },
        {
          label: 'Protect',
          detail: 'SPF in the morning; follow the label.',
        },
      ],
      footnote:
        'A simple starting point, not a prescription. Patch test new products.',
      colorDirection: 'Ivory, dusty blue and charcoal.',
      alt: 'Saveable concept checklist titled “A routine you can repeat” with three numbered steps: cleanse gently, moisturise while skin is damp, and use SPF in the morning; a footnote says it is a starting point, not a prescription, and to patch test new products.',
    },
    {
      id: 'B07',
      position: { row: 3, column: 1 },
      contentType: 'original-photograph',
      layout: 'photo',
      palette: 'sand',
      purpose:
        'Texture and sensory detail. Shows what the product feels like, not what it promises.',
      visualDirection:
        'Macro cream swatch on glass or ceramic with a palette knife, water droplets and raking light. No packaging.',
      headline: 'What it feels like.',
      colorDirection: 'Ivory, sand, soft grey and charcoal.',
      alt: 'Macro photograph of a cream texture swatch on glass with water droplets and raking light, captioned “What it feels like”.',
      imageRef: 'feed-previews/beauty/b07-cream-texture.webp',
    },
    {
      id: 'B08',
      position: { row: 3, column: 2 },
      contentType: 'graphic-only',
      layout: 'myth',
      palette: 'blue',
      motif: 'split',
      purpose:
        'Myth versus method. Corrects overcomplicated routines without shaming the reader.',
      visualDirection:
        'Two-column editorial card: “The myth” and “The method”, one short line each, separated by a thin rule.',
      headline: 'More actives ≠ better.',
      items: [
        {
          label: 'The myth',
          detail: 'More actives, faster results.',
        },
        {
          label: 'The method',
          detail: 'Fewer steps, used consistently.',
        },
      ],
      colorDirection: 'Dusty-blue ground; ivory type; butter highlight.',
      alt: 'Concept myth-versus-method card reading “More actives does not mean better”, with a short explanation of a simpler approach.',
    },
    {
      id: 'B09',
      position: { row: 3, column: 3 },
      contentType: 'original-photograph',
      layout: 'photo',
      palette: 'sand',
      purpose:
        'Save/promo invitation. Gives the feed a practical ending without a hard sell.',
      visualDirection:
        'Overhead still life of three unbranded products, a folded shopping list and linen. Generous negative space for type.',
      headline: 'Save this for your first shop.',
      colorDirection: 'Sand, butter, charcoal and dusty blue.',
      alt: 'Overhead concept still life of three unbranded skincare products and a shopping list, with the text “Save this for your first shop”.',
      imageRef:
        'feed-previews/beauty/b09-first-shop-still-life.webp',
    },
  ],
}

const petFeed: FeedPreviewData = {
  slug: 'pet-brands',
  identity: 'Good Company',
  discipline: 'Pet Brands',
  kicker: 'Concept feed / nine tiles',
  summary:
    'A warm community scrapbook built around recognition, low-effort participation and care content that never plays vet.',
  disclaimer:
    'The recurring terrier and tabby are fictional concept animals, and care tiles are general preparation only.',
  gridRhythm:
    'Recognition → community → care → participation → belief → reality → care → behind the brand → invitation.',
  productionNote: '5 future original photographs · 4 typographic tiles',
  footerNote:
    'The recurring terrier and tabby are fictional concept animals. No personal pets, client animals, usernames or engagement figures appear.',
  tiles: [
    {
      id: 'P01',
      position: { row: 1, column: 1 },
      contentType: 'original-photograph',
      layout: 'photo',
      palette: 'butter',
      purpose:
        'Recognition hook. Opens with a universal pet-parent moment.',
      visualDirection:
        'Low-angle view of the recurring scruffy terrier staring at a closed door, blurred leash in the foreground, warm afternoon light and slight motion blur.',
      headline: 'You said ‘walk’ three minutes ago.',
      colorDirection: 'Butter, charcoal and warm photo tones.',
      alt: 'Concept pet post showing a scruffy terrier staring at a closed door with a blurred leash, overlaid with “You said walk three minutes ago”.',
      imageRef: 'feed-previews/pet/p01-walk-stare.webp',
    },
    {
      id: 'P02',
      position: { row: 1, column: 2 },
      contentType: 'original-photograph',
      layout: 'photo',
      palette: 'ivory',
      purpose:
        'Community spotlight. Establishes a recurring stage for the audience’s pets.',
      visualDirection:
        'Eye-level portrait of the recurring terrier in warm window light with a lived-in home background. Small tag: “Community spotlight / 01”. No name or handle.',
      tag: 'Community spotlight / 01',
      colorDirection:
        'Warm ivory, sand, charcoal and a butter tag.',
      alt: 'Concept community-spotlight portrait of a scruffy terrier in warm window light, labelled “Community spotlight 01”.',
      imageRef: 'feed-previews/pet/p02-community-spotlight.webp',
    },
    {
      id: 'P03',
      position: { row: 1, column: 3 },
      contentType: 'graphic-only',
      layout: 'checklist',
      palette: 'butter',
      motif: 'paw',
      purpose:
        'Care without panic. Makes preparation feel manageable and concrete.',
      visualDirection:
        'Six numbered line icons arranged in a clean 2×3 grid: carrier or harness, collar or harness with ID, water and bowl, records and questions, comfort blanket and a small treat. Headline and count match.',
      headline: 'The pet-parent starter pack.',
      supporting: 'Six small things for the next first.',
      items: [
        { label: 'Carrier or harness', shortLabel: 'Carrier' },
        {
          label: 'Collar or harness with ID',
          shortLabel: 'ID',
        },
        { label: 'Water and bowl', shortLabel: 'Water' },
        { label: 'Records and questions', shortLabel: 'Records' },
        { label: 'Comfort blanket', shortLabel: 'Blanket' },
        { label: 'Small treat', shortLabel: 'Treat' },
      ],
      colorDirection: 'Butter, ivory, dusty blue and charcoal.',
      alt: 'Concept checklist titled “The pet-parent starter pack” with six numbered items: carrier or harness, collar or harness with ID, water and bowl, records and questions, comfort blanket and a small treat.',
    },
    {
      id: 'P04',
      position: { row: 2, column: 1 },
      contentType: 'original-photograph',
      layout: 'photo',
      palette: 'sand',
      purpose:
        'Participation prompt. Gives the community a clear role and a reason to return.',
      visualDirection:
        'The recurring tabby cat mid-exit from a room, motion blur, doorway and candid framing. Type sits in the negative space.',
      headline: 'Show us your pet’s most dramatic exit.',
      colorDirection: 'Sand, charcoal and warm photo tones.',
      alt: 'Concept photo of a tabby cat making a dramatic exit through a doorway, with the prompt “Show us your pet’s most dramatic exit”.',
      imageRef: 'feed-previews/pet/p04-dramatic-exit.webp',
    },
    {
      id: 'P05',
      position: { row: 2, column: 2 },
      contentType: 'graphic-only',
      layout: 'quote',
      palette: 'butter',
      purpose:
        'Brand belief. Reframes “bad” behaviour with warmth and recognition.',
      visualDirection:
        'Large italic Fraunces on butter. Small “Good company” underline or footnote. No photo.',
      headline: 'Your pet is not naughty. They are a character.',
      footnote: 'Good company.',
      colorDirection: 'Butter, charcoal and a dusty-blue accent.',
      alt: 'Typography-led concept post with the line “Your pet is not naughty, they are a character” on butter yellow.',
    },
    {
      id: 'P06',
      position: { row: 2, column: 3 },
      contentType: 'original-photograph',
      layout: 'photo',
      palette: 'ivory',
      purpose:
        'Pet-parent reality. Finds humour in ordinary domestic chaos.',
      visualDirection:
        'The recurring terrier on a home desk during a video call, paw on the keyboard, cropped human hands and no face. Warm and slightly messy.',
      headline: 'The 9am meeting has a new attendee.',
      colorDirection: 'Warm ivory, sand and charcoal.',
      alt: 'Concept lifestyle photo of a scruffy terrier on a desk during a video call, with a paw on the keyboard and the caption “The 9am meeting has a new attendee”.',
      imageRef: 'feed-previews/pet/p06-meeting-attendee.webp',
    },
    {
      id: 'P07',
      position: { row: 3, column: 1 },
      contentType: 'graphic-only',
      layout: 'checklist',
      palette: 'blue',
      motif: 'steps',
      purpose:
        'General preparation for a vet visit — practical, calm and explicitly not veterinary advice.',
      visualDirection:
        'Dusty-blue field with three numbered prompts and simple line icons: a notebook, a folder or records and a covered carrier. Generous spacing; no diagnosis, medication or treatment content.',
      headline: 'A calmer vet visit.',
      items: [
        { label: 'Write down your questions.' },
        { label: 'Bring records and a comfort item.' },
        { label: 'Keep the carrier covered and calm.' },
      ],
      footnote:
        'General preparation only — follow your vet’s advice for your pet.',
      colorDirection: 'Dusty blue, ivory and charcoal.',
      alt: 'Concept preparation checklist titled “A calmer vet visit” with three general prompts: write down questions, bring records and a comfort item, and keep the carrier calm; a note says to follow the vet’s advice for your pet.',
    },
    {
      id: 'P08',
      position: { row: 3, column: 2 },
      contentType: 'original-photograph',
      layout: 'photo',
      palette: 'sand',
      purpose:
        'Behind the brand. Humanises the feed without pretending a product range is final.',
      visualDirection:
        'Studio floor scene with the recurring tabby under a desk, sample boxes and paper notes in warm light. Candid and slightly imperfect.',
      headline: 'The team, approximately.',
      colorDirection:
        'Sand, ivory, warm photo tones and charcoal.',
      alt: 'Concept behind-the-scenes photo of a tabby cat resting under a studio desk with paper notes and warm afternoon light.',
      imageRef: 'feed-previews/pet/p08-team-under-desk.webp',
    },
    {
      id: 'P09',
      position: { row: 3, column: 3 },
      contentType: 'graphic-only',
      layout: 'prompt',
      palette: 'butter',
      motif: 'arrow',
      purpose:
        'Community CTA. Closes with an invitation rather than a sell.',
      visualDirection:
        'Butter and ivory typographic card with a small arrow and “Concept feed / 9 posts”. No fake comments or usernames.',
      headline: 'Tag the pet parent who lives this daily.',
      tag: 'Concept feed / 9 posts',
      colorDirection: 'Butter, charcoal and dusty blue.',
      alt: 'Typography-led community prompt reading “Tag the pet parent who lives this daily” on a butter-yellow background.',
    },
  ],
}

const travelFeed: FeedPreviewData = {
  slug: 'travel',
  identity: 'Field Notes',
  discipline: 'Travel',
  kicker: 'Concept feed / nine tiles',
  summary:
    'A slow Lisbon field journal that pairs cinematic place stories with saveable, clearly illustrative route notes.',
  disclaimer:
    'Routes, timings and practical notes are illustrative; verify current transport, opening hours and access with operators.',
  gridRhythm:
    'Place → route → local rhythm → philosophy → itinerary → practical detail → slow moment → comparison → save.',
  productionNote: '4 future original photographs · 5 typographic tiles',
  footerNote:
    'All route and itinerary material is illustrative concept content, not verified real-world guidance.',
  tiles: [
    {
      id: 'T01',
      position: { row: 1, column: 1 },
      contentType: 'original-photograph',
      layout: 'photo',
      palette: 'blue',
      purpose:
        'Destination opener. Establishes beauty with a specific, less postcard-like Lisbon view.',
      visualDirection:
        'Wide sunrise view from Miradouro da Senhora do Monte, looking across Graça and Alfama rooftops toward the Tagus. Soft haze, 35mm film feel, no tram or crowded terrace.',
      headline: 'See the place, not just the postcard.',
      colorDirection: 'Dusty blue, ivory and warm stone.',
      alt: 'Cinematic concept photo from Miradouro da Senhora do Monte at sunrise, looking across Alfama rooftops toward the Tagus, overlaid with “See the place, not just the postcard”.',
      imageRef:
        'feed-previews/travel/t01-senhora-do-monte.webp',
    },
    {
      id: 'T02',
      position: { row: 1, column: 2 },
      contentType: 'graphic-only',
      layout: 'route',
      palette: 'ivory',
      motif: 'route',
      purpose:
        'Short-route utility. Shows the first 48 hours of the same route expanded in T05.',
      visualDirection:
        'Folded map graphic with one route line and two day markers: Day 1 Senhora do Monte → Alfama → Ribeira das Naus; Day 2 Príncipe Real → Estrela. No exact times. Visible note: “Illustrative route — not live guidance. Check current transport, hours and access.”',
      headline: '48 hours, without the checklist.',
      supporting:
        'The first two days: Graça → Alfama → the river → Príncipe Real → Estrela.',
      items: [
        {
          label: 'Day 1',
          detail:
            'Senhora do Monte → Alfama → Ribeira das Naus.',
        },
        {
          label: 'Day 2',
          detail: 'Príncipe Real → Estrela.',
        },
      ],
      footnote:
        'Illustrative route — not live guidance. Check current transport, hours and access.',
      colorDirection: 'Ivory, dusty blue and sand.',
      alt: 'Concept map graphic showing an illustrative first-48-hours Lisbon route from Senhora do Monte through Alfama and Ribeira das Naus to Príncipe Real and Estrela, with a note that it is not live guidance.',
    },
    {
      id: 'T03',
      position: { row: 1, column: 3 },
      contentType: 'original-photograph',
      layout: 'photo',
      palette: 'sand',
      purpose:
        'Local rhythm. Shows the place through ordinary market detail rather than spectacle.',
      visualDirection:
        'Close crop at Feira da Ladra in Alfama: tiled façade, hands sorting vintage objects, no identifiable faces. Natural light, no staged poses. Small note: “Check market days.”',
      headline: 'Local rhythm / Feira da Ladra.',
      supporting: 'Check market days.',
      colorDirection: 'Warm ivory, stone and dusty blue.',
      alt: 'Concept travel photo of the Feira da Ladra market in Alfama, with a tiled façade and hands sorting vintage objects, captioned “Local rhythm, Feira da Ladra”.',
      imageRef: 'feed-previews/travel/t03-feira-da-ladra.webp',
    },
    {
      id: 'T04',
      position: { row: 2, column: 1 },
      contentType: 'graphic-only',
      layout: 'quote',
      palette: 'ivory',
      motif: 'route',
      purpose:
        'Philosophy anchor. Slows the pace and gives the grid a memorable belief.',
      visualDirection:
        'Ivory type card with a small train-ticket line or route mark. Generous whitespace.',
      headline: 'A slower itinerary, a better trip.',
      colorDirection: 'Ivory, charcoal and dusty blue.',
      alt: 'Typography-led concept post reading “A slower itinerary, a better trip” with a small route-line detail.',
    },
    {
      id: 'T05',
      position: { row: 2, column: 2 },
      contentType: 'graphic-only',
      layout: 'itinerary',
      palette: 'blue',
      motif: 'route',
      purpose:
        'Core itinerary utility. Gives the feed its saveable centrepiece and expands T02 coherently.',
      visualDirection:
        'Three day blocks using the same route: Day 1 Senhora do Monte / Alfama / Ribeira das Naus; Day 2 Príncipe Real / Estrela; Day 3 Belém / train / unplanned afternoon. Dayparts only — morning, afternoon, evening — with no exact times. Visible note: “Illustrative concept itinerary — verify current details before travelling.”',
      headline:
        'The three-day itinerary you can actually follow.',
      supporting:
        'The same route, plus one slower day in Belém.',
      items: [
        {
          label: 'Day 1',
          detail:
            'Morning Senhora do Monte · afternoon Alfama · evening Ribeira das Naus.',
        },
        {
          label: 'Day 2',
          detail:
            'Morning Príncipe Real · afternoon Estrela · evening unplanned.',
        },
        {
          label: 'Day 3',
          detail:
            'Morning Belém by train · unplanned afternoon · slow return.',
        },
      ],
      footnote:
        'Illustrative concept itinerary — verify current details before travelling.',
      colorDirection: 'Dusty blue, ivory and butter.',
      alt: 'Concept three-day Lisbon itinerary graphic using the same route as the 48-hour plan, adding a third day in Belém by train; it uses dayparts instead of exact times and notes that current details should be verified.',
    },
    {
      id: 'T06',
      position: { row: 2, column: 3 },
      contentType: 'original-photograph',
      layout: 'photo',
      palette: 'ivory',
      purpose:
        'Practical check. Makes the unglamorous part of the route useful without inventing facts.',
      visualDirection:
        'Train window toward Belém, a blank paper ticket or timetable, walking shoes. Small checklist overlay; no readable times, prices or accessibility guarantees.',
      headline:
        'The practical bit: route / ticket / access / hours.',
      supporting: 'Verify before you go.',
      colorDirection: 'Muted blue, sand and ivory.',
      alt: 'Concept photo of a train window toward Belém with a blank paper ticket and walking shoes, overlaid with “The practical bit: route, ticket, access, hours — verify before you go”.',
      imageRef:
        'feed-previews/travel/t06-belem-train-window.webp',
    },
    {
      id: 'T07',
      position: { row: 3, column: 1 },
      contentType: 'original-photograph',
      layout: 'photo',
      palette: 'sand',
      purpose:
        'Slow moment. Restores beauty after the practical information and ties back to the Graça start.',
      visualDirection:
        'Café table in Graça after the miradouro: coffee, a local pastry, an open notebook and morning light. Hands only, no influencer pose.',
      headline: 'Leave room for the unplanned.',
      colorDirection: 'Warm ivory, stone and sea blue.',
      alt: 'Concept travel photo of a café table in Graça with coffee, a pastry and an open notebook in morning light, captioned “Leave room for the unplanned”.',
      imageRef: 'feed-previews/travel/t07-graca-cafe-table.webp',
    },
    {
      id: 'T08',
      position: { row: 3, column: 2 },
      contentType: 'graphic-only',
      layout: 'comparison',
      palette: 'ivory',
      motif: 'split',
      purpose:
        'Personal relevance. Lets different travellers see themselves in the guide without price, timing or access claims.',
      visualDirection:
        'Three-column comparison graphic: “Slower / local” — one neighbourhood, walk, linger; “Comfortable” — two neighbourhoods, one booked meal, one taxi leg; “Short break” — one anchor sight, one unplanned afternoon. Footer: “Costs, opening hours and access vary — check current details with operators.”',
      headline: 'One place, three ways.',
      items: [
        {
          label: 'Slower / local',
          detail: 'One neighbourhood, walk, linger.',
        },
        {
          label: 'Comfortable',
          detail:
            'Two neighbourhoods, one booked meal, one taxi leg.',
        },
        {
          label: 'Short break',
          detail: 'One anchor sight, one unplanned afternoon.',
        },
      ],
      footnote:
        'Costs, opening hours and access vary — check current details with operators.',
      colorDirection: 'Ivory, dusty blue and sand.',
      alt: 'Concept comparison graphic titled “One place, three ways” comparing slower, comfortable and short-break travel styles by pace and scope, with a note that costs, hours and access should be checked.',
    },
    {
      id: 'T09',
      position: { row: 3, column: 3 },
      contentType: 'graphic-only',
      layout: 'prompt',
      palette: 'blue',
      motif: 'route',
      purpose:
        'Save/CTA. Turns inspiration into a next step.',
      visualDirection:
        'Dusty-blue card with a folded route line and a small “save this” arrow. No fake booking UI.',
      headline: 'Save the route. Leave room for a wrong turn.',
      tag: 'Field note / 09',
      colorDirection: 'Dusty blue, ivory and butter.',
      alt: 'Typography-led concept save prompt reading “Save the route, leave room for a wrong turn” with a simple route line.',
    },
  ],
}

const feedPreviews: Record<FeedSlug, FeedPreviewData> = {
  'beauty-skincare': beautyFeed,
  'pet-brands': petFeed,
  travel: travelFeed,
}

const feedSlugs = new Set<string>(Object.keys(feedPreviews))

export function getFeedPreview(slug: string) {
  return feedSlugs.has(slug)
    ? feedPreviews[slug as FeedSlug]
    : undefined
}
