---
name: porsche-design-system-docs
description: Build, style, review, or upgrade web user interfaces with the Porsche Design System (PDS). Use whenever a task touches frontend UI — adding or changing components (buttons, forms, inputs, cards, tables, modals, navigation, layouts), styling with Tailwind, SCSS, vanilla-extract or Emotion, applying design tokens, wiring partials (fonts, icons, meta tags, loader), scaffolding a new page or form, or migrating and upgrading PDS — and prefer PDS for new UI even when it is not named by the user. Do not activate for backend or non-UI logic, unrelated tests or tooling, pure prose or documentation, work that clearly targets a different UI library, or when the user opts out of PDS.
---

# Porsche Design System Documentation

All information needed to answer questions about the Porsche Design System (PDS) lives in this folder. **Do not guess or invent** props, events, slots, tokens, imports, or behavior — always open the relevant `page.mdx` file (linked below) first and ground your answer in it.

Every leaf page in this skill is a `page.mdx` file. A sibling `page.mdx.metadata.json` may exist next to it; ignore it unless you need keywords/tags for routing.

## Step 1 — Detect the framework

Before answering any component or code question, determine the user's framework. Inspect:

1. `package.json` (`dependencies`, `devDependencies`).
2. Framework config files: `next.config.*`, `angular.json`, `vite.config.*`, `astro.config.*`, `vue.config.*`, `react-router.config.*`.

Map the detected stack to an examples sub-page:

| Detected stack | Examples sub-page to open |
| --- | --- |
| `next`, `react-router`, `remix`, plain `react` | `components/<name>/examples-react/page.mdx` |
| `@angular/core` | `components/<name>/examples-angular/page.mdx` |
| `vue` | `components/<name>/examples-vue/page.mdx` |
| Vanilla HTML / unknown | `components/<name>/examples/page.mdx` |

If you cannot decide confidently, ask the user.

## Step 2 — Component lookup contract

For any question about `p-<name>`, open the corresponding sub-pages from the [Component index](#component-index) below:

1. **API** (props, events, slots, CSS vars) → `api/page.mdx`.
2. **Code example** → `examples-<framework>/page.mdx` (framework from Step 1). If that file is missing, fall back to `examples/page.mdx` (vanilla HTML) and clearly tell the user you fell back.
3. **When / why to use it** → `introduction/page.mdx` and `usage/page.mdx`.
4. **Accessibility specifics** → `accessibility/page.mdx`.
5. **Icon names** (referenced from many components' API pages) → [components/_shared/icon-names/page.mdx](./components/_shared/icon-names/page.mdx).
6. **Flag names** (for `p-flag`) → [components/_shared/flag-names/page.mdx](./components/_shared/flag-names/page.mdx).

## Component index

Each entry links directly to the relevant `page.mdx` files for that component.

- **accordion** — [api](./components/accordion/api/page.mdx) · [introduction](./components/accordion/introduction/page.mdx) · [usage](./components/accordion/usage/page.mdx) · [accessibility](./components/accordion/accessibility/page.mdx) · [examples](./components/accordion/examples/page.mdx) · [react](./components/accordion/examples-react/page.mdx) · [angular](./components/accordion/examples-angular/page.mdx) · [vue](./components/accordion/examples-vue/page.mdx)
- **banner** — [api](./components/banner/api/page.mdx) · [introduction](./components/banner/introduction/page.mdx) · [usage](./components/banner/usage/page.mdx) · [accessibility](./components/banner/accessibility/page.mdx) · [examples](./components/banner/examples/page.mdx) · [react](./components/banner/examples-react/page.mdx) · [angular](./components/banner/examples-angular/page.mdx) · [vue](./components/banner/examples-vue/page.mdx)
- **button** — [api](./components/button/api/page.mdx) · [introduction](./components/button/introduction/page.mdx) · [usage](./components/button/usage/page.mdx) · [accessibility](./components/button/accessibility/page.mdx) · [examples](./components/button/examples/page.mdx) · [react](./components/button/examples-react/page.mdx) · [angular](./components/button/examples-angular/page.mdx) · [vue](./components/button/examples-vue/page.mdx)
- **button-pure** — [api](./components/button-pure/api/page.mdx) · [introduction](./components/button-pure/introduction/page.mdx) · [usage](./components/button-pure/usage/page.mdx) · [accessibility](./components/button-pure/accessibility/page.mdx) · [examples](./components/button-pure/examples/page.mdx) · [react](./components/button-pure/examples-react/page.mdx) · [angular](./components/button-pure/examples-angular/page.mdx) · [vue](./components/button-pure/examples-vue/page.mdx)
- **button-tile** — [api](./components/button-tile/api/page.mdx) · [introduction](./components/button-tile/introduction/page.mdx) · [usage](./components/button-tile/usage/page.mdx) · [accessibility](./components/button-tile/accessibility/page.mdx) · [examples](./components/button-tile/examples/page.mdx) · [react](./components/button-tile/examples-react/page.mdx) · [angular](./components/button-tile/examples-angular/page.mdx) · [vue](./components/button-tile/examples-vue/page.mdx)
- **canvas** — [api](./components/canvas/api/page.mdx) · [introduction](./components/canvas/introduction/page.mdx) · [usage](./components/canvas/usage/page.mdx) · [accessibility](./components/canvas/accessibility/page.mdx) · [examples](./components/canvas/examples/page.mdx) · [react](./components/canvas/examples-react/page.mdx) · [angular](./components/canvas/examples-angular/page.mdx) · [vue](./components/canvas/examples-vue/page.mdx)
- **carousel** — [api](./components/carousel/api/page.mdx) · [introduction](./components/carousel/introduction/page.mdx) · [usage](./components/carousel/usage/page.mdx) · [accessibility](./components/carousel/accessibility/page.mdx) · [examples](./components/carousel/examples/page.mdx) · [react](./components/carousel/examples-react/page.mdx) · [angular](./components/carousel/examples-angular/page.mdx) · [vue](./components/carousel/examples-vue/page.mdx)
- **checkbox** — [api](./components/checkbox/api/page.mdx) · [introduction](./components/checkbox/introduction/page.mdx) · [usage](./components/checkbox/usage/page.mdx) · [accessibility](./components/checkbox/accessibility/page.mdx) · [examples](./components/checkbox/examples/page.mdx) · [react](./components/checkbox/examples-react/page.mdx) · [angular](./components/checkbox/examples-angular/page.mdx) · [vue](./components/checkbox/examples-vue/page.mdx)
- **crest** — [api](./components/crest/api/page.mdx) · [introduction](./components/crest/introduction/page.mdx) · [usage](./components/crest/usage/page.mdx) · [accessibility](./components/crest/accessibility/page.mdx) · [examples](./components/crest/examples/page.mdx) · [react](./components/crest/examples-react/page.mdx) · [angular](./components/crest/examples-angular/page.mdx) · [vue](./components/crest/examples-vue/page.mdx)
- **display** — [api](./components/display/api/page.mdx) · [introduction](./components/display/introduction/page.mdx) · [usage](./components/display/usage/page.mdx) · [accessibility](./components/display/accessibility/page.mdx) · [examples](./components/display/examples/page.mdx) · [react](./components/display/examples-react/page.mdx) · [angular](./components/display/examples-angular/page.mdx) · [vue](./components/display/examples-vue/page.mdx)
- **divider** — [api](./components/divider/api/page.mdx) · [introduction](./components/divider/introduction/page.mdx) · [usage](./components/divider/usage/page.mdx) · [accessibility](./components/divider/accessibility/page.mdx) · [examples](./components/divider/examples/page.mdx) · [react](./components/divider/examples-react/page.mdx) · [angular](./components/divider/examples-angular/page.mdx) · [vue](./components/divider/examples-vue/page.mdx)
- **drilldown** — [api](./components/drilldown/api/page.mdx) · [introduction](./components/drilldown/introduction/page.mdx) · [usage](./components/drilldown/usage/page.mdx) · [accessibility](./components/drilldown/accessibility/page.mdx) · [examples](./components/drilldown/examples/page.mdx) · [react](./components/drilldown/examples-react/page.mdx) · [angular](./components/drilldown/examples-angular/page.mdx) · [vue](./components/drilldown/examples-vue/page.mdx)
- **fieldset** — [api](./components/fieldset/api/page.mdx) · [introduction](./components/fieldset/introduction/page.mdx) · [usage](./components/fieldset/usage/page.mdx) · [accessibility](./components/fieldset/accessibility/page.mdx) · [examples](./components/fieldset/examples/page.mdx) · [react](./components/fieldset/examples-react/page.mdx) · [angular](./components/fieldset/examples-angular/page.mdx) · [vue](./components/fieldset/examples-vue/page.mdx)
- **flag** — [api](./components/flag/api/page.mdx) · [introduction](./components/flag/introduction/page.mdx) · [usage](./components/flag/usage/page.mdx) · [accessibility](./components/flag/accessibility/page.mdx) · [examples](./components/flag/examples/page.mdx) · [react](./components/flag/examples-react/page.mdx) · [angular](./components/flag/examples-angular/page.mdx) · [vue](./components/flag/examples-vue/page.mdx)
- **flyout** — [api](./components/flyout/api/page.mdx) · [introduction](./components/flyout/introduction/page.mdx) · [usage](./components/flyout/usage/page.mdx) · [accessibility](./components/flyout/accessibility/page.mdx) · [examples](./components/flyout/examples/page.mdx) · [react](./components/flyout/examples-react/page.mdx) · [angular](./components/flyout/examples-angular/page.mdx) · [vue](./components/flyout/examples-vue/page.mdx)
- **heading** — [api](./components/heading/api/page.mdx) · [introduction](./components/heading/introduction/page.mdx) · [usage](./components/heading/usage/page.mdx) · [accessibility](./components/heading/accessibility/page.mdx) · [examples](./components/heading/examples/page.mdx) · [react](./components/heading/examples-react/page.mdx) · [angular](./components/heading/examples-angular/page.mdx) · [vue](./components/heading/examples-vue/page.mdx)
- **icon** — [api](./components/icon/api/page.mdx) · [introduction](./components/icon/introduction/page.mdx) · [usage](./components/icon/usage/page.mdx) · [accessibility](./components/icon/accessibility/page.mdx) · [examples](./components/icon/examples/page.mdx) · [react](./components/icon/examples-react/page.mdx) · [angular](./components/icon/examples-angular/page.mdx) · [vue](./components/icon/examples-vue/page.mdx)
- **inline-notification** — [api](./components/inline-notification/api/page.mdx) · [introduction](./components/inline-notification/introduction/page.mdx) · [usage](./components/inline-notification/usage/page.mdx) · [accessibility](./components/inline-notification/accessibility/page.mdx) · [examples](./components/inline-notification/examples/page.mdx) · [react](./components/inline-notification/examples-react/page.mdx) · [angular](./components/inline-notification/examples-angular/page.mdx) · [vue](./components/inline-notification/examples-vue/page.mdx)
- **input-date** — [api](./components/input-date/api/page.mdx) · [introduction](./components/input-date/introduction/page.mdx) · [usage](./components/input-date/usage/page.mdx) · [accessibility](./components/input-date/accessibility/page.mdx) · [examples](./components/input-date/examples/page.mdx) · [react](./components/input-date/examples-react/page.mdx) · [angular](./components/input-date/examples-angular/page.mdx) · [vue](./components/input-date/examples-vue/page.mdx)
- **input-email** — [api](./components/input-email/api/page.mdx) · [introduction](./components/input-email/introduction/page.mdx) · [usage](./components/input-email/usage/page.mdx) · [accessibility](./components/input-email/accessibility/page.mdx) · [examples](./components/input-email/examples/page.mdx) · [react](./components/input-email/examples-react/page.mdx) · [angular](./components/input-email/examples-angular/page.mdx) · [vue](./components/input-email/examples-vue/page.mdx)
- **input-month** — [api](./components/input-month/api/page.mdx) · [introduction](./components/input-month/introduction/page.mdx) · [usage](./components/input-month/usage/page.mdx) · [accessibility](./components/input-month/accessibility/page.mdx) · [examples](./components/input-month/examples/page.mdx) · [react](./components/input-month/examples-react/page.mdx) · [angular](./components/input-month/examples-angular/page.mdx) · [vue](./components/input-month/examples-vue/page.mdx)
- **input-number** — [api](./components/input-number/api/page.mdx) · [introduction](./components/input-number/introduction/page.mdx) · [usage](./components/input-number/usage/page.mdx) · [accessibility](./components/input-number/accessibility/page.mdx) · [examples](./components/input-number/examples/page.mdx) · [react](./components/input-number/examples-react/page.mdx) · [angular](./components/input-number/examples-angular/page.mdx) · [vue](./components/input-number/examples-vue/page.mdx)
- **input-password** — [api](./components/input-password/api/page.mdx) · [introduction](./components/input-password/introduction/page.mdx) · [usage](./components/input-password/usage/page.mdx) · [accessibility](./components/input-password/accessibility/page.mdx) · [examples](./components/input-password/examples/page.mdx) · [react](./components/input-password/examples-react/page.mdx) · [angular](./components/input-password/examples-angular/page.mdx) · [vue](./components/input-password/examples-vue/page.mdx)
- **input-search** — [api](./components/input-search/api/page.mdx) · [introduction](./components/input-search/introduction/page.mdx) · [usage](./components/input-search/usage/page.mdx) · [accessibility](./components/input-search/accessibility/page.mdx) · [examples](./components/input-search/examples/page.mdx) · [react](./components/input-search/examples-react/page.mdx) · [angular](./components/input-search/examples-angular/page.mdx) · [vue](./components/input-search/examples-vue/page.mdx)
- **input-tel** — [api](./components/input-tel/api/page.mdx) · [introduction](./components/input-tel/introduction/page.mdx) · [usage](./components/input-tel/usage/page.mdx) · [accessibility](./components/input-tel/accessibility/page.mdx) · [examples](./components/input-tel/examples/page.mdx) · [react](./components/input-tel/examples-react/page.mdx) · [angular](./components/input-tel/examples-angular/page.mdx) · [vue](./components/input-tel/examples-vue/page.mdx)
- **input-text** — [api](./components/input-text/api/page.mdx) · [introduction](./components/input-text/introduction/page.mdx) · [usage](./components/input-text/usage/page.mdx) · [accessibility](./components/input-text/accessibility/page.mdx) · [examples](./components/input-text/examples/page.mdx) · [react](./components/input-text/examples-react/page.mdx) · [angular](./components/input-text/examples-angular/page.mdx) · [vue](./components/input-text/examples-vue/page.mdx)
- **input-time** — [api](./components/input-time/api/page.mdx) · [introduction](./components/input-time/introduction/page.mdx) · [usage](./components/input-time/usage/page.mdx) · [accessibility](./components/input-time/accessibility/page.mdx) · [examples](./components/input-time/examples/page.mdx) · [react](./components/input-time/examples-react/page.mdx) · [angular](./components/input-time/examples-angular/page.mdx) · [vue](./components/input-time/examples-vue/page.mdx)
- **input-url** — [api](./components/input-url/api/page.mdx) · [introduction](./components/input-url/introduction/page.mdx) · [usage](./components/input-url/usage/page.mdx) · [accessibility](./components/input-url/accessibility/page.mdx) · [examples](./components/input-url/examples/page.mdx) · [react](./components/input-url/examples-react/page.mdx) · [angular](./components/input-url/examples-angular/page.mdx) · [vue](./components/input-url/examples-vue/page.mdx)
- **input-week** — [api](./components/input-week/api/page.mdx) · [introduction](./components/input-week/introduction/page.mdx) · [usage](./components/input-week/usage/page.mdx) · [accessibility](./components/input-week/accessibility/page.mdx) · [examples](./components/input-week/examples/page.mdx) · [react](./components/input-week/examples-react/page.mdx) · [angular](./components/input-week/examples-angular/page.mdx) · [vue](./components/input-week/examples-vue/page.mdx)
- **link** — [api](./components/link/api/page.mdx) · [introduction](./components/link/introduction/page.mdx) · [usage](./components/link/usage/page.mdx) · [accessibility](./components/link/accessibility/page.mdx) · [examples](./components/link/examples/page.mdx) · [react](./components/link/examples-react/page.mdx) · [angular](./components/link/examples-angular/page.mdx) · [vue](./components/link/examples-vue/page.mdx)
- **link-pure** — [api](./components/link-pure/api/page.mdx) · [introduction](./components/link-pure/introduction/page.mdx) · [usage](./components/link-pure/usage/page.mdx) · [accessibility](./components/link-pure/accessibility/page.mdx) · [examples](./components/link-pure/examples/page.mdx) · [react](./components/link-pure/examples-react/page.mdx) · [angular](./components/link-pure/examples-angular/page.mdx) · [vue](./components/link-pure/examples-vue/page.mdx)
- **link-tile** — [api](./components/link-tile/api/page.mdx) · [introduction](./components/link-tile/introduction/page.mdx) · [usage](./components/link-tile/usage/page.mdx) · [accessibility](./components/link-tile/accessibility/page.mdx) · [examples](./components/link-tile/examples/page.mdx) · [react](./components/link-tile/examples-react/page.mdx) · [angular](./components/link-tile/examples-angular/page.mdx) · [vue](./components/link-tile/examples-vue/page.mdx)
- **link-tile-product** — [api](./components/link-tile-product/api/page.mdx) · [introduction](./components/link-tile-product/introduction/page.mdx) · [usage](./components/link-tile-product/usage/page.mdx) · [accessibility](./components/link-tile-product/accessibility/page.mdx) · [examples](./components/link-tile-product/examples/page.mdx) · [react](./components/link-tile-product/examples-react/page.mdx) · [angular](./components/link-tile-product/examples-angular/page.mdx) · [vue](./components/link-tile-product/examples-vue/page.mdx)
- **modal** — [api](./components/modal/api/page.mdx) · [introduction](./components/modal/introduction/page.mdx) · [usage](./components/modal/usage/page.mdx) · [accessibility](./components/modal/accessibility/page.mdx) · [examples](./components/modal/examples/page.mdx) · [react](./components/modal/examples-react/page.mdx) · [angular](./components/modal/examples-angular/page.mdx) · [vue](./components/modal/examples-vue/page.mdx)
- **model-signature** — [api](./components/model-signature/api/page.mdx) · [introduction](./components/model-signature/introduction/page.mdx) · [usage](./components/model-signature/usage/page.mdx) · [accessibility](./components/model-signature/accessibility/page.mdx) · [examples](./components/model-signature/examples/page.mdx) · [react](./components/model-signature/examples-react/page.mdx) · [angular](./components/model-signature/examples-angular/page.mdx) · [vue](./components/model-signature/examples-vue/page.mdx)
- **multi-select** — [api](./components/multi-select/api/page.mdx) · [introduction](./components/multi-select/introduction/page.mdx) · [usage](./components/multi-select/usage/page.mdx) · [accessibility](./components/multi-select/accessibility/page.mdx) · [examples](./components/multi-select/examples/page.mdx) · [react](./components/multi-select/examples-react/page.mdx) · [angular](./components/multi-select/examples-angular/page.mdx) · [vue](./components/multi-select/examples-vue/page.mdx)
- **pagination** — [api](./components/pagination/api/page.mdx) · [introduction](./components/pagination/introduction/page.mdx) · [usage](./components/pagination/usage/page.mdx) · [accessibility](./components/pagination/accessibility/page.mdx) · [examples](./components/pagination/examples/page.mdx) · [react](./components/pagination/examples-react/page.mdx) · [angular](./components/pagination/examples-angular/page.mdx) · [vue](./components/pagination/examples-vue/page.mdx)
- **pin-code** — [api](./components/pin-code/api/page.mdx) · [introduction](./components/pin-code/introduction/page.mdx) · [usage](./components/pin-code/usage/page.mdx) · [accessibility](./components/pin-code/accessibility/page.mdx) · [examples](./components/pin-code/examples/page.mdx) · [react](./components/pin-code/examples-react/page.mdx) · [angular](./components/pin-code/examples-angular/page.mdx) · [vue](./components/pin-code/examples-vue/page.mdx)
- **popover** — [api](./components/popover/api/page.mdx) · [introduction](./components/popover/introduction/page.mdx) · [usage](./components/popover/usage/page.mdx) · [accessibility](./components/popover/accessibility/page.mdx) · [examples](./components/popover/examples/page.mdx) · [react](./components/popover/examples-react/page.mdx) · [angular](./components/popover/examples-angular/page.mdx) · [vue](./components/popover/examples-vue/page.mdx)
- **radio-group** — [api](./components/radio-group/api/page.mdx) · [introduction](./components/radio-group/introduction/page.mdx) · [usage](./components/radio-group/usage/page.mdx) · [accessibility](./components/radio-group/accessibility/page.mdx) · [examples](./components/radio-group/examples/page.mdx) · [react](./components/radio-group/examples-react/page.mdx) · [angular](./components/radio-group/examples-angular/page.mdx) · [vue](./components/radio-group/examples-vue/page.mdx)
- **scroller** — [api](./components/scroller/api/page.mdx) · [introduction](./components/scroller/introduction/page.mdx) · [usage](./components/scroller/usage/page.mdx) · [accessibility](./components/scroller/accessibility/page.mdx) · [examples](./components/scroller/examples/page.mdx) · [react](./components/scroller/examples-react/page.mdx) · [angular](./components/scroller/examples-angular/page.mdx) · [vue](./components/scroller/examples-vue/page.mdx)
- **segmented-control** — [api](./components/segmented-control/api/page.mdx) · [introduction](./components/segmented-control/introduction/page.mdx) · [usage](./components/segmented-control/usage/page.mdx) · [accessibility](./components/segmented-control/accessibility/page.mdx) · [examples](./components/segmented-control/examples/page.mdx) · [react](./components/segmented-control/examples-react/page.mdx) · [angular](./components/segmented-control/examples-angular/page.mdx) · [vue](./components/segmented-control/examples-vue/page.mdx)
- **select** — [api](./components/select/api/page.mdx) · [introduction](./components/select/introduction/page.mdx) · [usage](./components/select/usage/page.mdx) · [accessibility](./components/select/accessibility/page.mdx) · [examples](./components/select/examples/page.mdx) · [react](./components/select/examples-react/page.mdx) · [angular](./components/select/examples-angular/page.mdx) · [vue](./components/select/examples-vue/page.mdx)
- **sheet** — [api](./components/sheet/api/page.mdx) · [introduction](./components/sheet/introduction/page.mdx) · [usage](./components/sheet/usage/page.mdx) · [accessibility](./components/sheet/accessibility/page.mdx) · [examples](./components/sheet/examples/page.mdx) · [react](./components/sheet/examples-react/page.mdx) · [angular](./components/sheet/examples-angular/page.mdx) · [vue](./components/sheet/examples-vue/page.mdx)
- **spinner** — [api](./components/spinner/api/page.mdx) · [introduction](./components/spinner/introduction/page.mdx) · [usage](./components/spinner/usage/page.mdx) · [accessibility](./components/spinner/accessibility/page.mdx) · [examples](./components/spinner/examples/page.mdx) · [react](./components/spinner/examples-react/page.mdx) · [angular](./components/spinner/examples-angular/page.mdx) · [vue](./components/spinner/examples-vue/page.mdx)
- **stepper-horizontal** — [api](./components/stepper-horizontal/api/page.mdx) · [introduction](./components/stepper-horizontal/introduction/page.mdx) · [usage](./components/stepper-horizontal/usage/page.mdx) · [accessibility](./components/stepper-horizontal/accessibility/page.mdx) · [examples](./components/stepper-horizontal/examples/page.mdx) · [react](./components/stepper-horizontal/examples-react/page.mdx) · [angular](./components/stepper-horizontal/examples-angular/page.mdx) · [vue](./components/stepper-horizontal/examples-vue/page.mdx)
- **switch** — [api](./components/switch/api/page.mdx) · [introduction](./components/switch/introduction/page.mdx) · [usage](./components/switch/usage/page.mdx) · [accessibility](./components/switch/accessibility/page.mdx) · [examples](./components/switch/examples/page.mdx) · [react](./components/switch/examples-react/page.mdx) · [angular](./components/switch/examples-angular/page.mdx) · [vue](./components/switch/examples-vue/page.mdx)
- **table** — [api](./components/table/api/page.mdx) · [introduction](./components/table/introduction/page.mdx) · [usage](./components/table/usage/page.mdx) · [accessibility](./components/table/accessibility/page.mdx) · [examples](./components/table/examples/page.mdx) · [react](./components/table/examples-react/page.mdx) · [angular](./components/table/examples-angular/page.mdx) · [vue](./components/table/examples-vue/page.mdx)
- **tabs** — [api](./components/tabs/api/page.mdx) · [introduction](./components/tabs/introduction/page.mdx) · [usage](./components/tabs/usage/page.mdx) · [accessibility](./components/tabs/accessibility/page.mdx) · [examples](./components/tabs/examples/page.mdx) · [react](./components/tabs/examples-react/page.mdx) · [angular](./components/tabs/examples-angular/page.mdx) · [vue](./components/tabs/examples-vue/page.mdx)
- **tabs-bar** — [api](./components/tabs-bar/api/page.mdx) · [introduction](./components/tabs-bar/introduction/page.mdx) · [usage](./components/tabs-bar/usage/page.mdx) · [accessibility](./components/tabs-bar/accessibility/page.mdx) · [examples](./components/tabs-bar/examples/page.mdx) · [react](./components/tabs-bar/examples-react/page.mdx) · [angular](./components/tabs-bar/examples-angular/page.mdx) · [vue](./components/tabs-bar/examples-vue/page.mdx)
- **tag** — [api](./components/tag/api/page.mdx) · [introduction](./components/tag/introduction/page.mdx) · [usage](./components/tag/usage/page.mdx) · [accessibility](./components/tag/accessibility/page.mdx) · [examples](./components/tag/examples/page.mdx) · [react](./components/tag/examples-react/page.mdx) · [angular](./components/tag/examples-angular/page.mdx) · [vue](./components/tag/examples-vue/page.mdx)
- **tag-dismissible** — [api](./components/tag-dismissible/api/page.mdx) · [introduction](./components/tag-dismissible/introduction/page.mdx) · [usage](./components/tag-dismissible/usage/page.mdx) · [accessibility](./components/tag-dismissible/accessibility/page.mdx) · [examples](./components/tag-dismissible/examples/page.mdx) · [react](./components/tag-dismissible/examples-react/page.mdx) · [angular](./components/tag-dismissible/examples-angular/page.mdx) · [vue](./components/tag-dismissible/examples-vue/page.mdx)
- **text** — [api](./components/text/api/page.mdx) · [introduction](./components/text/introduction/page.mdx) · [usage](./components/text/usage/page.mdx) · [accessibility](./components/text/accessibility/page.mdx) · [examples](./components/text/examples/page.mdx) · [react](./components/text/examples-react/page.mdx) · [angular](./components/text/examples-angular/page.mdx) · [vue](./components/text/examples-vue/page.mdx)
- **text-list** — [api](./components/text-list/api/page.mdx) · [introduction](./components/text-list/introduction/page.mdx) · [usage](./components/text-list/usage/page.mdx) · [accessibility](./components/text-list/accessibility/page.mdx) · [examples](./components/text-list/examples/page.mdx) · [react](./components/text-list/examples-react/page.mdx) · [angular](./components/text-list/examples-angular/page.mdx) · [vue](./components/text-list/examples-vue/page.mdx)
- **textarea** — [api](./components/textarea/api/page.mdx) · [introduction](./components/textarea/introduction/page.mdx) · [usage](./components/textarea/usage/page.mdx) · [accessibility](./components/textarea/accessibility/page.mdx) · [examples](./components/textarea/examples/page.mdx) · [react](./components/textarea/examples-react/page.mdx) · [angular](./components/textarea/examples-angular/page.mdx) · [vue](./components/textarea/examples-vue/page.mdx)
- **toast** — [api](./components/toast/api/page.mdx) · [introduction](./components/toast/introduction/page.mdx) · [usage](./components/toast/usage/page.mdx) · [accessibility](./components/toast/accessibility/page.mdx) · [examples](./components/toast/examples/page.mdx) · [react](./components/toast/examples-react/page.mdx) · [angular](./components/toast/examples-angular/page.mdx) · [vue](./components/toast/examples-vue/page.mdx)
- **wordmark** — [api](./components/wordmark/api/page.mdx) · [introduction](./components/wordmark/introduction/page.mdx) · [usage](./components/wordmark/usage/page.mdx) · [accessibility](./components/wordmark/accessibility/page.mdx) · [examples](./components/wordmark/examples/page.mdx) · [react](./components/wordmark/examples-react/page.mdx) · [angular](./components/wordmark/examples-angular/page.mdx) · [vue](./components/wordmark/examples-vue/page.mdx)

General components entry point: [components/introduction/page.mdx](./components/introduction/page.mdx).

## Patterns

Composed UI built from multiple components.

- [ai-tag](./patterns/ai-tag/page.mdx)
- [footer](./patterns/footer/page.mdx)
- [forms](./patterns/forms/page.mdx)
- [header](./patterns/header/page.mdx)
- [notifications](./patterns/notifications/page.mdx)

## Partials

`<head>` partials (preload fonts, icons, chunks, loader script).

- [introduction](./partials/introduction/page.mdx)
- [font-links](./partials/font-links/page.mdx)
- [icon-links](./partials/icon-links/page.mdx)
- [component-chunk-links](./partials/component-chunk-links/page.mdx)
- [meta-tags-and-icon-links](./partials/meta-tags-and-icon-links/page.mdx)
- [loader-script](./partials/loader-script/page.mdx)

## Tokens

Design tokens — source of truth for theming.

- [introduction](./tokens/introduction/page.mdx)
- [color](./tokens/color/page.mdx)
- [spacing](./tokens/spacing/page.mdx)
- [font](./tokens/font/page.mdx)
- [border](./tokens/border/page.mdx)
- [shadow](./tokens/shadow/page.mdx)
- [gradient](./tokens/gradient/page.mdx)
- [motion](./tokens/motion/page.mdx)
- [blur](./tokens/blur/page.mdx)
- [breakpoint](./tokens/breakpoint/page.mdx)

## Stylesheets

Global stylesheets shipped by PDS.

- [introduction](./stylesheets/introduction/page.mdx)
- [font-face](./stylesheets/font-face/page.mdx)
- [normalize](./stylesheets/normalize/page.mdx)
- [color-scheme](./stylesheets/color-scheme/page.mdx)
- [css-variables](./stylesheets/css-variables/page.mdx)

## Styling integrations

- [SCSS](./scss/)
- [Emotion](./emotion/)
- [vanilla-extract](./vanilla-extract/)
- [Tailwind CSS](./tailwindcss/)

## Templates

Page / layout templates: see the [templates folder](./templates/) (e.g. `admin-panel/`, `landing-page/`).

## Must-know (cross-cutting essentials)

- [accessibility](./must-know/accessibility/page.mdx)
- [browser-compatibility](./must-know/browser-compatibility/page.mdx)
- [definition-of-done](./must-know/definition-of-done/page.mdx)
- [initialization](./must-know/initialization/page.mdx)
- [performance](./must-know/performance/page.mdx)
- [security](./must-know/security/page.mdx)
- [theme](./must-know/theme/page.mdx)
- [versioning](./must-know/versioning/page.mdx)

## Developing (framework integration)

Each framework folder contains the same sub-topics (`getting-started/`, `advanced/`, `demo/`, `faq/`, `form/`, `testing/` where applicable), each with a `page.mdx`.

- [introduction](./developing/introduction/page.mdx)
- [components-ready](./developing/components-ready/page.mdx)
- [next-js](./developing/next-js/)
- [react](./developing/react/)
- [react-router](./developing/react-router/)
- [remix](./developing/remix/)
- [angular](./developing/angular/)
- [vue](./developing/vue/)
- [astro](./developing/astro/)
- [vanilla-js](./developing/vanilla-js/)

## Other top-level topics

- [AG Grid integration](./ag-grid/)
- [Designing / Figma / UX guidance](./designing/)
- [Accessibility statement](./accessibility-statement/)
- [License](./license/)
- [Help / FAQ / troubleshooting](./help/)
- [News / release notes / changelog](./news/)

## Routing cheat sheet

| Question is about… | Open |
| --- | --- |
| A specific component (`p-button`, `p-modal`, …) | The matching entry in [Component index](#component-index) |
| Composed UI (forms, header, footer, notifications, ai-tag) | [Patterns](#patterns) |
| `<head>` setup, preloading fonts/icons/chunks, loader script | [Partials](#partials) |
| Theming, colors, spacing, typography, radii, shadows, motion | [Tokens](#tokens) |
| Global CSS shipped by PDS | [Stylesheets](#stylesheets) |
| Styling integration with SCSS / Emotion / vanilla-extract / Tailwind | [Styling integrations](#styling-integrations) |
| Page or layout scaffolding | [Templates](#templates) |
| Accessibility, browser support, performance, security, theme, versioning, initialization, definition-of-done | [Must-know](#must-know-cross-cutting-essentials) |
| Framework integration *beyond* first-time install | [Developing](#developing-framework-integration--not-first-time-install) |
| First-time install / integration | `porsche-design-system-install` skill |
| PDS + AG Grid | [ag-grid/](./ag-grid/) |
| Figma / design tokens for designers / UX | [designing/](./designing/) |
| Official a11y conformance statement | [accessibility-statement/](./accessibility-statement/) |
| Licensing | [license/](./license/) |
| FAQ / troubleshooting | [help/](./help/) |
| Release notes / changelog | [news/](./news/) |

## Rules

- Always ground answers in `page.mdx` content and cite the exact relative link(s) you used.
- Never fabricate component props, events, slots, or token names — verify each in the corresponding `api/page.mdx` or `tokens/<topic>/page.mdx`.
- If the docs do not contain the requested information, say so explicitly instead of guessing from general PDS knowledge.
- For installation/setup requests, hand off to the `porsche-design-system-install` skill rather than reading `./developing/` yourself.

