# Motion design — Precision and continuity

Status: approved direction. Durations, offsets and budgets below are recommended implementation defaults; tune after profiling, accessibility and design review.

Reference: [scrolling/navigation concept](design-references/motion-approved.png). See [design system](design-system.md) for homepage composition. The signature effects are (1) continuous engineering thread, (2) animated architecture diagrams and (3) shared-element page transitions; sequential knife unfolding is an additional hero signature.

## Motion tokens

Centralize animation constants as CSS custom properties or typed GSAP config; keep common conceptual tokens synchronized.

| Token | Default |
|---|---|
| instant | 0ms (reduced motion) |
| micro | 150–200ms |
| UI transition | 250ms |
| route transition | 300–350ms |
| reveal | 450–650ms |
| narrative | 800–1000ms |
| stagger | 100–150ms |
| small displacement | 6–12px |
| reveal displacement | 12–24px |
| easing | ease-out, e.g. cubic-bezier(.2,.8,.2,1) |

Prefer transform and opacity, avoid frame-by-frame layout reads/writes, expensive filters and giant repaint areas. No scroll hijacking, autoplay sound, strobing, custom cursors or forced loading screens. Animations enhance content; they never gate it.

## Effect specifications

| Area | Trigger / behavior | Target and fallback |
|---|---|---|
| Hero typography | First navigation to Home, gentle stagger, no delayed headline visibility before initial paint | 600–900ms total; readable static headline instantly if JS absent/reduced |
| Knife opens | After first paint; pivot each separately layered tool in approved order, then draw labels/connectors | ~1.5–2s total capped; if suitable layers/pivots unavailable, use static open art + subtle callout reveals; never fake crude mechanical rotation |
| Knife scroll exit | Small reversible zoom/translation or tool fold when independently layered, as hero leaves viewport | Bound to hero scroll, no layout change; keep target links stable and usable, never obscure interactive content |
| Stats | Once on intersection if numeric | ~800ms; real final number remains readable in static HTML, no live-region count announcements; skip for nonnumeric stats |
| Visitor cards | On intersection/hover/focus | 100–150ms stagger, subtle lift/elevation 150–200ms; keyboard/touch equivalent |
| Capability labels | Hover/focus/open, highlight corresponding connector | 300–500ms; accessible description/link always available |
| Featured case study | Subtle panel reveal with architecture Before → After progressive connector draw | 600–1000ms; diagram and relationship remain available statically |
| Career timeline | Native scroll progress draws line to milestones as they enter viewport | Scroll-linked; all dates/content present, timeline complete with reduced motion |
| Header | Compact subtly on scroll down, expand on up while preserving target size | ~200ms; no disappearing focused header or shifting content |
| Background | Restrained landscape/contour parallax within bounded section | Desktop fine pointer only if performant; static on mobile/reduced motion |
| Images | Optional clipping/soft reveal, only below fold | ~450–600ms; avoid LCP delay or layout movement |
| Footer | Mild contour reveal on entry | No infinite animation; fixed backdrop as fallback |
| Theme toggle | CSS color transition; optional circular reveal when view-transition API and user preference allow | ~250ms; immediate mode fallback; no duplicate route transitions |
| Actions | Arrow movement / micro feedback | 150–200ms; not cue-only; native focus visible |
| Progress | Thin brass bar beneath header based on current page scroll | Decorative, no constantly announced updates; handle short/no-scroll pages |

## Signature engineering thread

A fine olive/brass visual connector ties homepage sections together. Starts near the knife/tool capability connection, continues along the visitor journey or section boundary, becomes the architecture connector and timeline line, and terminates around contact/footer. Implement separate SVG segments anchored to each section, with matching alignment and visual continuity; do not depend on a brittle absolute coordinate path across the entire responsive document.

Use path stroke-dasharray/dashoffset and ScrollTrigger scrub for the few segments that justify scroll-linked motion; CSS/static SVG for others. Draw through meaningful milestones with subtle highlights; no extra decorative labels. Segments must adapt when columns stack, use simplified spine on mobile, and remain complete/visible without JS and with reduced motion. Keep overlays out of pointer events and accessibility tree, and behind interactive content. Avoid connector-line collisions with text.

## Animated architecture diagrams

Diagrams must communicate actual relationships before motion. Render labeled SVG/HTML with arrows, clear Before and After, and associated text explanation. On entrance, highlight the existing system, connectors/boundaries and the new architecture in reading order; optionally show a short pulse representing data flow in the correct direction. No fabricated real-time telemetry. Keep animation finite; if the diagram is interactive, user can replay or advance with a real button, focus remains stable. Provide accessible text summary and static image/diagram of final state.

Sticky storytelling: for wide screens only, a diagram may stay in an ordinary CSS sticky container while explanatory steps naturally scroll. Highlight corresponding node on intersecting step. Do not pin the document, intercept scrolling, lock the viewport or require scroll-driven animation to reveal any text. On mobile or reduced motion, render diagram then steps in regular flow.

## Navigation transitions

Use Astro-supported view transitions for shared-element effects after verifying exact supported APIs with selected version. Plain browser links must continue to work for direct entry, external links, JS disabled, unsupported browsers and failed transitions. Persist only header/footer visual identity when safe; do not persist stale active-nav state. Keep route target metadata and accessible announcements accurate. Avoid stacking multiple transition systems.

| From → To | Treatment |
|---|---|
| Home → Work / Thinking / Journey / Writing / About / Contact | 250–350ms crossfade + subtle directional offset of main content; header continuity |
| Work index → Case-study detail | Shared element for same case hero/card visual using unique stable slug-based identity; title allowed if layout fits |
| Detail → Work | Reverse when supported; otherwise fade/native navigation |
| Journey | Normal route transition then progressive timeline entry |
| Same-page anchor | Native hash/link semantics, smooth scroll only when allowed; use scroll-margin for header offset |
| Back/forward | Preserve browser history and restore scroll position; no unconditional scroll-to-top or router interception that breaks deep links |
| Theme toggle | Optional circular clip reveal from toggle, with instant/class fallback |

Focus management: after real page change, focus page heading/main suitably without trapping focus, and announce route if native behavior needs enhancement. Avoid unwanted focus/scroll reset on back/forward or fragment navigation. Skip link, mobile menu and interactive state still work after navigation. Update active navigation and document title. On rapid successive clicks cancel/supersede gracefully; never lock controls until a timeline finishes. For transitions use real stable link destinations rather than JS-only routers.

## Technology and lifecycle

- CSS transitions/keyframes for simple effects; IntersectionObserver for one-time entrance state; only hydrate/initialize when justified.
- GSAP timelines + ScrollTrigger for knife assembly, engineering thread, sticky/diagram coordination and complex scrub interactions. Lazy-load advanced motion for relevant routes and capable views; verify selected GSAP/ScrollTrigger license and APIs before installing.
- Use an explicit `init(root)` / cleanup lifecycle per motion scope, matching Astro navigation lifecycle for selected version. Kill/revert timelines, triggers, observers, media query listeners, and animation-frame callbacks on disposal; reinitialize exactly once on route entry, including browser history. Scope animations to affected components. Recalculate only when layout/images/fonts require it; throttle costly work.
- Never add hidden default CSS states that can remain invisible if JS fails. Set baseline final state on server; opt in to reveals only after capability detection and successful initialization. Avoid cumulative layout shift. Do not use JS to hide/remove focusable content.
- Prefer CSS sticky and native IntersectionObserver where adequate; don't use GSAP for a simple hover.

## Accessibility and performance

Respect `prefers-reduced-motion: reduce` both at startup and runtime: instant or minimal transitions, complete connectors and diagrams, finished knife, no counter, smooth scrolling, parallax, folding or scrub animation. A user motion preference can only reduce effects further or follow system setting; never override a reduced-motion system preference. No content becomes inaccessible. Avoid repeated or persistent autoplay effects; a meaningful replay button is optional. Effects lasting over 5s must meet pause/stop/hide requirements if ever introduced; prefer eliminating them entirely.

Do not assume device power based on browser/brand. Disable expensive effects on small layouts, coarse pointers, reduced motion, or measured inability to sustain smooth interaction. Stop unnecessary work outside viewport/background tab. Keep touch scroll native. Aim for near 60 FPS on capable test device, profile real lower-end/mobile conditions and prefer graceful fallback over lost frames. Use performance budgets in [architecture](architecture.md).

## Motion acceptance checklist

- [ ] Homepage loads immediately into usable state; no blank frame or severe shift.
- [ ] Signature knife/callouts align, are accessible and have clear static fallback.
- [ ] Scroll thread aligns across breakpoints; no sticky trapping or scroll hijack.
- [ ] Diagram animation preserves verified reading order and information.
- [ ] Forward/back/refresh/hash/direct routes and focus all work with and without view-transition support.
- [ ] Rapid repeated navigation does not leak duplicate ScrollTriggers, listeners, timers or produce console errors.
- [ ] Repeated theme changes and device/viewport resizing do not break motion.
- [ ] Reduced-motion, touch, keyboard, JS-disabled and real lower-end-device scenarios checked.
- [ ] Capture representative motion recording or trace evidence as useful; report measured FPS/long tasks and trade-offs in the single final report.
