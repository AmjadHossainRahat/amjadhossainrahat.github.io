# Single execution plan — Codex Desktop

Status: approved single-task redesign of the existing portfolio repository.

## Start once

Extract the bundle into the repository root; preserve and reconcile any pre-existing AGENTS.md/docs rather than blindly overwriting. When replacing a previous version of this handoff, replace its six planning docs together. Reference PNGs under `docs/design-references/` guide the design and must not be published as the website.

**Paste this single prompt into Codex Desktop:**

> Read AGENTS.md and docs/implementation-plan.md. Implement the complete approved portfolio redesign as ONE continuous task: audit, build, preserve/migrate content, implement the design and motion, test, fix and deliver a release-ready local result. Load supporting specifications and reference images only when relevant; keep context and tool output compact. Do not stop for intermediate approvals or after planning. Follow the acceptance criteria and safety boundaries. Ask only for a genuine blocker or an unauthorized destructive/external operation. Do not push or deploy. Give me one concise final report with verified results and remaining limitations.

## Token-efficient working protocol

- Start with a compact repo inventory and dependency/route/content mapping, not a lengthy analysis report. Read only precise files relevant to the current change. Use `rg --files`, scoped `rg`, file ranges and targeted diffs; exclude node_modules, generated output, lockfile bodies, binary media and Git internals from bulk reads. Inspect lockfile metadata/entries as needed.
- Use one running task checklist and compact decision log (e.g. `docs/implementation-progress.md`, keep ≤1–2 pages; retain necessary content/asset inventory separately). Track completed items, current files, commands/results, blocker/fallback, next action. Update only when useful. On context compaction, reread this ledger + AGENTS.md and the specific relevant source, not all documents/images again.
- Batch related edits and targeted checks. Reuse existing components/assets/config where appropriate; avoid duplicating implementation, specs, screenshots or logs. Use bounded command output; on failure inspect exact error lines and related test/source. Avoid rerunning expensive full checks after every minor change.
- Prefer straightforward deterministic code and small changes over speculative abstractions. Load advanced motion only where necessary. Do not spawn agents, request new sessions, or repeatedly replan unless owner explicitly asks. No separate approval steps for normal implementation.
- Use small representative visual checks (desktop/mobile light/dark) and capture further states only as needed. Validate dynamic effects and responsive breakpoints. Do targeted test runs during implementation, then run full quality checks on the final candidate and rerun affected checks after fixes.
- Keep progress updates short; report confirmed findings, not repetitive narrative. Do not sacrifice critical acceptance criteria merely to save tokens. Token usage is optimized through focused context and avoiding rework, not by skipping verification.

## Continuous implementation checklist

Use this order as an internal checklist; continue immediately from one item to the next in the same task.

- [ ] **Inspect and preserve.** Verify repository root/identity, current worktree, instructions, actual stack, existing files/URLs/anchors/articles/contact/résumé, assets/licenses, CI/Pages settings and available baseline. Map source content → destination in a compact `docs/content-inventory.md`. Preserve previous known-good release and existing user changes. If live/network access is unavailable, use local repo and record limitation; do not claim live verification.
- [ ] **Establish foundation.** Implement static Astro with strict TypeScript, pinned compatible Node/Yarn/dependencies, immutable install, content schema, clean layout/pages, 404 and route compatibility. Configure formatting/lint/typecheck/Vitest/Playwright/axe/link/performance scripts; document reproducible commands. Prepare minimum local GitHub Actions diffs with read-only PR permissions and isolated release configuration; no external changes or deployment. Verify direct deep-link preview.
- [ ] **Implement system and homepage.** Apply design tokens, self-hosted fonts, light/dark/system themes, accessible responsive navigation and reusable components. Implement the approved landscape + red Swiss Army Knife, seven capability links, factual statistics, four visitor paths, featured verified case study/diagram, career preview and footer. Adapt desktop composition to mobile. Create/optimize authorized production art; log asset provenance. If layered knife art is unavailable, use a realistic static open knife + animated labels and document limitation. Compare against approved visual reference and fix visual issues.
- [ ] **Migrate all content and routes.** Implement Work/index/details, Thinking, Journey, Writing, About, Contact, 404 and meaningful static URL/hash compatibility. Preserve public source material, dates, community/CSE-Pothik and verified links; no invented claims or drafts in build. Add titles/descriptions, canonical URLs, sitemap/robots/social metadata, appropriate factual structured data. Provide verified educational content in the decision lab; use transparent tested local rules, no AI API/server.
- [ ] **Implement motion and interaction.** Add knife opening when feasible, label/connector feedback, engineering thread, diagram reveals, timeline, restrained sticky/parallax and progress indicators, page/shared-element transitions and theme effect with appropriate fallbacks. Ensure route lifecycle cleanup, focus/back/forward/fragments/scroll restoration, touch, reduced-motion and no-JS navigation.
- [ ] **Optimize and verify.** Run full quality gates below on actual static production build. Inspect representative desktop/mobile/tablet light/dark screenshots, real browser flows and motion traces where available. Check accessibility, privacy/secrets/dependencies/licenses, responsive layouts, content inventory, link mapping and performance targets. Fix issues and rerun affected tests. GA4 off until approved configuration exists.
- [ ] **Deliver release-ready result.** Report actual results, remaining deviations and manual checks, exact build/preview/test commands, changed files and rollback method. Provide suggested commit/PR title and deployment steps for owner. Do not commit, push, merge, change live repository settings or publish unless expressly authorized.

## Acceptance checks (one consolidated QA pass)

| Area | Required evidence |
|---|---|
| Build | Immutable yarn install, format/lint, strict typecheck, unit/integration, production static build |
| Visual | Compare approved PNG composition; both themes, 320px–ultrawide, 390/768/1440 representative screenshots, zoom/reflow |
| Navigation | Working CTAs, seven capabilities, four visitor journeys, menu, direct deep links, old anchors, back/forward/reload and no-JS links |
| Content | Reconciled inventory, verified public facts, actual case studies, accessible diagrams, career and writing, working résumé/contact; no placeholders/confidential material |
| Motion | Reduced-motion, touch/keyboard, shared transitions, focus restoration, repeat navigation/cleanup, no console errors or scroll hijack |
| Decision lab | Deterministic rule tests, useful inputs/outputs and trade-offs, static explanation |
| Accessibility | axe representative routes/states plus manual keyboard/focus/reflow/contrast and screen-reader checks when available |
| Performance | Representative mobile Lighthouse lab runs, bundle budgets, LCP/CLS, responsiveness traces; field INP caveat (see architecture) |
| Compatibility | Playwright Chromium/Firefox/WebKit; actual Safari/Edge/mobile where available; note any missing environment |
| Security/privacy | Dependency/license checks, secret scanning, published output/third-party network inspection; analytics disabled absent authorized config |
| Delivery | Static build works on GitHub Pages path assumptions, previous release identified, rollback instructions, no unauthorized publish |

Do not weaken tests or pass off unexecuted checks as success. Report any deviations honestly. Optional blockers (e.g. GA4 ID, exact layer-separated art, unavailable physical device or unverified optional metric) should not halt the rest of the task. Essential blockers only: unsafe/destructive operation, contradictory constraints, unavailable needed permissions, or inability to implement core requirements safely.

## Final report (once)

- Result and concise summary of implemented UI/features/content migration.
- Actual commands/checks and pass/fail/unavailable results; visual and performance evidence with environment/limitations.
- Key decisions/fallbacks, changed files, risks and remaining work, if any.
- Local preview instructions and suggested conventional commit/PR title.
- Owner-authorized release procedure and rollback plan (no actual deployment).

No intermediate owner sign-off. The owner can review the complete candidate at the end; only remote administration, publishing or genuinely blocked decisions require further authorization.
