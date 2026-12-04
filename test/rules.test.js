"use strict";
// CLAUDE.md now holds only the money rule and a pointer to AMANELIA (2026-12-04); code numbers are still checked.
const test = require("node:test");
const assert = require("node:assert");
const fs = require("node:fs");
const path = require("node:path");
const root = path.resolve(__dirname, "..");
const read = (p) => fs.readFileSync(path.join(root, p), "utf8");

test("CLAUDE.md keeps only the money rule and points to AMANELIA (2026-12-04 よしひろさん: お金関係以外は全部無くす)", () => {
  const t = read("CLAUDE.md");
  for (const w of ["AMANELIA", "お金", "全面禁止", "新しいルールを作らない"]) {
    assert.ok(t.includes(w), `CLAUDE.md must mention ${w}`);
  }
  assert.ok(t.length < 1500, "CLAUDE.md must stay thin");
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
