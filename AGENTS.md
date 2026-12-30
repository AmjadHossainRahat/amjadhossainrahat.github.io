# AGENTS.md — Portfolio redesign

## Mission and execution model

Redesign Amjad Hossain's existing portfolio (https://amjadhossainrahat.github.io/) into **The Engineering Mind / The Olive Architect**: a premium static engineering portfolio with Army Green + warm ivory, realistic red Swiss Army Knife, editorial typography, meaningful motion and evidence-driven case studies.

**Execute the entire approved redesign as ONE continuous Codex task.** Audit, implement, migrate, test, fix and deliver a release-ready local result without intermediate approval gates, separate prompts or sessions. The ordered checklist in the implementation plan is a dependency order, not separate work packages that require sign-off. Do not stop after planning or after completing one portion. Ask only for a genuine blocker requiring owner authority; complete all unaffected work first when practical.

## Read the minimum useful context

- Read this file and [implementation plan](docs/implementation-plan.md) first. These govern execution.
- Read [architecture](docs/architecture.md) when auditing/scaffolding, [content strategy](docs/content-strategy.md) for migration, [design system](docs/design-system.md) for UI, [motion design](docs/motion-design.md) for interactions. Read each once when relevant; use targeted searches/sections on subsequent passes.
- Inspect [homepage PNG](docs/design-references/homepage-approved.png) and [motion PNG](docs/design-references/motion-approved.png) once before implementing their related UI. They are approved design references, not production screenshots or evidence of professional facts.
- Before modifying files, inspect actual repository status, instructions, architecture, content/URLs, relevant assets, dependencies, tests, workflow and Pages configuration. Preserve user changes. Avoid broad recursive reads of binary assets, generated output, node_modules and git internals.
- Maintain one compact working checklist and decision/blocker ledger as specified in the plan. Reuse it across context compaction; do not repeatedly summarize/re-read the full repo or spawn additional agents by default.

## Approved stack and requirements

- Astro static output + strict TypeScript; React islands only when warranted. Yarn exclusively; pin compatible runtime/package-manager/dependency versions and commit lockfile in the change set.
- CSS design tokens, responsive light/dark/system themes, Source Serif 4 + Inter + IBM Plex Mono, optimized art/fonts, SVG diagrams, Lucide.
- GSAP + ScrollTrigger for advanced effects; CSS/IntersectionObserver for simple effects; Astro-supported view transitions with native fallback. Respect reduced motion and native scrolling.
- Content collections/Markdown/MDX, English only. Preserve current factual content, old paths and anchors where possible. No external CMS, backend, authentication or database.
- Existing GitHub Pages and GitHub Actions. GA4 remains inactive until owner-provided ID and approved privacy configuration.
- Vitest, Playwright, axe; strict typecheck/lint/build, links, performance/SEO and WCAG 2.2 AA targets.

## Standards and authority

- Prefer accessible semantic static HTML, progressive enhancement, reusable small components, centralized typed content/config and named tokens. Avoid magic values, unjustified `any`, suppressed checks, unnecessary dependencies, layout shifts and client JS. Every interaction must work with appropriate keyboard/touch behavior.
- Use existing public facts or owner-authorized sources; never invent experience, dates, outcomes, contacts or confidential diagrams. Preserve uncertain material safely and omit unsupported new claims. Use original/authorized assets with provenance; no unapproved third-party logos or mockup-as-webpage.
- Choose routine implementation details autonomously within the approved specs. Check version compatibility and official docs once as needed. When blocked, prefer safe reversible fallbacks and record decisions; do not degrade essential design/functionality silently.
- Work locally in the available owner-authorized checkout/branch; preserve unrelated files and uncommitted changes. Prepare required CI workflow diffs locally with least privileges, but do not change remote settings, permissions, branch protection, deployment secrets or activate deployment/publishing. No force push, destructive cleanup, commit/push/merge/deploy unless explicitly requested.
- Never expose secrets, private personal data, employer material or internal production details. Do not execute untrusted scripts or privilege untrusted PRs. Stop only for irreversible operations, genuinely conflicting requirements, missing essential permission or unsafe changes. Otherwise note optional blockers and continue.
- Run targeted checks after relevant changes, then one complete quality pass on the final production build; fix regressions rather than bypassing checks. Record only executed results; distinguish unavailable and failed checks.

## Definition of done

Deliver working production-buildable static website: approved visual design and responsive layouts, signature knife, actual case studies, visitor paths, career/writing, decision lab, navigation/scroll transitions, no-JS and reduced-motion fallbacks. Preserve legacy links and verify content. Run acceptance checks in the implementation plan; report evidence, actual failures, risks, deviations and release/rollback instructions once at the end. Do not claim a successful deployment when only the local build was verified.
