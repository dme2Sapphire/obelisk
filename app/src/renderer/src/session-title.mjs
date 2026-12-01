// Copyright (C) 2026 tommy0103 and contributors.
// SPDX-License-Identifier: AGPL-3.0-only
// Added 2026-10-21 by dme2Sapphire as part of this fork; moved out of utils.js 2026-12-01.
// Modified 2026-11-04 by dme2Sapphire: skip the `session-` role prefix so the bounded id stays distinguishing.

// Matches activity-ledger.mjs's source key: trim, lowercase, default claude.
function sourceKey(session) {
  const source = typeof session?.source === 'string' ? session.source.trim().toLowerCase() : '';
  return source || 'claude';
}

// Obelisk prefixes a stored session id with its owner (`codex:<native>`,
// `pi:<native>:<scope>`), so the id the harness itself recognises is only
// recoverable by removing that prefix. `zcode` orders its segments the other way
// round, which leaves a database-path hash under this rule.
const NATIVE_ID_ROLE_PREFIX = 'session-';

function nativeSessionId(session, source) {
  const id = String(session?.id || '');
  const namespaced = id.startsWith(`${source}:`) ? id.slice(source.length + 1) : id;
  // Some harnesses (DeepSeek, Kimi) name the session `session-<uuid>`. Keeping
  // the role prefix would spend the whole display budget on a constant.
  return namespaced.startsWith(NATIVE_ID_ROLE_PREFIX)
    ? namespaced.slice(NATIVE_ID_ROLE_PREFIX.length)
    : namespaced;
}

export function formatSessionTitle(session) {
  if (session?.title) return session.title;
  const source = sourceKey(session);
  const id = nativeSessionId(session, source);
  return id ? `(untitled)-${source}-${id.slice(0, 8)}` : `(untitled)-${source}`;
}
