# Content strategy — Evidence over résumé repetition

Status: approved content architecture, factual migration pending repository audit and owner verification.

## Audience and positioning

Primary identity: hands-on software architect and engineering leader who can solve difficult technical/business challenges, build resilient systems, modernize platforms and guide teams. The Swiss Army Knife represents multi-disciplinary engineering capability rather than a generic catalogue of technology logos.

| Audience | Question | Show first |
|---|---|---|
| Hiring manager/recruiter | What seniority and relevant experience does he offer? | Profile, career, selected outcomes, approved résumé & contact |
| CTO/engineering leader | How does he evaluate and execute difficult decisions? | Architecture decisions, real case studies, constraints, trade-offs and engineering leadership |
| Business owner | Can he solve my concrete technology problem? | Verified challenges and outcomes, modernization/consultancy, contact |
| Engineer | What can I learn from him? | Engineering philosophy, articles, case studies, community contribution |

Always permit direct visitor navigation; no user registration, visitor profiling, or forced path. The same facts appear consistently through typed content references rather than four separately authored copies.

## Source-of-truth rules and migration

Audit the existing repository and public site before changing anything. Preserve all existing content and links unless owner explicitly approves removal/rewrite. Earlier planning identified these sections: Hero; Career Journey; CSE-Pothik; Core Expertise; Selected Engineering Challenges; Leadership; Engineering Philosophy; AI-Assisted Engineering; Writing & Perspectives. Verify their current titles, contents and item counts — earlier observation mentioned nine challenges, not a guaranteed current count.

Create a migration inventory with original route/hash, content source file, heading, fact status, target route/component, asset/license, and preservation or redirect strategy. Store a compact mapping in `docs/content-inventory.md` as part of the initial audit. Mark facts verified from owner-authorized sources, needing verification, or confidential/do not publish. Never scrape private information. Retain current metadata, published dates, verified external links and article slugs. Review all personal data before republishing. A missing fact stays omitted or in private editorial notes, not a made-up value or public TODO.

Potential structure:
- Home: concise verified positioning, signature expertise map, facts strip, four visitor paths, feature case study, career overview, contact.
- Work: migrate selected engineering challenges; case-study details and verified architecture diagrams.
- Thinking: engineering philosophy, leadership, decision-making, AI-assisted engineering governance, optional decision lab.
- Journey: career evolution; chronological actual roles and employers, dates and verified achievements.
- Writing: preserve existing articles and external publications, dates and destinations; no rewritten publication under false date.
- About: biography, community/CSE-Pothik activities, verified achievements, résumé.
- Contact: verified links; no invented addresses, nonfunctional form, or promise of immediate response.

## Approved editorial treatment

Use clear, confident, mature copy. Focus on the problem, context and result rather than technology inventories. Include technology names where relevant to decisions, not as a tag wall. Write in a consistent first-person voice, active tense, and simple English. Avoid generic artificial praise, decorative numbers, duplicate headings and claims that the owner has not endorsed.

Headline in approved mockup: **An engineering Swiss Army Knife for complex challenges.** Suggested subcopy direction: design resilient systems, solve engineering challenges, modernize legacy platforms and build teams that deliver value. Use this positioning copy or a close variant grounded in the existing portfolio; record material changes in the final report.

13+ years and 15+ engineers led appear in the mockup and prior reviewed positioning; verify against the current repository/owner before publication. Do not auto-increment a rounded statistic unless evidence and calculation policy are approved. Use nonnumeric domain breadth and focus statements accurately. Narrative stages (Builder → System Thinker → Engineering Leader → Modernization Architect) are optional interpretive groupings; mockup time ranges are not official employment dates and must be validated. Never publish generic mockup “impact” statements as achieved outcomes without evidence.

## Content model (conceptual schema)

Use Astro's selected-version content collection schema/API. Design explicit fields and validation; names below are proposed contracts rather than mandated framework-specific code.

### Profile and capabilities (typed data)

- Display name, approved public title(s), headline, summary.
- Verified contact/social URLs, résumé path, location only if approved.
- Facts array: label, value, accessible label, internal verification reference.
- Capability: stable ID, title, short description, icon, output-agnostic diagram anchor key, references to case studies/thinking pages.
- Navigation: meaningful route ID, path, label, ordering, relevant legacy fragments.

### Case studies (Markdown/MDX)

Required: unique slug, title, summary, domain, challenge, role/contribution, business context, constraints, approved publication status. Optional only when substantiated: period, employer/client name, alternatives, decision/rationale, architecture image/diagram and accessible description, trade-offs, outcomes with units and observation basis, lessons, related expertise/links, technologies, featured order.

Recommended detail reading order:
1. What was the business problem and why did it matter?
2. What engineering challenge, constraints and responsibility did I have?
3. What approaches were genuinely considered and why?
4. What decision and architecture were chosen?
5. How did implementation and rollout address risk?
6. What compromises/trade-offs did we accept?
7. What outcomes were verified? Qualitative outcomes are valid if supported; do not invent percentages/savings.
8. What did I learn / what would I change?

An illustration may simplify a system only when labeled as conceptual and faithful to known boundaries. Any real architecture diagram must be authorized and sanitized; do not reveal production endpoints, customer data or internal security controls beyond approved abstraction. Avoid citing specific confidential employers/clients if not already public and approved. Separate actual accomplishments from hypothetical educational examples.

### Journey

Unique stable ID, date range or ongoing status (verified), company/project if approved, actual role/title, narrative stage, summary, selected responsibilities/outcomes, related case studies. Validate chronological data while permitting overlapping actual roles. Separate stage grouping from exact employment history.

### Articles

Stable slug, title, summary, publish date if known, modified date only when factually updated, tags, source URL or local body, canonical choice, approved draft status. External articles should link to original; do not copy protected text into site. Preserve original authorship and metadata.

### Decision lab

Local educational scenarios only; not personalized architecture consulting or a definitive recommendation. Inputs may include domain complexity, team size, deployment boundaries, scale, reliability/latency needs, data ownership, operational maturity and budget. Start with concise choices, make assumptions transparent, show trade-offs and alternatives; no user data sent to a backend. Prefer simple tested rules rather than introducing an LLM call. Provide default example as static content and label interactive suggestions as illustrative. Avoid hardcoded threshold being presented as universal architecture doctrine.

## Editorial workflow and asset provenance

1. Inventory source and create mappings; migrate verified facts without silently changing substance.
2. Preserve any draft/confidential content outside the public build. Validate no drafts or private paths are emitted.
3. Use existing verified public facts/assets/links. Omit unsupported new facts, use licensed alternatives or safe fallbacks, and record unresolved items; ask only when a missing permission or fact blocks an essential requirement.
4. Adapt copy to layout and review spelling/accessibility and link labels. Preserve substantive meaning, original content and links; do not delete substantive information without authorization.
5. Validate content schemas, link targets, unique IDs, date logic, language, metadata and route compatibility.
6. Record production asset origin, creator/license or owner approval, derivative/compression details, alt descriptions, file sizes in `docs/asset-inventory.md`. Reference PNGs are planning aids only. No usage of trademarked logos or employer branding without authorization.

## Content acceptance

- Every old content item has a migration disposition and working destination; inventory reconciles counts and URL/anchor mapping.
- Home stats, names, experience dates, projects, impact and résumé/contact links are verified.
- Every case study distinguishes the author's contribution, constraints, verified result and educational illustration where applicable.
- CSE-Pothik/community and existing writing are retained.
- No confidential material, fake content, placeholder navigation, invented metrics, inconsistent profile facts or unsupported marketing promises.
- Content is readable without animation or JavaScript, and searchable via normal site navigation.
