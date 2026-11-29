'use strict';
const test = require('node:test');
const assert = require('node:assert');
const { isMostlyEnglish } = require('../scripts/hooks/japanese-reply.js');

test('英語ばかりの返事は止める', () => {
  assert.equal(isMostlyEnglish('PR #108 is waiting on Codex. CI passed. I will merge it after the review.'), true);
});
test('日本語の返事は通す (英語の名前やコード枠が混ざっても)', () => {
  assert.equal(isMostlyEnglish('PR #108 は Codex のレビュー待ちです。\n```\nnode scripts/post.js ask file.md --dry-run\n```\n次にすること: 待つ'), false);
});
test('短い英語だけ (OK など) は止めない', () => {
  assert.equal(isMostlyEnglish('OK'), false);
});

// 2026-11-29: 短い英語の返事と、返事のとちゅうの英語を見逃していた (よしひろさん「英語になる原因根本から直してくれる？」)。
const fs = require('fs');
const os = require('os');
const path = require('path');
const { turnTexts, englishInTurn } = require('../scripts/hooks/japanese-reply.js');

test('短い英語の返事も止める (英字40字未満)', () => {
  assert.equal(isMostlyEnglish('Waiting for the Codex review.'), true);
  assert.equal(isMostlyEnglish('Now the immediate check.'), true);
});
test('「OK」「PR #41」など、ごく短いものは止めない', () => {
  assert.equal(isMostlyEnglish('OK'), false);
  assert.equal(isMostlyEnglish('PR #41'), false);
});

function transcript(entries) {
  const p = path.join(fs.mkdtempSync(path.join(os.tmpdir(), 'jr-')), 't.jsonl');
  fs.writeFileSync(p, entries.map((e) => JSON.stringify(e)).join('\n'));
  return p;
}
const user = (text) => ({ type: 'user', message: { role: 'user', content: [{ type: 'text', text }] } });
const toolResult = () => ({ type: 'user', message: { role: 'user', content: [{ type: 'tool_result', content: 'ok' }] } });
const say = (text) => ({ type: 'assistant', message: { role: 'assistant', content: [{ type: 'text', text }] } });

test('返事のとちゅうの英語も見つける (最後が日本語でも)', () => {
  const p = transcript([user('試して'), say('Now the immediate check, right after sending.'), toolResult(), say('送りました。答えを待っています。')]);
  assert.deepEqual(turnTexts({ transcript_path: p }), ['Now the immediate check, right after sending.', '送りました。答えを待っています。']);
  assert.equal(englishInTurn({ transcript_path: p }), true);
});
test('前の回の英語は数えない (今回の返事だけ見る)', () => {
  const p = transcript([user('前'), say('Waiting for the Codex review.'), user('次'), say('はい、進めます。')]);
  assert.equal(englishInTurn({ transcript_path: p }), false);
});
