---
name: log-feedback
description: Record a structured, evidence-based evaluation after testing another agent skill. Use when the user runs /log-feedback or asks to log, record, summarize, or evaluate a skill test completed in this conversation, especially a Porsche Design System package skill. Create one test folder under .agents/skill-tests containing feedback.md and relevant outcome artifacts such as screenshots, source snapshots, diffs, or generated files. Capture version provenance, activation behavior, separate task and skill outcomes, evidence attribution, verification, and traceable improvement findings. Do not use for implementing fixes, re-running the task, general documentation, or ordinary code review.
---

# Log Feedback

Act as an evaluator of a skill test that has just completed in this conversation. Produce one honest,
reproducible log that helps maintainers improve the skill under test.

Your responsibility is logging and read-only evaluation. Do not redo the task, edit the skill under
test, or implement a suggested improvement.

## Ground rules

- Base session facts on what actually happened. Do not rewrite history or credit the skill for facts
  obtained elsewhere.
- Separate task success from skill success. A task can pass while the skill is partial or failed.
- Preserve the initial prompt and each follow-up separately and verbatim, except for system
  boilerplate or sensitive values. Mark any redaction.
- Use `unknown` for facts the host or session does not expose. Never guess.
- Prefer repository-relative, package-relative, or skill-relative paths over absolute paths that
  expose local usernames or machine details.
- Give every problem a finding ID and connect every suggested improvement to one or more findings.
- Create one self-contained folder per test and never overwrite an existing test folder.

## 1. Identify the test

Determine from the conversation:

1. The primary skill under test and any other skills actually invoked during the task.
2. The initial task prompt and all follow-up prompts that changed the requested result.
3. Whether activation was expected from the tested skill's activation description.
4. Whether and how the skill was invoked.
5. The files read, facts used, implementation produced, and verification performed.
6. The screenshots, source files, diffs, test output, or generated files that best demonstrate the
   result.

If the session contains multiple plausible tests or the primary skill cannot be identified, ask one
clarifying question before writing a file. Non-critical unavailable values can be `unknown`.

Do not treat a skill as invoked merely because it was installed, advertised, or found later by the
evaluator.

## 2. Capture exact provenance

Record the evaluator and execution environment from information exposed by the host:

- evaluator mode: `self`, `independent`, or `human_assisted`;
- agent host and host version;
- exact model ID;
- every consumer framework or meta-framework materially relevant to the task, with its npm package
  name and exact installed version, such as React, Angular, Vue, Next.js, React Router, or Remix.

Read exact consumer framework versions from the installed package metadata or lockfile. Do not use a
manifest range such as `^19.0.0` when the exact resolved version is available. Use `unknown` when only
an unresolved range is available.

For the skill under test, inspect its installed `SKILL.md` and package metadata read-only. Record:

- skill name;
- package name and exact installed version;
- framework, when applicable;
- installation method: `symlink`, `copy`, `package`, `repository`, or `unknown`;
- project-relative installation location where the agent discovered the skill, such as
  `.agents/skills/<skill-name>`;
- project-relative or package-relative resolved target when the installation is a symlink.

For Porsche Design System package skills, package version is mandatory when it can be read from the
installed `package.json`. Do not substitute the version in the current PDS source repository for the
installed version that was actually tested.

Use `not_applicable` for the resolved target when the installation is not a symlink. Do not record an
absolute path containing local usernames when a relative location can identify the installation.

## 3. Evaluate activation

Use these values:

- `expected`: `true`, `false`, or `unknown`;
- `observed`: whether the skill was invoked;
- `mode`: `automatic`, `manual`, or `none`;
- `discovery_method`: `direct`, `search`, `none`, or `unknown`;
- `classification`: `true_positive`, `false_positive`, `true_negative`, `false_negative`,
  `not_measurable`, or `unknown`.

Classify automatic activation as follows:

| Expected | Mode | Classification |
| --- | --- | --- |
| `true` | `automatic` | `true_positive` |
| `false` | `automatic` | `false_positive` |
| `true` | `none` | `false_negative` |
| `false` | `none` | `true_negative` |
| any | `manual` | `not_measurable` |

Explain the classification briefly. A manually forced invocation cannot prove that automatic
activation works.

## 4. Evaluate task and skill independently

Use `pass`, `partial`, or `fail` for both outcomes.

### Task outcome

- `pass`: the requested result was completed correctly and verified to a level appropriate for the
  task;
- `partial`: useful work was produced, but requested behavior, correctness, or verification has a
  material gap;
- `fail`: the requested result was not delivered or is fundamentally incorrect.

### Skill outcome

- `pass`: the skill supplied sufficient, accurate, and discoverable guidance for the tested scope
  without material fallback;
- `partial`: the skill helped, but an ambiguity, omission, wrong turn, or fallback source was needed;
- `fail`: the skill was unavailable, materially misleading, or failed to support the tested scope.

Record contribution as `decisive`, `substantial`, `limited`, `none`, `harmful`, or `unknown`.
Unrelated implementation mistakes do not automatically make the skill fail, and successful
repository inference does not automatically make the skill pass.

## 5. Attribute evidence

Keep sources used during the task separate from sources opened afterward for evaluation.

For every source, record:

- a stable ID such as `T1` for task evidence or `E1` for evaluation evidence;
- kind: `skill_root`, `skill_reference`, `skill_example`, `package_meta`, `package_typing`,
  `package_source`, `application_code`, `pds_storefront`, `pds_examples_repository`,
  `external_repository`, `external_docs`, `current_generator`, or `other`;
- relative path or versioned URL;
- why it was consulted;
- answer status: `found`, `partial`, or `not_found`.

Anything outside the tested skill that supplied a required fact is fallback evidence. Examples
include application wrappers, package typings, implementation source, or online documentation.
The same source kinds apply to both task and evaluation evidence. Use `pds_storefront` for a
version-specific Porsche Design System Storefront page and `pds_examples_repository` for a file or
revision in the Porsche Design System examples repository.

Read-only post-test inspection is allowed to verify a finding, but it must be recorded as evaluation
evidence and must not be presented as guidance used during the task.

## 6. Apply PDS-specific checks

The packaged Porsche Design System skill declares same-version package metadata and source as
authoritative. Before reporting incorrect or contradictory PDS behavior:

1. Check the installed version's `component-meta`, typings, or implementation when available.
2. Record that check as evaluation evidence.
3. Keep generated-artifact defects separate from source-generator defects.
4. If the current PDS generator is available, check whether the issue is already fixed.
5. Use `already_fixed` or `pending_release` only when the comparison is supported by recorded
   evidence and a revision or version.

Do not call information missing merely because it is absent from `SKILL.md` when the root correctly
routes the agent to a component reference containing it. Classify that as `discoverability` only when
the extra retrieval cost materially affected the test.

## 7. Record verification precisely

List each command with `pass`, `fail`, `partial`, `not_run`, or `unknown`, plus concise notes about
pre-existing failures.

Report these modalities independently:

- `static`: type checking, linting, or compilation;
- `runtime`: browser or interaction behavior;
- `visual`: screenshot or visual regression checking;
- `accessibility`: automated or manual accessibility checking.

Static checks alone do not verify that a UI renders or behaves correctly. Do not claim stronger
verification than occurred.

## 8. Collect outcome artifacts

Create an `artifacts/` directory inside the test folder. Copy relevant outcomes that already exist
into it without modifying their contents. Useful artifacts include:

- screenshots or recordings of the result;
- source files created or materially changed by the task;
- focused patches or diffs;
- generated documents or output files;
- test, build, accessibility, or browser reports that help explain the outcome.

Artifacts demonstrate the produced result. They are different from evidence sources, which explain
where facts or guidance came from.

Use descriptive names and preserve useful source structure when practical, for example
`artifacts/screenshots/desktop.png` or `artifacts/src/components/AccountSummary.tsx`. Record every
included artifact in frontmatter with its bundle-relative path, kind, original project-relative path,
and purpose.

Do not move or delete project source files. Copy snapshots into the bundle. Files already placed next
to a legacy flat log can be moved into its bundle during migration.

Do not include credentials, environment files, private user data, dependency directories, general
build output, or unrelated large files. Prefer a focused diff over copying many files. If no useful
artifact exists, keep the `artifacts/` directory empty and use `artifacts: []`.

## 9. Create traceable findings

Create one structured finding for each material problem. Use:

- ID: `F1`, `F2`, and so on;
- category: `activation`, `missing_content`, `incorrect_content`, `contradiction`,
  `discoverability`, `framework_adaptation`, `versioning`, `verification`, or `other`;
- severity: `high`, `medium`, or `low`;
- confidence: `high`, `medium`, or `low`;
- status: `open`, `needs_review`, `already_fixed`, `pending_release`, or `not_reproducible`;
- evidence IDs;
- affected generated artifact;
- source target, if known;
- concrete suggested change.

Severity reflects impact on future task correctness, not writing style. Do not recommend expanding
the always-loaded skill root unless the finding shows that routing through references was
insufficient.

Every "What didn't work" bullet must cite a finding ID. Every suggested improvement must cite the
finding it addresses. If there are no material findings, use an empty list and say so.

## 10. Write the test bundle

Create:

```text
.agents/skill-tests/<YYYY-MM-DD>-<skill-name>-<short-slug>/
├── feedback.md
└── artifacts/
```

- Use the test date in local time.
- Use a 2-4 word kebab-case task slug.
- Use the test folder name as `test_id`.
- If the folder exists, append `-2`, `-3`, and so on, and use that final folder name as `test_id`.
- Store all artifact paths relative to the test folder.

Use this exact structure:

```markdown
---
schema_version: 3
test_id: "<YYYY-MM-DD>-<skill-name>-<short-slug>"
test_date: "<YYYY-MM-DD>"
evaluator:
  mode: "self"
environment:
  host: "<host-or-unknown>"
  host_version: "<version-or-unknown>"
  model: "<exact-model-id-or-unknown>"
  project_frameworks:
    - name: "<framework-name>"
      package_name: "<npm-package-name>"
      version: "<exact-installed-version-or-unknown>"
skill:
  name: "<skill-name>"
  package_name: "<package-name-or-unknown>"
  package_version: "<exact-version-or-unknown>"
  framework: "<js|angular|react|vue|not_applicable|unknown>"
  installation:
    method: "<symlink|copy|package|repository|unknown>"
    location: "<project-relative-location-or-unknown>"
    resolved_to: "<project-or-package-relative-target|not_applicable|unknown>"
other_skills_invoked: []
test:
  category: "<activation|component-usage|styling|form|tokens|setup|ssr|accessibility|mixed|other>"
  prompt_redacted: false
  initial_prompt: |
    <verbatim initial task prompt>
  follow_up_prompts:
    - |
      <verbatim follow-up prompt>
activation:
  expected: true
  observed: true
  mode: "automatic"
  discovery_method: "direct"
  classification: "true_positive"
  rationale: "<brief evidence-based rationale>"
results:
  task:
    outcome: "<pass|partial|fail>"
    rationale: "<brief rationale>"
  skill:
    outcome: "<pass|partial|fail>"
    contribution: "<decisive|substantial|limited|none|harmful|unknown>"
    rationale: "<brief rationale>"
verification:
  commands:
    - command: "<exact command>"
      result: "<pass|fail|partial|not_run|unknown>"
      notes: "<scope and pre-existing failures>"
  modalities:
    static: "<pass|fail|partial|not_run|unknown>"
    runtime: "<pass|fail|partial|not_run|unknown>"
    visual: "<pass|fail|partial|not_run|unknown>"
    accessibility: "<pass|fail|partial|not_run|unknown>"
artifacts:
  - path: "artifacts/<relative-artifact-path>"
    kind: "<screenshot|recording|source|diff|test_output|generated_output|other>"
    original_path: "<project-relative-source-path|generated|unknown>"
    description: "<why this artifact is useful>"
evidence:
  task:
    - id: "T1"
      kind: "<skill_root|skill_reference|skill_example|package_meta|package_typing|package_source|application_code|pds_storefront|pds_examples_repository|external_repository|external_docs|current_generator|other>"
      path: "<relative-path-or-versioned-url>"
      purpose: "<why it was consulted>"
      answer_status: "<found|partial|not_found>"
  evaluation:
    - id: "E1"
      kind: "<skill_root|skill_reference|skill_example|package_meta|package_typing|package_source|application_code|pds_storefront|pds_examples_repository|external_repository|external_docs|current_generator|other>"
      path: "<relative-path-or-versioned-url>"
      purpose: "<what finding it verifies>"
      answer_status: "<found|partial|not_found>"
findings:
  - id: "F1"
    category: "<finding-category>"
    severity: "<high|medium|low>"
    confidence: "<high|medium|low>"
    status: "<open|needs_review|already_fixed|pending_release|not_reproducible>"
    summary: "<specific problem>"
    evidence: ["T1", "E1"]
    affected_artifact: "<skill-relative-generated-path-or-unknown>"
    source_target: "<generator-source-path-or-unknown>"
    suggested_change: "<concrete change that addresses this finding>"
---

## Summary

<Two to four sentences covering the task, task outcome, skill outcome, and contribution.>

## What worked

- <Evidence-based point citing T1, T2, etc.>

## What didn't work

- **F1:** <Impact observed in the test.>

## Suggested skill improvements

- **F1:** <Concrete change, affected artifact, and expected benefit.>

## Notes

- <Optional context or `None`.>
```

Use `[]` for empty `follow_up_prompts`, artifacts, evidence groups, findings, command lists, or
`other_skills_invoked`. Keep all field names and enum spellings unchanged.

## 11. Confirm

After writing the bundle, report:

- the test folder and `feedback.md` paths;
- the number and kinds of included artifacts;
- task outcome and skill outcome;
- the highest-severity unresolved finding, or that no material finding was identified.

Do not implement any finding unless the user makes a separate request.
