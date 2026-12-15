# Content Club portfolio integration — review

Prepared on 15 December 2026 against portfolio commit `0d0af0d239c2f832baa7cbb2c0d2086abbf5c80e`. The owner approved the visual design and authorized publication. Final lint, explicit TypeScript checking, production build, markup, asset and simulated interaction checks passed. Remote main was inspected through the connected GitHub service and still matched the base commit. Shell Git access failed with a DNS resolution error, so publication and deployment verification remain pending.

## Implementation

- Content Club is project 01 and the featured card. StickyNotes, Archive Library and Miwa remain in their existing relative order, numbered 02–04, with their original copy, screenshots, status and links.
- The supplied tagline, category, description, stack and Live — v1.0.0 status are shown. Live Demo and GitHub open in new tabs with descriptive accessible names and `noopener noreferrer`.
- The existing Fraunces/Manrope typography, colour tokens, section order, navigation, global animation code and existing project media remain intact. No dependencies were added or changed.
- The dashboard is the initial, eagerly loaded cover. Four captioned thumbnail buttons select the active screenshot. Other images use lazy loading, and the full-size image is mounted only when the viewer opens.
- Images retain their proportions. The large viewer presents the retina capture at its original CSS scale (1454px wide) inside a scrollable region, so application text can be read on smaller screens.
- Thumbnail buttons support Tab, standard button activation, Left/Right with wraparound, and Home/End. The selected button has an accessible pressed state. Captions announce selection changes politely.
- The viewer uses a native modal dialog with an accessible title and instructions, a focused Close button, Previous/Next controls, arrow navigation, Escape cancellation, body-scroll restoration and return to the opening button. Focusing the image region allows native keyboard scrolling without changing screenshots. Reduced-motion and forced-colour rules are included.

## Screenshot provenance and processing

All four originals were located and visually inspected. No generated artwork, replacement interface, browser mockup, fabricated content or retouching was used. The campaign and account images retain their original empty states.

| Original filename | View | SHA-256 |
| --- | --- | --- |
| Screenshot 2026-12-15 at 1.12.35 PM.png | Dashboard | `9fed34dfcc5e18731cfdd0ba9766058bae4d81bc6559246ce806aea9e9d05c69` |
| Screenshot 2026-12-15 at 1.12.42 PM.png | Content Library | `6a48e3db9c12fa92d8d5d45c752d7501500b84c14cb51d87f28579bc85765288` |
| Screenshot 2026-12-15 at 1.12.49 PM.png | Campaigns | `0a9d882d4687a3a2801ea14c8d59745b4420d91e359741dacf782d1a9aa82503` |
| Screenshot 2026-12-15 at 1.12.55 PM.png | Social Accounts | `e27b9f6a6bed758f80c62ff80356755dee9e69e08ad4978258a38e47a9e86266` |

The original filenames use a narrow no-break space before PM. Originals are 2940 × 1912 pixels. Each uses the same rectangular crop: top-left `(16, 98)`, width `2908`, height `1614`, in original image pixels. This excludes the menu bar, dock, wallpaper, browser border and rounded window corners, trimming only blank page margins around the captured application content. Content outside the original captured viewport is not reconstructed.

Derivatives are stored in `public/things-built/content-club/`, with stems `dashboard`, `library`, `campaigns` and `accounts`:

- `-320`: 320 × 178 thumbnail.
- `-640`: 640 × 355 responsive preview.
- `-1280`: 1280 × 710 responsive preview and default JPEG source.
- `-1920`: 1920 × 1066 responsive preview.
- `-full`: 2908 × 1614 detail image.

Each size has a lossless WebP and a JPEG fallback, for 40 files. Native macOS CoreGraphics/ImageIO performed cropping, sRGB conversion and resizing; JPEG quality was 0.94. The locally installed Playwright WebP codec encoded lossless WebP during preparation only; it is not an application dependency. All 20 WebP outputs were decoded and compared byte-for-byte to the corresponding prepared RGBA pixels, including dimension checks. Originals were left untouched.

The four full-size WebP images total 294,590 bytes, compared with 5,623,427 bytes for the four originals. Responsive variants and fallbacks total 3,627,229 bytes on disk; they are alternative sources, not all downloaded on initial load. The full-size images are requested on demand.

## Verification completed

| Check | Result |
| --- | --- |
| Lint | Passed, no diagnostics |
| Production build | Passed TypeScript and Vite; existing static case-study routes and 404 generation retained |
| Diff whitespace | Passed |
| Existing portfolio | Original tracked files unchanged; all tracked review files outside the three intended modifications match the original byte-for-byte |
| Existing projects | Deep comparison passed for all three original project entries, excluding their updated index values |
| Rendered markup | Passed four-project order, featured Content Club, supplied copy, secure new-tab links, one eager cover, nine lazy images, and four labelled thumbnail buttons with one selected |
| Assets | All 44 data references resolve in both source and production output; all 20 WebP variants passed lossless round-trip comparison |
| Image inspection | All four optimized views inspected for orientation, crop, proportions and faithful content |
| Responsive rules | Static checks passed: desktop text/media columns, one column at 900px and below, two-column thumbnails at 640px and below, and independent full-size image scrolling |
| Keyboard handlers | Simulation passed thumbnail clicks, arrow wraparound, Home/End, selection/focus changes, modal opening, Previous/Next, arrow controls, image-scrolling passthrough, scroll reset, cancellation, closing, body-scroll restoration and opener focus |

## Browser verification still required

The sandbox rejected local HTTP binding with EPERM, including the final publication attempt. A disposable headless Chrome retry also exited before test execution. No personal browser profile or stored browser data was accessed. The owner approved the visual design; there is still no completed automated rendered desktop/mobile or native keyboard test in this environment.

The handler simulation uses stubbed React hooks and DOM methods; it does not establish native modal focus trapping, browser-generated Enter/Space activation, actual accessibility-tree announcements, layout, contrast rendering, image network scheduling, touch interaction or absence of browser console errors.

Before the manual push, preview this checkout and complete the remaining checks; stop if a functional issue is found:

1. Desktop at 1440px and 1024px: card hierarchy, screenshot proportions, caption wrapping, no horizontal page overflow and preserved existing sections/animations.
2. Tablet/mobile at 900px, 768px, 640px, 390px and 320px, plus 200% zoom: stacked featured content, usable controls, wrapped links, two-column small-screen thumbnails and scrolling confined to the viewer image.
3. Tab/Shift+Tab and Enter/Space through links and gallery; arrow/Home/End selection; modal focus containment; scrolling with keyboard/touch; Escape/Close restoration.
4. Reduced motion, forced colours and a screen reader: focus visibility, selected-state announcement, image descriptions and modal title.
5. Network and console: dashboard loads without lazy deferral, other sources remain lazy/on demand, correct WebP or JPEG selection, no missing assets or runtime errors, and both external links open correctly in new tabs.

Run `npm run dev -- --host localhost --port 5180 --strictPort` from the review checkout for browser inspection. Once the remaining browser checks pass, fetch the latest remote main and require a fast-forward-safe update before pushing. Never force-push or overwrite unrelated changes. The existing Pages workflow deploys automatically when main is pushed; deployment success and a smoke test of the live site must be confirmed afterward.
