# Architecture — Static engineering portfolio

Status: approved direction; validate implementation details during the initial audit in the same continuous task.<br>
Owner: Amjad Hossain.<br>
Site: https://amjadhossainrahat.github.io/

## Goals and boundaries

Build a content-first, accessible multi-page portfolio that is useful without JavaScript, supports a small number of rich interactive experiences, and stays cheap and simple to deploy. Avoid a SPA-only architecture, backend, API, database, external CMS, authentication, server-side rendering runtime or unnecessary state-management framework.

## Technology choices

| Concern | Approved choice | Implementation boundary |
|---|---|---|
| Build/render | Astro, static output | Generate all public routes at build time |
| Language | TypeScript, strict | Validate content and config at build time |
| Dynamic UI | React islands | Visitor journey selection and decision lab if justified; otherwise native HTML/JS |
| CSS | CSS modules/scoped styles where useful + global design tokens | No dependency on another UI framework |
| Content | Astro Content Collections, Markdown/MDX | Author verified content separately from UI |
| Motion | GSAP + ScrollTrigger, Astro-supported view transitions, CSS/IntersectionObserver | Load complex motion only where needed |
| Visuals | Optimized responsive raster art + SVG diagrams, Lucide icons | Accessible labels separate from image |
| Unit/build tests | Vitest, Astro checks, ESLint, Prettier | Select exact compatible tooling during foundation setup |
| Browser tests | Playwright, axe-core, Lighthouse/LHCI or equivalent measured checks | Test actual production build and published site |
| Dependencies | Yarn, exact pinned version and committed lockfile | Use frozen/immutable install command appropriate to chosen version |
| Hosting | Existing GitHub Pages + GitHub Actions | No server process or different hosting provider |
| Analytics | GA4 | Optional runtime integration until privacy approach and owner config are confirmed |

Select current, supported, compatible stable versions after checking official documentation during foundation work. Pin Node to a supported LTS release compatible with selected Astro/version requirements; use the same runtime and Yarn settings locally and in CI. Choose package-manager configuration and immutable installation after inspecting existing project. Do not hardcode a version from this planning bundle.

## Sitemap and route contract

Paths below are proposed canonical paths for the new site. Initial repository audit must inventory current pages, hashes, article URLs, sitemap, external links, CNAME/custom domain if present and social preview metadata. Preserve existing public URLs wherever practical and provide a compatibility mapping. GitHub Pages is a static host: old paths requiring compatibility should get generated static pages with useful accessible links/canonical targets (and optional appropriate client redirect), not unsupported server rewrite rules.

| Canonical path | Purpose |
|---|---|
| `/` | Identity, signature knife, visitor paths, selected work, journey preview |
| `/work/` | Engineering challenges and selected projects |
| `/work/[slug]/` | Case-study detail |
| `/thinking/` | Engineering principles, architecture, leadership and AI |
| `/thinking/decision-lab/` | Educational interactive architecture scenario |
| `/journey/` | Career evolution and verified timeline |
| `/writing/` | Article index; retain original external or internal URLs |
| `/writing/[slug]/` | Local full article, only when legitimate source exists |
| `/about/` | Bio, professional summary, community and résumé |
| `/contact/` | Verified communication channels |
| `/404.html` | Useful recovery links |

Preserve `/#writing` and other known existing anchors (audit all, not just this example). Home may include accessible anchors such as `#expertise`, `#work`, `#journey` and `#contact`; legacy anchors must have an actual landing section or useful link. Use stable human-readable slugs; fragments target real elements. Set predictable trailing-slash and base-path conventions at init; test local production preview and deployment. Do not infer an email address or résumé URL.

Visitor navigation offers four intent paths: hiring → Journey/About/resume; CTO → Work/Thinking; business problem → Work/Contact; engineer → Thinking/Writing. All content remains available to everyone, with ordinary crawlable links and no profiling or forced onboarding.

## Logical architecture

```mermaid
flowchart TD
  C[Markdown / MDX + typed content/config] --> B[Astro build and validation]
  A[Local licensed assets + design tokens] --> B
  B --> P[Static HTML routes and optimized assets]
  B --> J[Small optional interactive islands and motion modules]
  P --> G[GitHub Pages]
  J --> G
  G --> V[Visitor: browser with or without JavaScript]
```

- Shared layout: head metadata, header/navigation, main landmark, footer, theme, skip link, 404.
- Page layer: composition of sections; no duplicated business content.
- Presentation: reusable blocks (button/link, card, diagram, timeline, tag, typography, disclosure).
- Content: structured collections plus typed profile, capability mapping and navigation data.
- Interaction: independent client modules with explicit lifecycle/cleanup. No required cross-page global app store; persistent settings limited to theme and optional consent/preferences.
- Build-time validation: schema, required fields, dates, unique slugs/IDs, valid referenced content/assets, no unapproved draft/demo content in production.

## Target structure (adapt without destructive migration)

```text
.github/workflows/           # Minimal local CI/Pages diffs; no activation
docs/
  design-references/
  architecture.md
  design-system.md
  motion-design.md
  content-strategy.md
  implementation-plan.md
  decisions/                 # When useful
public/
  fonts/
  documents/                 # Approved public résumé; no confidential docs
src/
  assets/                    # Build-processed artwork / optimized images
  components/
    common/
    layout/
    home/
    interactive/
    diagrams/
  content/
    case-studies/
    articles/
    career/
  content.config.ts          # Adapt to selected Astro version
  data/                      # Typed profile, route/nav, capability/config
  layouts/
  pages/
  styles/
  utils/
tests/
  unit/
  integration/
  e2e/
AGENTS.md
README.md
astro.config.mjs
package.json
tsconfig.json
yarn.lock
```

Design reference PNGs are documentation, never assets included in the public build. Keep actual production illustrations distinct.

## Static hosting and CI/CD

Audit current branch, Pages source (workflow/branch), DNS and CNAME if any; do not reconfigure external settings automatically. Deploy only generated static build output (normally `dist/`, confirm in configuration), not the repo root. Configure site URL/base correctly for existing published URL. Verify paths from deep pages and direct reload. Preserve CNAME if actually needed and avoid accidental Jekyll processing.

Proposed PR gate: immutable install → format/lint → strict TypeScript/Astro checks → unit/integration tests → static build → serve build → Playwright + axe → link checker → performance and dependency/license/security checks. Give workflow only necessary rights (read-only for PR jobs; deployment-specific permissions in isolated, owner-approved Pages workflow). Never run untrusted PR code in a privileged context. Pin actions to reviewed immutable revisions and document update process. Deploy from owner-approved release branch/commit only after successful gate; retain previous known-good release commit and document rollback via redeployment/revert, not rewriting history. Prepare minimal local workflow edits as needed for the approved CI/build scope. Do not change external branch rules, secrets, Pages settings or execute deployment without authorization.

Recommended package scripts (final commands depend on selected tool versions): `dev`, `build`, `preview`, `format:check`, `lint`, `typecheck`, `test`, `test:e2e`, `test:a11y`, `test:links`, `test:perf`, and aggregate `check`. Use Yarn consistently in docs/CI.

## Security and privacy

Public build is downloadable by anyone. All included content and exposed identifiers must be deliberately public. Never put API keys, personal contact info not approved for publishing, employer secrets, personal health/finance records or private code in content, config, git or artifacts. GA measurement ID is a public identifier, not a credential; obtain from owner, do not invent it. Default analytics off until owner approves configuration, consent/privacy policy and data-minimization approach. No fingerprinting, PII in analytics events or form data. Avoid external embeds, trackers and unnecessary CDN dependencies. Use verified link destinations; safe external link attributes when opening new windows. Static contact uses approved public links/mailto, not a pretend form or unseen SaaS backend.

## Quality targets

These are acceptance targets, not promised measurements before implementation.

| Metric | Target / method |
|---|---|
| Lighthouse mobile performance | ≥95, median of at least 3 comparable production-build lab runs for representative routes |
| Lighthouse accessibility / SEO / best practices | 100 target, review tool limitations and manual findings |
| LCP | ≤2.5 s target |
| CLS | ≤0.1 target |
| INP | ≤200 ms target |
| WCAG | 2.2 AA; automated and manual checks |
| Browsers | Current stable Chrome, Firefox, Safari and Edge; include iOS Safari and Android Chrome validation as available |
| Layout | 320px to ultrawide; not just device presets |
| No-JS behavior | Core content, links and route navigation fully usable |
| Performance | No console errors or failed static resources; minimal hydration and on-demand advanced motion |

Core Web Vitals are field metrics; use appropriate lab proxies during development (LCP/CLS, TBT or interaction traces for responsiveness) and measure real-user 75th percentile when sufficient data exists. Never substitute TBT for INP or claim field metrics from a Lighthouse snapshot. Recommended initial budgets: homepage initial compressed JavaScript ≤150 KiB, CSS ≤60 KiB, LCP art ≤250 KiB where quality allows; tune based on measurements, recording any deviations rather than compromising essential content. Use responsive images and font subsets, reserve layout space, defer offscreen content. Document environment, build SHA, test route, device/viewport and results with any exceptions.

## SEO and discoverability

One meaningful H1 per page, unique titles/descriptions and canonical URLs, descriptive links, crawlable HTML, alt text, sitemap.xml, robots.txt and custom 404. Appropriate Person and Article structured data only with verified facts; social previews with owner-approved branding. Maintain crawlable legacy URL behavior. Check all links, anchors, metadata and canonical/base paths before release.
