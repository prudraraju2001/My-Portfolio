import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync, readdirSync } from "node:fs";
test("compiled page uses the repository base and all referenced files exist", () => {
  const html = readFileSync("dist/index.html", "utf8");
  const assets = [...html.matchAll(/(?:src|href)="([^"]+)"/g)].map((m) => m[1]);
  for (const ext of [".js", ".css", ".svg"])
    assert(assets.some((a) => a.endsWith(ext)));
  for (const path of assets) {
    assert(path.startsWith("/My-Portfolio/"));
    assert(existsSync(path.replace("/My-Portfolio/", "dist/")), path);
  }
});
test("deployment excludes resume files and phone links", () => {
  for (const file of readdirSync("dist", { recursive: true })) {
    assert.doesNotMatch(file, /\.(pdf|docx?)$/i);
    if (/\.(html|js)$/.test(file))
      assert(!readFileSync("dist/" + file, "utf8").match(/tel:[+0-9]/i));
  }
});
