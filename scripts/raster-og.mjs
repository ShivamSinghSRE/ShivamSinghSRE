import { spawnSync } from "node:child_process";
import { mkdirSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const chrome = "/usr/local/bin/google-chrome";
const htmlPath = join(tmpdir(), "shivam-og.html");
const out = join(root, "assets", "og.png");

const html = `<!DOCTYPE html>
<meta charset="utf-8">
<style>
  html, body { margin: 0; background: #0c1222; }
  img { width: 1200px; height: 630px; display: block; }
</style>
<img src="file://${join(root, "assets/og.svg")}" width="1200" height="630" alt="">
`;
writeFileSync(htmlPath, html);
mkdirSync(dirname(out), { recursive: true });
const result = spawnSync(
  chrome,
  [
    "--headless",
    "--disable-gpu",
    "--hide-scrollbars",
    "--no-sandbox",
    "--window-size=1200,630",
    `--screenshot=${out}`,
    `file://${htmlPath}`,
  ],
  { encoding: "utf8" },
);
if (result.status !== 0) {
  console.error(result.stderr || result.stdout);
  process.exit(result.status || 1);
}
console.log(out);
