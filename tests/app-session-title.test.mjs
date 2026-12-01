// Copyright (C) 2026 tommy0103 and contributors.
// SPDX-License-Identifier: AGPL-3.0-only
// Added 2026-10-21 by dme2Sapphire as part of this fork.
// Modified 2026-11-04 by dme2Sapphire: cover the `session-` role prefix.

import { test } from 'node:test';
import assert from 'node:assert/strict';

import { formatSessionTitle } from '../app/src/renderer/src/session-title.mjs';

// A stored id carries obelisk's own namespace, so the harness-native id is what
// remains after that prefix is removed. These ids mirror each adapter's
// construction (`codexDbId`, `namespacedSessionId`, `piFamilySessionId`, …).
const untitled = [
  ['claude', 'a1b2c3d4-e5f6-7890-abcd-ef1234567890', '(untitled)-claude-a1b2c3d4'],
  ['codex', 'codex:01a0ecb0-ec3c-75a3-9fe6-484c18b5cb8e', '(untitled)-codex-01a0ecb0'],
  ['kimi', 'kimi:sess-abc123', '(untitled)-kimi-sess-abc'],
  ['kimi', 'kimi:session-index-1', '(untitled)-kimi-index-1'],
  ['deepseek', 'deepseek:session-d3b38794-3013-4649-b63e-aff97daa9b19:81e2b072', '(untitled)-deepseek-d3b38794'],
  ['pi', 'pi:abc%2Fdef:9f3a1b2c4d5e', '(untitled)-pi-abc%2Fde'],
  ['omp', 'omp:abc%2Fdef:9f3a1b2c4d5e', '(untitled)-omp-abc%2Fde'],
  ['deepseek', 'deepseek:tree-7:9f3a1b2c4d5e', '(untitled)-deepseek-tree-7:9'],
  ['copilot', 'copilot:chr-1:9f3a1b2c4d5e', '(untitled)-copilot-chr-1:9f'],
  ['hermes', 'hermes:h-1:9f3a1b2c4d5e', '(untitled)-hermes-h-1:9f3a'],
  ['kiro', 'kiro:conv-9:9f3a1b2c4d5e', '(untitled)-kiro-conv-9:9'],
];

test('an untitled session names its provider and the native id prefix', () => {
  for (const [source, id, expected] of untitled) {
    assert.equal(formatSessionTitle({ id, source, title: null }), expected, `${source} (${id})`);
  }
});

test('the role prefix is skipped for a source this fork does not know', () => {
  assert.equal(
    formatSessionTitle({ id: 'acme:session-9f8e7d6c:scope', source: 'acme', title: null }),
    '(untitled)-acme-9f8e7d6c');
});

test('the provider prefix is stripped even when the source differs in case', () => {
  assert.equal(
    formatSessionTitle({ id: 'codex:01a0ecb0-ec3c-75a3-9fe6-484c18b5cb8e', source: 'Codex', title: null }),
    '(untitled)-codex-01a0ecb0');
});

test('a titled session keeps its title regardless of source', () => {
  assert.equal(
    formatSessionTitle({ id: 'codex:01a0ecb0-ec3c-75a3-9fe6-484c18b5cb8e', source: 'codex', title: 'Fix the parser' }),
    'Fix the parser');
});

test('a session without an id still names its provider', () => {
  assert.equal(formatSessionTitle({ id: null, source: 'codex', title: null }), '(untitled)-codex');
});

test('a session without a source falls back to claude, matching the schema default', () => {
  assert.equal(
    formatSessionTitle({ id: 'a1b2c3d4-e5f6-7890-abcd-ef1234567890', title: null }),
    '(untitled)-claude-a1b2c3d4');
});

// Deliberate degradation: `zcode:<db-path-hash>:<native id>` puts the native id
// last, so the leading segment — and therefore this suffix — is the same for
// every session in one zcode database. Pinned so the behaviour is a choice, not
// an accident.
test('zcode leads with a database-path hash rather than the native session id', () => {
  assert.equal(
    formatSessionTitle({ id: 'zcode:9f3a1b2c4d5e:abc123', source: 'zcode', title: null }),
    '(untitled)-zcode-9f3a1b2c');
});
