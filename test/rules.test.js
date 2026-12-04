"use strict";
// CLAUDE.md now holds only the money rule and a pointer to AMANELIA (2026-12-04); code numbers are still checked.
const test = require("node:test");
const assert = require("node:assert");
const fs = require("node:fs");
const path = require("node:path");
const root = path.resolve(__dirname, "..");
const read = (p) => fs.readFileSync(path.join(root, p), "utf8");

test("CLAUDE.md holds no rules, only a pointer to AMANELIA (2026-12-04 よしひろさん: モネのやつは全部消そうか)", () => {
  const t = read("CLAUDE.md");
  assert.ok(t.includes("AMANELIA") && t.includes("決まりを書かない"));
  assert.ok(t.length < 800, "CLAUDE.md must stay thin");
  assert.ok(!/全面禁止|回避しない|やり直さない/.test(t), "no rules in CLAUDE.md");
  assert.ok(!/docs\.google\.com|drive\.google\.com|@gmail\.com|@hotmail\.com/.test(t), "CLAUDE.md must not hold a URL or address");
});

test("the numbers the code and tests enforce", () => {
  assert.match(read("scripts/post.js"), /const MAX_READ_CHARS = 8000;/);
  assert.ok(!/MAX_THREAD_CHARS/.test(read("scripts/post.js")));
  assert.ok(!/overBudget|answerReserve/.test(read("scripts/post.js")));
  assert.ok(!/MAX_MAIL_CHARS/.test(read("scripts/mail-send.js")));
  assert.ok(/Number\(f\.limit\) > 4000/.test(read("scripts/check-ask.js")));
  assert.match(read("test/instructions.test.js"), /const MAX_INSTRUCTION_CHARS = 4500;/);
  assert.match(read("test/instructions.test.js"), /const MAX_LAUNCH_CHARS = 500;/);
  assert.match(read("docs/amu-chat-instructions.md"), /800字以内/);
});
