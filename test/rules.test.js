"use strict";
// The permanent AMONE rules (CLAUDE.md) must exist and their numbers must match what the code enforces.
const test = require("node:test");
const assert = require("node:assert");
const fs = require("node:fs");
const path = require("node:path");
const root = path.resolve(__dirname, "..");
const read = (p) => fs.readFileSync(path.join(root, p), "utf8");

test("CLAUDE.md holds the permanent rules", () => {
  const t = read("CLAUDE.md");
  for (const w of ["お金", "秘密", "回避しない", "やり直さない", "できた", "5,000字", "4,500字", "800字", "500字", "返事が来たら、その見回りの予約はすぐ止める", "時刻は日本時間だけ", "事後報告", "scripts/diagnose.js", "post.js", "consultPrNumber", "subscribe_pr_activity", "ChatGPT に聞く", "日本語だけ", "コピーできる枠", "選べる返事", "scripts/mail-send.js send", "答えは合図で拾う", "仕組みで守る", "UserPromptSubmit", "一覧の表示だけで決めない", "get_thread で直接開き"]) {
    assert.ok(t.includes(w), `CLAUDE.md must mention ${w}`);
  }
});
test("CLAUDE.md names the old-route documents so a new window does not pick them up (2026-11-28)", () => {
  const t = read("CLAUDE.md");
  for (const w of ["古い道の文書は使わない", "docs/amu-chat-instructions.md", "docs/shortcut-amu-launch.md", "docs/deployed/amu-custom-instructions.md", "スキル", "CLAUDE.md と `docs/AMONE.md` が正"]) {
    assert.ok(t.includes(w), `CLAUDE.md must mention ${w}`);
  }
});
test("CLAUDE.md says get_thread can lag too, so look again before cancelling (2026-11-28)", () => {
  const t = read("CLAUDE.md");
  assert.ok(t.includes("get_thread で開いても、見えるのが遅れることがある"));
  assert.ok(t.includes("取り消す前・枠を空ける前に、もう一度スレッドを開き直す"));
});
test("CLAUDE.md 17 is the direct-answer route: --direct, AMONE-DIRECT-ANSWER, search including sent, answers come by the ping, no polling (2026-11-29)", () => {
  const t = read("CLAUDE.md");
  for (const w of ["send <ファイル> --direct", "AMONE-DIRECT-ANSWER", "送信済みも含めて", "見に行く予約 (send_later) は入れない", "次のひと言でモネが起きたときに", "--from="]) assert.ok(t.includes(w), `CLAUDE.md must mention ${w}`);
  // 2026-11-29 よしひろさん「もう監視もいらなさそうだね」→「なくす」: 1分ごとの予約は決まりから外した
  assert.ok(!t.includes("**15分** で打ち切る") && !t.includes("**30分に1回だけ**"));
  assert.ok(!t.includes("-in:sent"));
});
test("the numbers in CLAUDE.md are the ones the code and tests enforce", () => {
  assert.match(read("scripts/post.js"), /const MAX_READ_CHARS = 8000;/);
  assert.ok(!/MAX_THREAD_CHARS/.test(read("scripts/post.js")));
  // 2026-11-28: no read budget and no mail-length cap any more (mail route)
  assert.ok(!/overBudget|answerReserve/.test(read("scripts/post.js")));
  assert.ok(!/MAX_MAIL_CHARS/.test(read("scripts/mail-send.js")));
  assert.ok(read("CLAUDE.md").includes("全文を読む分の上限 (8,000字) と、相談メールの本文の上限 (4,500字) は、なくした"));
  assert.ok(read("CLAUDE.md").includes("**4,000字まで**") && /Number\(f\.limit\) > 4000/.test(read("scripts/check-ask.js")));
  assert.match(read("test/instructions.test.js"), /const MAX_INSTRUCTION_CHARS = 4500;/);
  assert.match(read("test/instructions.test.js"), /const MAX_LAUNCH_CHARS = 500;/);
  assert.match(read("docs/amu-chat-instructions.md"), /800字以内/);
});

test("CLAUDE.md keeps the shared-note rule without its private location (2026-11-29)", () => {
  const t = read("CLAUDE.md");
  for (const w of ["AMONE 共有ノート", "AMONE-SHARED-NOTE", "阿吽の呼吸", "確定状態", "NOTE-TEST-2", "僕がOK出したもの", "直接の継続許可", "新しいチャットを開始", "ロック中は確実ではない", "答えは合図で拾う", "仕組みで守る", "UserPromptSubmit", "見に行く予約 (send_later) は入れない", "[AMU-PING]", "合図専用の PR", "アムと話した", "前提を共有する", "状態を混同しない"]) {
    assert.ok(t.includes(w), `CLAUDE.md must mention ${w}`);
  }
  assert.ok(!/docs\.google\.com|drive\.google\.com|@gmail\.com|@hotmail\.com/.test(t), "CLAUDE.md must not hold the note's URL or any address");
});

test("CLAUDE.md says Drive documents are fixed by Lia, not Monet (2026-12-04)", () => {
  const t = read("CLAUDE.md");
  for (const w of ["ドライブ関係は全部リアに直してもらうよう", "リアのメールボックス", "未処理", "モネは直接直さない"]) {
    assert.ok(t.includes(w), `CLAUDE.md must mention ${w}`);
  }
});

test("CLAUDE.md says every conversation is saved to the AMANELIA log with the chat tool (2026-12-04)", () => {
  const t = read("CLAUDE.md");
  for (const w of ["毎回会話が終わる度に入れて欲しいね", "amanelia-log.js chat", "AMANELIA_GAS_URL", "送れたときだけ", "中身は見ない"]) {
    assert.ok(t.includes(w), `CLAUDE.md must mention ${w}`);
  }
});
