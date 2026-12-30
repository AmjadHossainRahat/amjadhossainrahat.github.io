# Production assets

| Asset | Origin and treatment |
| --- | --- |
| `src/assets/knife.webp` | Existing owner-published `swiss-army-knife.webp`, 160,802 bytes. Same unbranded cutout. Astro serves responsive WebP variants, with “Open red folding multitool” as alt text. |
| `src/assets/landscape.webp` | Built-in ImageGen, generated expressly for this portfolio. 1200px optimized WebP source with responsive AVIF/WebP derivatives. Decorative backdrop. |
| `public/portfolio-preview.jpg` | Composite of the portfolio landscape and existing knife cutout, 1200 × 630 JPEG. Open Graph and Twitter reference this asset. |
| `public/social-preview.png`, `public/favicon.ico` and other legacy assets | Existing owner-published files retained for old URLs. |
| Inter, Source Serif 4, IBM Plex Mono | Fontsource packages with SIL Open Font License 1.1. Only Latin WOFF2 faces in use. License notices distributed in `dist/licenses/`. |
| Lucide icons | Lucide ISC license. Inline decorative SVGs. License notice distributed in `dist/licenses/`. |
| GSAP and ScrollTrigger | GSAP Standard “no charge” license, linked in distributed source headers. Loaded on desktop Home with motion enabled. |
| Migration illustration | Original SVG based on the previously published description. Conceptual legacy-to-distributed migration only. |

ImageGen prompt: “Photorealistic natural background asset for an editorial engineering portfolio hero. Landscape 3:2 composition. Layers of rugged alpine mountain silhouettes and moss-green wooded valleys, atmospheric gray-green haze, pale warm ivory late-afternoon sky, grounded tactile mossy stone outcrop occupying the lower right foreground with room for a separate product cutout to be placed above it in the web layout. Refined muted army olive / warm ivory color grade. Natural depth of field. No text, no design interface, no people, no knife or other objects, no logos, no watermark.”

The approved PNGs are design references and are excluded from the build. No separate mechanical knife layers were available. The open-tool image stays intact throughout the scroll animation.
