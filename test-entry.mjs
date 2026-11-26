// TDD-lite test for the entry program (kit requirements):
// 1. entry.txt is UTF-8 text of 1-200 characters, not only whitespace.
// 2. Deterministic: two runs produce byte-identical entry.txt.
// 3. main.ts is stdlib-only (imports only node: builtins).
// Run: node test-entry.mjs
import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const dir = dirname(fileURLToPath(import.meta.url));
const main = join(dir, "main.ts");
let failures = 0;
const check = (name, ok, detail = "") => {
  console.log(`${ok ? "PASS" : "FAIL"} ${name}${detail ? ` — ${detail}` : ""}`);
  if (!ok) failures++;
};

// 3. stdlib-only
const src = readFileSync(main, "utf8");
const imports = [...src.matchAll(/from\s+["']([^"']+)["']/g)].map((m) => m[1]);
const nonStd = imports.filter((i) => !i.startsWith("node:"));
check("stdlib-only imports", nonStd.length === 0, `imports: ${imports.join(", ") || "(none)"}`);

// 1+2. run twice, compare
const outs = [];
for (let i = 0; i < 2; i++) {
  const outDir = mkdtempSync(join(tmpdir(), "makefun-entry-"));
  execFileSync(process.execPath, [main], {
    env: { ...process.env, MAKEFUN_OUTPUT_DIR: outDir, MAKEFUN_INPUT_DIR: "/input" },
    stdio: "pipe",
  });
  outs.push(readFileSync(join(outDir, "entry.txt"), "utf8"));
  rmSync(outDir, { recursive: true, force: true });
}
const text = outs[0];
check("entry.txt non-empty", text.length >= 1, `${text.length} chars`);
check("entry.txt <= 200 chars", text.length <= 200, `${text.length} chars`);
check("entry.txt not only whitespace", text.trim().length > 0);
check("deterministic (two runs identical)", outs[0] === outs[1]);
console.log(`\nEntry text (${text.length} chars): ${JSON.stringify(text)}`);
if (failures > 0) {
  console.log(`${failures} failure(s)`);
  process.exit(1);
}
console.log("All tests green.");
