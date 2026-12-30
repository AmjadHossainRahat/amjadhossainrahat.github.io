# Design system — The Olive Architect

Status: approved visual direction; responsive sizing and details are adaptable implementation defaults.

## Reference hierarchy

1. [Approved homepage PNG](design-references/homepage-approved.png) is the target for composition, atmosphere, hierarchy and signature imagery.
2. [Motion reference PNG](design-references/motion-approved.png) illustrates transition intent; see [motion design](motion-design.md) for detailed behavior.
3. This specification governs responsive, functional and accessible adaptation. The underlying current portfolio is authoritative for facts; mockup wording, dates, diagrams and outcomes are illustrative until verified.

Recreate the design as real responsive HTML, CSS, optimized assets and accessible interactions — never as a single screenshot. Preserve landscape atmosphere, red multitool, green/ivory contrast, refined serif typography, precise thin-line iconography, architectural diagrams and editorial rhythm. Use warm, tactile tones without military insignia, camouflage, tactical style, generic neon gradients or excessive SaaS card chrome.

## Palette and typography

Initial approved tokens (semantic aliases should map to theme variants).

| Token | Light theme | Dark theme (proposed defaults) | Use |
|---|---|---|---|
| brand primary | #35452C | #A6B79A | Links, primary actions, section accents |
| dark olive | #20291D | #20291D | Deep olive panels/background |
| secondary | #78866B | #78866B | Secondary decoration/diagrams, contrast-check |
| page surface | #F5F3EB | #20291D | Main backdrop |
| raised surface | #FFFCF5 | #2B3726 | Cards and disclosures |
| text primary | #242824 | #F5F3EB | Body and headings |
| text muted | #4F5949 | #C1C9BA | Secondary copy |
| border | #C6CBBE | #56644E | Dividers and card boundaries |
| accent brass | #B39A65 | #D5BD83 | Connector/milestone/detail, not low-contrast text |
| signature red | #B82025 | #B82025 | Knife illustration only, except semantic errors if independently needed |

Light mode should visually emphasize warm ivory surfaces (~60%), Army Green (~30%) and restrained accents (~10%); treat this as a design heuristic, not a pixel quota. Dark mode should preserve visual contrast and use dark olive rather than simply invert the page. Distinguish focus, hover, selected, disabled, error, success and visited states without relying on color alone. Check WCAG contrast for actual foreground/background combinations (4.5:1 normal, 3:1 large text and relevant UI indicators). Dark variants, exact brass shades and numerical dimensions are proposed defaults; correct any failing combinations and document intentional deviations.

- Heading: Source Serif 4, confident editorial serif. Hero optionally has italic emphasis on the Swiss Army Knife phrase within a green highlight with valid contrast and sufficient padding.
- Body/navigation: Inter, generous line height (~1.5–1.65), base 16px.
- Technical labels/diagrams: IBM Plex Mono selectively, not for lengthy body text.
- Use self-hosted WOFF2 with proper license records, restrained weights/subsets and fallback stacks. Use `font-display: swap` and tune fallbacks to minimize CLS.
- Responsive fluid type via clamp: hero approximately 34–64px, section 26–40px, subheading 20–26px; use actual reference proportions and fit long headings without overflow. Avoid tiny annotations. Use readable line lengths (~60–75 characters).

## Layout and responsive rules

- Max main content width 1440px; center wide layouts. Use a 12-column grid on desktop with content-driven responsive grids on smaller screens.
- 4px spacing scale (4, 8, 12, 16, 24, 32, 48, 64, 80, 96); card radius ~4–12px. Fine 1px borders and conservative shadows.
- Working breakpoints: 480, 768, 1024, 1280, 1440px, adjust to real content, not device sniffing.
- Desktop hero: copy/CTAs/stats left; realistic multitool anchored to mossy rock against atmospheric layered mountain landscape right. Fine antique brass connector lines join tool-tip and HTML callout labels. Preserve contrast with gradient/neutral scrim. Do not obscure copy with art. Let hero breathe rather than size to forced full-screen viewport.
- Tablet: allow fewer grid columns; hero may stack when labels would overlap; no tiny squeezed desktop mockup.
- Mobile: copy and CTAs first, then a responsive signature artwork and capability buttons/list below; no forced 7 overlapping callout chips; no horizontal scroll. Two- or one-column visitor cards, vertical case-study comparison and timeline. Use safe touch targets (prefer 44x44 CSS px) and comfortable side padding.
- Ultrawide: cap text/content widths, extend ambient backgrounds without stretching the knife.
- Do not hide essential sections for mobile; resize images and simplify decorative connectors.
- At 200% zoom and narrow reflow, content must stay legible and navigable. Avoid unbreakable fixed heights.

## Homepage composition — implement in this order

1. **Header:** dark olive bar with AH. wordmark + Amjad Hossain, Home/Work/Thinking/Journey/Writing/About, theme toggle, contact CTA. Sticky header with accessible active navigation. Mockup shows search; implement a real accessible static search only if useful/approved (otherwise omit icon), not an inert button. Mobile menu with escape, close after selection, keyboard and focus handling.
2. **Hero:** approved positioning line; headline “An engineering Swiss Army Knife for complex challenges.” with selective green emphasis. Copy based on verified profile. Explore My Work and See How I Think link to real routes or anchors. Signature scene with seven capability links. Stats row: years, engineers led, domain breadth, focus; render only verified figures (13+, 15+ are examples already shown in mockup, confirm against source).
3. **What brings you here?** Four purposeful navigation cards: hiring, CTO/engineering leader, business problem, software engineer. Visual distinction for hovered/selected/focused item; clicking a card navigates to appropriate entry point, or a real accessible contextual group if implemented. Default highlighted “I'm hiring” can be a visual priority, not an assumed user selection. Each card has meaningful copy and clear destination.
4. **Featured case study:** full-width olive panel on a subtle topographic pattern. Heading and problem statement, Before → After comparison, verified impact, CTA to detail and index. Reuse a real selected project; do not reproduce the generic sample diagram as factual. On mobile keep readable side-by-side if space permits; otherwise vertically stack and label.
5. **My engineering journey:** warm ivory transition, overview text and four-stage progression. The Builder, The System Thinker, The Engineering Leader, The Modernization Architect are narrative labels, not official job titles; programmatically accessible milestones, dates verified before rendering. Include link to full career chronology.
6. **Further sections** as actual content justifies: selected expertise or insights, writing highlights and contact/footer. Maintain visual rhythm and avoid redundant sections. Footer offers verified contact, writing and résumé links; not a giant duplicate navigation wall.

## Signature Swiss Army Knife

Use a realistic, original or authorized visual illustrating a red folding multitool, matching the reference silhouette and scenic composition. Commission/generate/preserve licensed art: separate handle, tool layers and backdrop if mechanical motion is feasible; keep the finished open knife as static fallback. A generic original multitool with no third-party logo is acceptable and preferred to copying a trademarked product photograph. Do not imply affiliation or endorsement. Record provenance in asset inventory.

Map seven accessible capability targets to actual authoritative destinations:

| Capability | Link target |
|---|---|
| Problem solving | Relevant case studies |
| Team leadership | Thinking/leadership or Journey |
| Security & reliability | Related approved case study / thinking content |
| System design & architecture | Work / architecture case studies |
| AI-assisted engineering | Thinking / AI engineering |
| Modernization & scale | Modernization case studies |
| Delivery & execution | Relevant experience and Work |

A decorative knife illustration can have empty alt text if nearby captions convey the same meaning, otherwise use a succinct descriptive alt. Text labels/buttons/links remain HTML, not raster text. Keyboard focus and touch reveal the same details as pointer hover, and normal links always work without JS. Connectors can be decorative SVG with `aria-hidden`; map coordinates relative to the image and provide fallback list on narrow viewports. Avoid overlay buttons that intersect or go offscreen.

## Components and states

Build reusable Header, ThemeSwitcher, Navigation, SectionHeading, ButtonLink, CapabilityMap, IntentCard, FactStrip, CaseStudyCard, ArchitectureComparison, Timeline, ArticlePreview and Footer. Build each from semantic elements + tokens, with meaningful focus-visible states. Use links for navigation and buttons for actions. Cards with multiple actions should avoid invalid nested interactive elements. Use Lucide line icons at consistent sizes; decorative icons hidden from assistive tech. Avoid icon-only controls without labels.

Theme supports light/dark/system, initialized without obvious flash, persisted locally if available, respecting OS change when system mode is active. Both themes must work without animation. Supply appropriate metadata theme-color where applicable and test forced colors/high contrast where practical.

## Visual QA

Compare screenshots of production-built Home at 1440x900, 1280x800, 768x1024 and 390x844, plus 320px and ultrawide overflow tests, in both themes. Compare against reference composition (not pixel equality to AI-generated text). Check actual image cropping, headline wrapping, callout positions, card alignment, icons, spacing, contrast, legibility, theme switching and focus states. Capture representative before/after screenshots for the single final report. Test real touch/keyboard; mobile Safari where possible. Verify the signature art and visual hierarchy clearly match the approved direction while accommodating truthful content and accessibility; disclose any fallback in the final report.
