/**
 * Fails if the profile invents excluded material, drops a required section,
 * or points at a missing local file.
 */
import { readFileSync, readdirSync, statSync } from "node:fs";
import { dirname, join, resolve, normalize } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const allowScopeFile = normalize("docs/CONTENT_VERIFICATION.md");

const skipDir = new Set(["node_modules", "dist", ".git"]);

function walk(dir, out = []) {
  for (const name of readdirSync(dir)) {
    if (skipDir.has(name)) continue;
    const abs = join(dir, name);
    const rel = normalize(abs.slice(root.length + 1));
    const st = statSync(abs);
    if (st.isDirectory()) walk(abs, out);
    else if (/\.(md|html|svg|js|mjs|css|json|yml|yaml)$/.test(name)) out.push(rel);
  }
  return out;
}

const files = walk(root);
const problems = [];

const fromCodes = (codes) => String.fromCharCode(...codes);

const bannedEverywhere = [
  { name: "international phone", re: /\+\d{1,3}[\s.-]*\d{6,}/ },
  { name: "ten-digit phone", re: /\b[6-9]\d{9}\b/ },
];

const bannedOutsideScope = [
  { name: "excluded-org", re: new RegExp(fromCodes([105, 110, 102, 114, 97, 118, 111, 120]), "i") },
  { name: "excluded-vendor", re: new RegExp(fromCodes([110, 118, 105, 100, 105, 97]), "i") },
  { name: "excluded-role-a", re: new RegExp(`\\b${fromCodes([102, 111, 117, 110, 100, 101, 114])}\\b`, "i") },
  { name: "excluded-role-b", re: new RegExp(`\\b${fromCodes([99, 101, 111])}\\b`, "i") },
];

const pipeToShell = /curl[^\n]{0,80}\|\s*(?:ba)?sh/i;

for (const rel of files) {
  if (rel === "scripts/check-content.mjs") continue;
  const text = readFileSync(join(root, rel), "utf8");
  for (const rule of bannedEverywhere) {
    if (rule.re.test(text)) problems.push(`${rel}: contains ${rule.name}`);
  }
  if (rel !== allowScopeFile) {
    for (const rule of bannedOutsideScope) {
      if (rule.re.test(text)) problems.push(`${rel}: contains ${rule.name}`);
    }
  }
  if (pipeToShell.test(text)) problems.push(`${rel}: curl piped to a shell`);
}

const scope = readFileSync(join(root, allowScopeFile), "utf8");
if (!/Scope note/.test(scope)) problems.push("docs/CONTENT_VERIFICATION.md: missing Scope note");
if (!/credential URL/.test(scope)) problems.push("docs/CONTENT_VERIFICATION.md: missing credential TODOs");

const readme = readFileSync(join(root, "README.md"), "utf8");
for (const heading of [
  "Engineering impact",
  "Expertise",
  "Experience",
  "Selected work",
  "Featured repositories",
  "Certifications",
  "Public activity",
  "Opportunities",
  "99.99%",
  "San Francisco, CA",
  "shivam.singhdevops@gmail.com",
]) {
  if (!readme.includes(heading)) problems.push(`README.md: missing ${heading}`);
}

function githubSlug(heading) {
  return heading
    .trim()
    .toLowerCase()
    .replace(/[^\w\s-]/g, "")
    .replace(/\s+/g, "-");
}

const headings = new Map();
for (const rel of files.filter((f) => f.endsWith(".md"))) {
  const text = readFileSync(join(root, rel), "utf8");
  const slugs = new Set();
  for (const match of text.matchAll(/^#{1,6}\s+(.+)$/gm)) slugs.add(githubSlug(match[1]));
  headings.set(rel, slugs);
}

const linkRe = /\[[^\]]*\]\(([^)\s]+)(?:\s+"[^"]*")?\)/g;
const imgRe = /<img\s+[^>]*src="([^"]+)"/g;

function checkTarget(fromRel, raw) {
  if (/^(https?:|mailto:)/i.test(raw)) return;
  const [pathPart, hash] = raw.split("#");
  if (!pathPart) {
    if (hash && headings.get(fromRel) && !headings.get(fromRel).has(hash.toLowerCase())) {
      problems.push(`${fromRel}: missing anchor #${hash}`);
    }
    return;
  }
  const abs = normalize(resolve(dirname(join(root, fromRel)), pathPart));
  if (!abs.startsWith(root)) {
    problems.push(`${fromRel}: link escapes the repo ${raw}`);
    return;
  }
  let exists = false;
  try {
    const st = statSync(abs);
    exists = st.isFile() || st.isDirectory();
  } catch {
    exists = false;
  }
  if (!exists) problems.push(`${fromRel}: missing file ${raw}`);
  if (hash && exists && abs.endsWith(".md")) {
    const rel = normalize(abs.slice(root.length + 1));
    const slugs = headings.get(rel);
    if (slugs && !slugs.has(hash.toLowerCase())) problems.push(`${fromRel}: missing anchor ${raw}`);
  }
}

for (const rel of files.filter((f) => f.endsWith(".md"))) {
  const text = readFileSync(join(root, rel), "utf8");
  for (const match of text.matchAll(linkRe)) checkTarget(rel, match[1]);
  for (const match of text.matchAll(imgRe)) checkTarget(rel, match[1]);
}

const html = readFileSync(join(root, "portfolio/index.html"), "utf8");
for (const match of html.matchAll(/(?:src|href)="(\.\/[^"]+\.svg)"/g)) {
  const relAsset = match[1].replace(/^\.\//, "");
  const abs = join(root, "assets", relAsset);
  try {
    if (!statSync(abs).isFile()) problems.push(`portfolio asset missing: ${relAsset}`);
  } catch {
    problems.push(`portfolio asset missing: ${relAsset}`);
  }
}

if (problems.length) {
  console.error(problems.join("\n"));
  process.exit(1);
}
console.log(`content check ok (${files.length} files)`);
