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

Upstream base: `f5d2cd3c46a98c173a18058cea32a25796819829` (2026-10-21,
"feat(core): add incremental OpenCode transcript provider (#237)").

## Changes

| Date | File | Change |
| --- | --- | --- |
| 2026-10-21 | `packages/core/src/providers/claude.ts` | Parse `attachment` records of type `queued_command` whose `origin.kind` is `human` as user messages, so a message sent mid-turn (e.g. after backgrounding a tool with Ctrl+X Ctrl+S) is indexed. Background task notifications share the attachment type and are excluded. |
| 2026-10-21 | `tests/claude-parse.test.mjs` | Cover the mid-turn human message, and assert that a task-notification attachment is not indexed as a user message. |
| 2026-10-21 | `app/src/renderer/src/utils.js` | Add `formatSessionTitle`: an untitled session renders as `(untitled)-<source>-<native id prefix>`, stripping obelisk's own `<source>:` namespace. |
| 2026-10-21 | `app/src/renderer/src/views/SessionList.vue` | Use `formatSessionTitle` for catalogue rows (still escaped and query-highlighted). |
| 2026-10-21 | `app/src/renderer/src/views/SessionDetail.vue` | Use `formatSessionTitle` for the detail header. |
| 2026-10-21 | `app/src/renderer/src/components/ActivityLedgerRow.vue` | Use `formatSessionTitle` for activity rows. |
| 2026-10-21 | `app/tests/electron-session-catalogue.mjs` | End-to-end assertions for the untitled-session title in the catalogue and the detail header. |
| 2026-10-21 | `tests/app-session-title.test.mjs` | New file: unit tests for `formatSessionTitle` across every provider's stored id shape. |
| 2026-11-04 | `app/src/renderer/src/utils.js` | Strip the harness's `session-` role prefix before taking the 8-character native-id prefix, so DeepSeek and Kimi untitled sessions (whose native id is `session-<uuid>`) stay distinguishable. |
| 2026-11-04 | `tests/app-session-title.test.mjs` | Cover the `session-` role prefix, including a source this fork does not know. |

## Commits on this branch

- `b78f58d` — feat(app): name the provider and native id for untitled sessions
- `96fb6fe` — fix(core): index human messages sent mid-turn
- `bf8bd3f` — fix(app): skip the session- role prefix in untitled titles

The complete corresponding source for this fork is available at
<https://github.com/dme2Sapphire/obelisk> (branch `personal`).
