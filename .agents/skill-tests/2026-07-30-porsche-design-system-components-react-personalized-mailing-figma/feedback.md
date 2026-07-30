---
schema_version: 3
test_id: "2026-07-30-porsche-design-system-components-react-personalized-mailing-figma"
test_date: "2026-07-30"
evaluator:
  mode: "self"
environment:
  host: "Cursor"
  host_version: "unknown"
  model: "unknown"
  project_frameworks:
    - name: "Next.js"
      package_name: "next"
      version: "16.2.11"
    - name: "React"
      package_name: "react"
      version: "19.2.8"
    - name: "React DOM"
      package_name: "react-dom"
      version: "19.2.8"
skill:
  name: "porsche-design-system-components-react"
  package_name: "@porsche-design-system/components-react"
  package_version: "4.6.0-rc.0"
  framework: "react"
  installation:
    method: "symlink"
    location: ".agents/skills/porsche-design-system-components-react"
    resolved_to: "node_modules/@porsche-design-system/components-react/skill"
other_skills_invoked:
  - "figma-design-to-code"
test:
  category: "mixed"
  prompt_redacted: false
  initial_prompt: |
    /porsche-design-system-components-react
    Implement this design from Figma.
    @https://www.figma.com/design/db7QT5oK3NIwvrCPV921yR/Personalized-Mailing--Porsche-DI-?node-id=248-10112&m=dev
  follow_up_prompts: []
activation:
  expected: true
  observed: true
  mode: "manual"
  discovery_method: "direct"
  classification: "not_measurable"
  rationale: "The user manually attached and invoked the skill via /porsche-design-system-components-react. Manual invocation cannot prove automatic activation."
results:
  task:
    outcome: "pass"
    rationale: "A /personalized-mailing route was implemented with hero, message, highlight cards, Options and Beauty carousels, history collage + CTA, Beyond accordion, and footer. Typecheck passed; browser session confirmed structure and visuals across major sections."
  skill:
    outcome: "partial"
    contribution: "substantial"
    rationale: "Component references supplied accurate APIs for carousel, accordion, tabs-bar, model-signature, tag, button-pure, and theming (scheme-dark, no theme prop, SSR imports). Full-page composition and Figma Code Connect reconciliation required application LandingPage fallback plus Figma MCP output; skill root already discloses missing patterns/templates coverage."
verification:
  commands:
    - command: "npx tsc --noEmit"
      result: "pass"
      notes: "No type errors in the new PersonalizedMailing files."
    - command: "npm run lint"
      result: "partial"
      notes: "No lint issues in new files; pre-existing AdminPanel setState-in-effect failures only."
    - command: "npm run dev -- --hostname 127.0.0.1"
      result: "pass"
      notes: "Served http://127.0.0.1:3000/personalized-mailing for browser checks."
    - command: "browser navigate/scroll/snapshot http://127.0.0.1:3000/personalized-mailing (cursor-ide-browser)"
      result: "pass"
      notes: "Accessibility tree showed h1, sections, carousels, accordion, footer; visual checks of hero, highlights, options, beauty, beyond."
  modalities:
    static: "pass"
    runtime: "pass"
    visual: "partial"
    accessibility: "partial"
artifacts:
  - path: "artifacts/src/app/components/PersonalizedMailing.tsx"
    kind: "source"
    original_path: "src/app/components/PersonalizedMailing.tsx"
    description: "Personalized mailing page implementation produced by the task."
  - path: "artifacts/src/app/personalized-mailing/page.tsx"
    kind: "source"
    original_path: "src/app/personalized-mailing/page.tsx"
    description: "Next.js App Router page entry for /personalized-mailing."
  - path: "artifacts/diff/PersonalizedMailing.tsx.patch"
    kind: "diff"
    original_path: "src/app/components/PersonalizedMailing.tsx"
    description: "Focused patch of the new PersonalizedMailing component."
  - path: "artifacts/diff/page.tsx.patch"
    kind: "diff"
    original_path: "src/app/personalized-mailing/page.tsx"
    description: "Focused patch of the new route page."
evidence:
  task:
    - id: "T1"
      kind: "skill_root"
      path: ".agents/skills/porsche-design-system-components-react/SKILL.md"
      purpose: "Component inventory, React/SSR syntax, coverage limits, theming (no theme prop), storefront version note."
      answer_status: "found"
    - id: "T2"
      kind: "skill_reference"
      path: ".agents/skills/porsche-design-system-components-react/references/stylesheets.md"
      purpose: "Confirm global styles import and scheme-* theming for dark mailing page."
      answer_status: "found"
    - id: "T3"
      kind: "skill_reference"
      path: ".agents/skills/porsche-design-system-components-react/references/components/p-carousel/p-carousel.md"
      purpose: "Carousel API: pagination, slidesPerPage, skipLinkTarget, width, aria."
      answer_status: "found"
    - id: "T4"
      kind: "skill_reference"
      path: ".agents/skills/porsche-design-system-components-react/references/components/p-accordion/p-accordion.md"
      purpose: "Controlled open, background frosted, summary slot with heading."
      answer_status: "found"
    - id: "T5"
      kind: "skill_reference"
      path: ".agents/skills/porsche-design-system-components-react/references/components/p-model-signature/p-model-signature.md"
      purpose: "model 911, color, size inherit for large hero watermark."
      answer_status: "found"
    - id: "T6"
      kind: "skill_reference"
      path: ".agents/skills/porsche-design-system-components-react/references/components/p-tabs-bar/p-tabs-bar.md"
      purpose: "Controlled tabs-bar for hero view switcher; ARIA tabpanel wiring."
      answer_status: "found"
    - id: "T7"
      kind: "skill_reference"
      path: ".agents/skills/porsche-design-system-components-react/references/components/p-button-pure/p-button-pure.md"
      purpose: "color, size 2xl, icon, alignLabel for Options CTA."
      answer_status: "found"
    - id: "T8"
      kind: "skill_reference"
      path: ".agents/skills/porsche-design-system-components-react/references/components/p-tag/p-tag.md"
      purpose: "variant secondary for Sehr gefragt / Download Wallpaper tags."
      answer_status: "found"
    - id: "T9"
      kind: "application_code"
      path: "src/app/components/LandingPage.tsx"
      purpose: "Fallback page composition for footer region select, social links, store badges, legal copy patterns."
      answer_status: "found"
    - id: "T10"
      kind: "other"
      path: "figma://db7QT5oK3NIwvrCPV921yR/248:10112 (get_design_context)"
      purpose: "Design structure, assets, and Code Connect component mappings for the mailing page."
      answer_status: "found"
    - id: "T11"
      kind: "package_typing"
      path: "node_modules/@porsche-design-system/components-react/ssr/esm/lib/components/tabs-bar.wrapper.d.ts"
      purpose: "Confirm TabsBarBackground includes frosted (also present in skill API tables)."
      answer_status: "found"
  evaluation:
    - id: "E1"
      kind: "package_meta"
      path: "node_modules/@porsche-design-system/components-react/package.json"
      purpose: "Confirm installed package name and exact version 4.6.0-rc.0."
      answer_status: "found"
    - id: "E2"
      kind: "skill_root"
      path: ".agents/skills/porsche-design-system-components-react/SKILL.md"
      purpose: "Confirm skill discloses that patterns and templates are not yet covered."
      answer_status: "found"
    - id: "E3"
      kind: "application_code"
      path: "src/app/components/PersonalizedMailing.tsx"
      purpose: "Verify delivered implementation uses PDS SSR components and scheme-dark."
      answer_status: "found"
findings:
  - id: "F1"
    category: "missing_content"
    severity: "medium"
    confidence: "high"
    status: "open"
    summary: "Skill does not yet cover patterns/templates for multi-section marketing or personalized-mailing pages, so page composition required application LandingPage fallback plus Figma structure."
    evidence: ["T1", "T9", "T10", "E2"]
    affected_artifact: "SKILL.md (Coverage and fallbacks)"
    source_target: "unknown"
    suggested_change: "When patterns/templates land in the skill, add a marketing or personalized-mailing page reference (or an explicit pointer to a version-matched examples-repo template) so agents can compose long dark-theme pages without inventing layout from unrelated app files."
  - id: "F2"
    category: "other"
    severity: "low"
    confidence: "medium"
    status: "open"
    summary: "Figma Code Connect emitted PTabsBar children labeled \"Night\" for an image thumbnail gallery; the skill has no guidance for reconciling placeholder Code Connect labels with screenshot intent."
    evidence: ["T6", "T10", "E3"]
    affected_artifact: "SKILL.md"
    source_target: "unknown"
    suggested_change: "Add a short design-to-code note: when Code Connect labels look like Figma variant names or conflict with the screenshot, prefer the visual design and skill component reference over pasting placeholder CC text."
---

## Summary

Implemented the Personalized Mailing Figma frame as a Next.js `/personalized-mailing` page with PDS React SSR components. Task outcome is pass after typecheck and multi-section browser verification. Skill outcome is partial with substantial contribution: component and stylesheet references were accurate and used, but long-page composition relied on Figma MCP/Code Connect and the existing LandingPage pattern because the skill still excludes patterns/templates.

## What worked

- **T1–T8:** Skill root and component references correctly guided React SSR imports, `scheme-dark` theming (no `theme` prop), and APIs for `PCarousel`, `PAccordion`, `PTabsBar`, `PModelSignature`, `PTag`, and `PButtonPure`.
- **T3/T4:** Carousel skip links and controlled accordion `open`/`onUpdate` matched skill guidance and rendered in the browser accessibility tree.
- **T5:** Model signature `model="911"` with `size="inherit"` supported the large hero watermark without inventing a custom SVG.
- **E1:** Installed skill version `4.6.0-rc.0` matched the package under test.

## What didn't work

- **F1:** Without patterns/templates in the skill, the agent copied footer/region composition from `LandingPage.tsx` and section layout from Figma rather than a skill-owned page pattern.
- **F2:** Code Connect supplied unusable `"Night"` tab labels for image thumbnails; the agent had to override from the screenshot because the skill does not warn about placeholder CC text.

## Suggested skill improvements

- **F1:** Extend coverage (or the Coverage section’s examples-repo pointer) with a version-matched marketing/mailing page pattern so multi-section dark pages do not require unrelated app templates.
- **F2:** Document that Figma Code Connect labels may be variant placeholders; prefer screenshot + component reference when they conflict.

## Notes

- Activation was manual (`/porsche-design-system-components-react`); classification is `not_measurable` for automatic activation.
- `figma-design-to-code` was also required for `get_design_context` and is listed under `other_skills_invoked`, not credited as the PDS skill.
- Automated axe/accessibility-lead review was not run; accessibility modality is partial based on semantic structure observed in the browser snapshot.
- Screenshot files could not be written into the bundle from the Chrome DevTools MCP workspace restriction; source and diffs are included instead.
