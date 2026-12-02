# Fork modifications

This repository is a personal fork of
[Obelisk](https://github.com/tommy0103/obelisk) maintained by
[dme2Sapphire](https://github.com/dme2Sapphire) at
<https://github.com/dme2Sapphire/obelisk>.

The upstream work remains Copyright (C) 2026 tommy0103 and contributors. This
fork is distributed under the same license, **AGPL-3.0-only**; see
[LICENSE](LICENSE). The per-file copyright and SPDX notices are preserved.

Under AGPL-3.0 §5, this file records the files changed relative to upstream, the
date of each change, and what changed. Each modified file also carries a
prominent modification notice in its header.

Upstream base: `a5f877f041b000d23cfd37aa0888262016185274` (2026-12-01,
"fix(omp): skip session artifacts in discovery so --build publishes (#340)").

## Changes

| Date | File | Change |
| --- | --- | --- |
| 2026-10-21 | `app/src/renderer/src/session-title.mjs` | `formatSessionTitle`: an untitled session renders as `(untitled)-<source>-<native id prefix>`, stripping obelisk's own `<source>:` namespace. Moved out of `utils.js` on 2026-12-01 so the rule is testable without the browser bundle. |
| 2026-10-21 | `app/src/renderer/src/views/SessionList.vue` | Use `formatSessionTitle` for catalogue rows (still escaped and query-highlighted). |
| 2026-10-21 | `app/src/renderer/src/views/SessionDetail.vue` | Use `formatSessionTitle` for the detail header. |
| 2026-10-21 | `app/src/renderer/src/components/ActivityLedgerRow.vue` | Use `formatSessionTitle` for activity rows. |
| 2026-10-21 | `app/tests/electron-session-catalogue.mjs` | End-to-end assertions for the untitled-session title in the catalogue and the detail header. |
| 2026-10-21 | `tests/app-session-title.test.mjs` | New file: unit tests for `formatSessionTitle` across every provider's stored id shape. |
| 2026-11-04 | `app/src/renderer/src/session-title.mjs` | Strip the harness's `session-` role prefix before taking the 8-character native-id prefix, so DeepSeek and Kimi untitled sessions (whose native id is `session-<uuid>`) stay distinguishable. |
| 2026-11-04 | `tests/app-session-title.test.mjs` | Cover the `session-` role prefix, including a source this fork does not know. |

## Rebase history

- 2026-12-01: rebased onto upstream `703388d`. Dropped the fork's own Claude
  mid-turn parser change and its test (`96fb6fe`), because upstream #334 now
  ships a more complete implementation: image and mixed prompt blocks,
  fork-safe attachment identity, parent-link and Raw parity, and automatic
  replay of existing indexes.
- 2026-12-01: moved `formatSessionTitle` from `utils.js` to
  `session-title.mjs` so the rule is testable without the browser bundle;
  `utils.js` is unmodified again.
- 2026-12-02: fast-forwarded the upstream base to `a5f877f`, picking up the
  Antigravity CLI provider (#332), the OpenCode store fix (#337) and the omp
  discovery fix (#340). No fork files overlapped.

## Commits on this branch

- `25bfba7` — feat(app): name the provider and native id for untitled sessions
- `a79f611` — docs: disclose fork modifications under AGPL-3.0 §5
- `6e4af95` — fix(app): skip the session- role prefix in untitled titles
- `278cb04` — docs: record the 2026-11-04 title-prefix fix
- `529e06b` — chore: adopt the upstream Claude mid-turn fix
- `f95accc` — refactor(app): move the untitled-title rule to a pure module

The commit that updates this list is not listed in it.

The complete corresponding source for this fork is available at
<https://github.com/dme2Sapphire/obelisk> (branch `personal`).
