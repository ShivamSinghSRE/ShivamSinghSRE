# Maintenance

This repository is the GitHub profile README for [ShivamSinghSRE](https://github.com/ShivamSinghSRE) plus an undeployed static site in `portfolio/`.

## What this pull request does not do

- It does not merge itself.
- It does not enable GitHub Pages.
- It does not add a Pages deploy workflow.
- It does not change DNS.
- It does not edit any other repository's description, topics, visibility, or history.
- It does not delete anything.

Publish the site only after the README has been reviewed in the pull request preview.

## Refresh the profile copy

1. Edit `README.md` for the GitHub surface and `portfolio/index.html` for the site. Keep the six headline metrics scoped to the same engagements.
2. If a case study changes, update `docs/PROJECT_CASE_STUDIES.md` and the matching `<article>` in the portfolio together.
3. Record the source of any new claim in `docs/CONTENT_VERIFICATION.md`. If the CV does not support it, leave it out.
4. Regenerate artwork when names change: `node scripts/build-assets.mjs`.
5. Run the local checks in the next section.
6. Open a pull request. Read the rendered README on the pull request's "Preview" as well as the local HTML, because GitHub's sanitiser is the real renderer.

The scope note in `docs/CONTENT_VERIFICATION.md` lists material that must stay out of the profile. `scripts/check-content.mjs` fails the build if that material appears outside that file, and if a phone number appears anywhere.

## Local checks

From the repository root, with Node 22:

```bash
npm ci --prefix portfolio
node scripts/check-content.mjs
npm run lint:md --prefix portfolio
npm run build --prefix portfolio
npm audit --prefix portfolio --audit-level=high
npm run a11y --prefix portfolio
```

`npm run dev --prefix portfolio` serves the site at `http://127.0.0.1:4173/` for review. `npm run preview --prefix portfolio` serves the production build on the same port.

Accessibility uses pa11y against that preview, standard WCAG 2.1 AA, with axe and HTML_CodeSniffer. The workflow sets Chrome to no-sandbox on the runner. Locally, pa11y uses Puppeteer's browser.

Link checking in CI uses lychee. LinkedIn and the stats-image host are excluded there because both are hostile to datacenter clients. Check them by hand when the contact line or the activity section changes. The last hand check is recorded in `docs/PROFILE_AUDIT.md`.

## Continuous integration

`.github/workflows/ci.yml` builds the site, lints Markdown, runs the content guard, audits npm dependencies, checks links, and runs pa11y.

`.github/workflows/security.yml` runs Gitleaks and Trivy (`vuln` scanner, HIGH and CRITICAL, exit code 1). `npm audit --audit-level=high` runs in the CI workflow. Together those are the dependency scan.

GitHub's dependency-review action is not in the workflow. On the first pull request it returned HTTP 403 from the dependency review API (`Forbidden` on the compare endpoint). That API is unavailable unless the account has the dependency graph enabled for this repository, which this change cannot turn on. Trivy and npm audit do not need it.

Every third-party action is pinned to a full commit SHA. Permissions on each job are `contents: read`. Gitleaks is configured not to comment on the pull request and not to upload a SARIF artifact, so the job does not need write scope. The repository is a personal account, which is the case that does not need a Gitleaks organisation license. If the repository moves under an organisation, the workflow will need `GITLEAKS_LICENSE` as a secret before it will pass. Do not commit that license.

Nothing in the workflows downloads a script and executes it. Tooling comes from pinned actions or from `npm ci` against `portfolio/package-lock.json`.

## Rasterise the Open Graph image

After `node scripts/build-assets.mjs`, from a machine with Chrome:

```bash
node scripts/raster-og.mjs
```

Commit `assets/og.png` with the SVG. The portfolio meta tag points at:

`https://github.com/ShivamSinghSRE/ShivamSinghSRE/raw/main/assets/og.png`

That URL 404s until this branch is on `main`. That is expected. Do not point Open Graph at a temporary preview host.

## Publishing the site later

Do this only when the profile has been accepted.

1. On GitHub: Settings, Pages, deploy from a GitHub Actions workflow. Do not point Pages at a random branch with no build.
2. Add a workflow, in a separate change, that uploads `portfolio/dist` with `actions/upload-pages-artifact` and `actions/deploy-pages`, both pinned to commit SHAs. Give that workflow `permissions: { pages: write, id-token: write }` and no broader scope. Keep it off until you mean to publish.
3. `portfolio/vite.config.js` sets `base: './'`, which matches a project site at `https://shivamsinghsre.github.io/ShivamSinghSRE/`. A user site at the apex of `*.github.io` would need `base: '/'`.
4. After the first real deploy, change the canonical URL and `og:url` in `portfolio/index.html` from the GitHub profile to the Pages URL.
5. Do not attach a custom domain, and do not change DNS, as part of turning Pages on. Domain work is a separate decision.

## Pins, descriptions, and topics

`docs/REPO_RECOMMENDATIONS.md` is the list to apply by hand on each repository's About panel. Applying it is a settings change on other repositories, so it is not scripted here. Order in that file is the recommended pin order, left to right, six items, which is the GitHub maximum.

Profile fields that this README cannot change, and that are still stale, are listed in the audit: bio, company, location, trailing space in the display name. Edit those in GitHub profile settings. Leave the website field empty.

## When a certification link arrives

Replace the sentence "Credential link not published" on that card only, in `scripts/build-assets.mjs`, regenerate, and add the URL to the certification section of the README and the portfolio. Tick the matching TODO in `docs/CONTENT_VERIFICATION.md`. Until then, leave the TODO open.
