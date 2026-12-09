# Profile audit

Date: 9 December 2026. Account: [ShivamSinghSRE](https://github.com/ShivamSinghSRE). Scope: the profile README, the public user object, all 80 public repositories, pinned items, GitHub Actions workflows on those repositories, and a secret scan that reports locations only.

This file is the record of what was wrong and what this branch changes. It is also the plan for the settings only Shivam can apply.

## Account snapshot

| Field | Value on 9 December 2026 | Notes |
| --- | --- | --- |
| Name | Shivam Singh, with a trailing space | The space is in the GitHub display name. |
| Bio | Generic sentence about requirements and documentation | Reads as an unedited generator line. Does not mention SRE, security, or the current role. |
| Company | IBM | The IBM role on the CV ended in October 2018. Current role is Head of DevSecOps at Ezaix. |
| Location | delhi | Public preference is San Francisco, CA. |
| Blog | empty | Leave it empty. |
| Twitter | unset | The old README still showed an empty Twitter shield. |
| Public repositories | 80 | 35 originals, 45 forks. |
| Followers / following | 4 / 5 | |
| Account created | 23 September 2018 | |
| Profile README pushed | 23 November 2023 | `9745daa Update README.md` |

These user-object fields are not writable from this repository. Recommended edits, after he agrees:

1. Name, without the trailing space.
2. Bio, one sentence aligned with the new README opening. No seniority inflation past the CV.
3. Company: Ezaix.
4. Location: San Francisco, CA.
5. Blog: leave blank.

## What the old README claimed

The README was a github-profile-readme-generator page. Problems that matter:

- "6+ years" and "passionate DevOps Engineer from India". The CV says 8+ years, and the public location preference is San Francisco, CA.
- "Currently working on IBM", linking to `https://github.com/ShivamSinghSRE/atlantis-terraform`. That repository does not exist (HTTP 404). The IBM role ended in 2018. A fork named `atlantis-example` does exist and is not a substitute.
- "Currently learning OpenShift." Not on the CV.
- Collaboration link to `safehousetech/active-defense-block-lists`, which is also pin 1. It is not his repository.
- "I regularly write articles" on a DevOpsCommunity Medium URL. Not on the CV. Medium returned 403 to this client, so the page was not confirmed either way.
- YouTube `https://www.youtube.com/c/devopscommunity` returned 404.
- Twitter follow badge with an empty username, pointing at `https://twitter.com/`.
- Buy Me a Coffee returned 200 and was removed because it fights a principal-level profile. Ko-fi used a URL with a space (`/Shivam Singh`) and returned 403.
- An icon wall including Arduino, Firebase, Mocha, Scala, Selenium, Travis CI, Vagrant, Zapier and CircleCI. Those names are not on the CV.
- Profile-view counter, trophy case (HTTP 402), and a streak image. Streak still returned 200 and was still removed. They are vanity widgets.
- No path through impact, experience, or work a hiring manager can verify.

## Link check, old README, 9 December 2026

| URL | Result |
| --- | --- |
| `github.com/ShivamSinghSRE/atlantis-terraform` | 404 |
| `github.com/safehousetech/active-defense-block-lists` | 200 |
| `medium.com/@DevOpsCommunity` | 403 |
| `youtube.com/c/devopscommunity` | 404 |
| `buymeacoffee.com/ShivamSingh` | 200, then removed |
| `ko-fi.com/Shivam Singh` (space in the path) | 403 |
| `github-readme-streak-stats.herokuapp.com` | 200, then removed |
| `github-readme-stats.vercel.app` stats image | 503 from this environment |
| `github-profile-trophy.vercel.app` | 402 |
| `komarev.com` profile views | 200, then removed |
| `linkedin.com/in/shivam` | 200 |
| `github.com/ShivamSinghSRE` | 200 |

The new README keeps LinkedIn, the GitHub profile, the email, and the stats images. The stats host was flaky during the audit, so the alt text points at the profile when the image fails. Lychee in CI excludes that host and LinkedIn so a blocked datacenter IP does not fail the build. Re-check both by hand when those lines change.

## Repository census

80 public repositories. 45 forks. 35 originals. Eight originals are empty:

`C_GAME`, `Go_Project`, `Azureappcentre-Azure-Devops`, `kubernetes-helm-canary-blue-green-master`, `shivam-aws`, `cloudformation-tomcat`, `cloudformation-azuredevops`, `orphansinneed.github.io`.

Almost no original has a description or topics. The exception is `Terragrunt-Aws-Private-Eks` (topics `aws`, `eks-cluster`, `terragrunt`). `Azure_DevOps_React_IOS_CI_CD` is the only original with stars (2).

Most originals were last pushed in 2020. The recent ones are `Docker_Sonarqube-Scanner` (February 2026, vendored Node example plus `node_modules`), `LogCleanUp-Linux` and `Envoy-Proxy-Go` (June 2024), `Terragrunt-Aws-Private-Eks` (March 2024), and `Golang-DevOps` (February 2024, a 15-byte README and a license).

Forks that dominate the profile by size, and that were not cloned for that reason: `kubernetes` (~674 MB), `quickstart-amazon-eks`, `beats`, `kops`, `django`, `minikube`, `dockerlabs`, `FlutterExampleApps`, `docs`. They are upstream history. This pass did not propose deleting or hiding them. GitHub will keep showing them until he archives or marks them as something else, which is his settings change to make.

The `py.app` description claims offensive tooling. The wording is not repeated here. The tree is a README, a license, and a gitignore, with no application code. Rewrite the description. Do not add the missing code.

## Pins today

| Pin | Problem |
| --- | --- |
| `safehousetech/active-defense-block-lists` | Not his repository. Commit search for `author:ShivamSinghSRE` returned 476 hits. Confirm the author login before treating that as his body of work. It can stay only if he wants that research visible more than one of his own repos. Six pins is the cap. |
| `AWS-AMI-Automated-Creation-Deletion` | Fork. Overlaps `AWS_AMI_Creation`. |
| `AWS_AMI_Creation` | Keepable. See recommendations. |
| `config-rules-cloudformation` | Fork, last push 2018. |
| `governance` | Fork of an unrelated governance repo, last push 2019. |
| `kubernetes-helm-canary-blue-green-master` | Empty original. The name matches the FIFA Women's World Cup work. The repository does not. |

## Candidate repositories, judged

| Repository | Verdict |
| --- | --- |
| `Terragrunt-Aws-Private-Eks` | Strongest original. Real Terragrunt and Terraform for a private EKS cluster. README is in his voice. Include. |
| `Envoy-Proxy-Go` | Real Go xDS sample, tutorial quality, README is messy. Include, with the script caveat below. |
| `prometheus-grafana-kubernetes` | Helm values that can actually be read, plus a vendored `-master` folder, a docx, a pdf, and Grafana screenshots. Include only with a review of those images. This audit did not OCR them. |
| `LogCleanUp-Linux` | Best recent operations writing. README names `maintenance_script.sh`, which is not in the tree (the script on disk is `cleanup_script.sh`). Include, and fix that drift when he next touches the repo. |
| `Azure_DevOps_React_IOS_CI_CD` | A real Azure DevOps pipeline, variable group for the certificate password, personal App Center slug. Small, and off the SRE narrative, but it is his and it is not a renamed upstream. Include as the CI sample. |
| `AWS_AMI_Creation` | Complete Lambda AMI create/delete write-up with an IAM role document. A sibling fork covers the same tutorial. Include with that provenance stated in the description, so it is not presented as a unique product. |
| `kubernetes-helm-canary-blue-green-master` | Empty. Do not pin. |
| `Golang-DevOps` | Stub. Do not pin. |
| `azure-devops` | One CloudFormation IAM template and a 14-byte README. Do not pin. |
| `Multi-Stage-pipeline-for-AzureDevops` | A demo zip nested two directories deep. Do not pin. |
| `Terraform_prod` | Looks like a multi-account Terragrunt estate. `CODEOWNERS` still lists `@brikis98` and `@yorinasub17`, the maintainers of the public Terragrunt live example, which is also forked on this account as `terragrunt-infrastructure-live-example`. Pinning it as production work would not survive a principal-level review. Do not pin. |
| `Docker_Sonarqube-Scanner` | Most recent push, and also the one that commits `node_modules` and a scanner working directory. Do not pin. |

The ready-to-apply descriptions, topics, and pin order are in [REPO_RECOMMENDATIONS.md](REPO_RECOMMENDATIONS.md). They are not applied.

## Workflows

The profile repository had no GitHub Actions workflows.

Originals that do:

| File | What it is |
| --- | --- |
| `Terraform_prod/.github/workflows/blank.yml` | GitHub's starter workflow. `actions/checkout@v2` (a moving tag, not a SHA). `echo Hello, world`. Triggers on `master`. No `permissions` block. |
| `EC2-Infra-as-a-code/.github/workflows/blank.yml` | Same starter, with `actions/checkout@v1`, on every push. |

Neither is a deploy pipeline. Both are stale templates. Replacing them is a change to another repository, so this branch leaves them alone. Recommendation: delete both files when he next visits those repos, or replace them with a pinned, read-only lint if the repo is still alive.

Azure DevOps YAML exists in several originals (`azure-pipeline-ios.yml`, `Helm_secrets/azure-pipelines.yml`, `katalon-azure-devops/azure-pipelines.yml`, `devops-workflow/azure-pipelines.yml`). Those are not GitHub Actions. The iOS pipeline takes the certificate password from a variable group. See secrets, below.

No remote installer piped into a shell was found in the files read for this audit (the Terragrunt and Terraform roots, the Envoy and cleanup scripts, the IAM templates, the starter workflows).

Large forks were not walked for upstream workflows. Upstream Kubernetes workflows are upstream's, not his.

## Secrets and sensitive material

Nothing in this section is the secret itself.

| Location | What was found | Severity |
| --- | --- | --- |
| Code search `user:ShivamSinghSRE AKIA` | No matches. | — |
| Code search for `BEGIN RSA PRIVATE` / `BEGIN OPENSSH PRIVATE` | No matches. | — |
| `Envoy-Proxy-Go/move_secrets.sh` | Same script in both repos. It lists Azure Key Vault secrets and copies the values to a second vault at runtime. The vault names in the file are placeholders. No static secret value is stored. The script prints secret names. It does not belong in an Envoy sample or a log-cleanup repo. | High, because it is a secret-handling tool on a public default branch. Remove or rewrite it so it never prints values or names. |
| `LogCleanUp-Linux/move_secrets.sh` | Same file. | High. Same action. |
| `Azure_DevOps_React_IOS_CI_CD/azure-pipeline-ios.yml` | Certificate password is `$(AppleCertificatePassword)` from the `Mobile` variable group. A distribution group id is hardcoded. | Medium for the identifier. Confirm the group id is not sensitive, then prefer a variable. |
| `Cloudformation-inra-as-a-code-azure-devops/awsiam.json` | Sample security-group, AMI, and subnet identifiers embedded in a JSON fragment that is not valid CloudFormation on its own. | Low to medium. Confirm they were examples. If they were ever real, rotate nothing (they are resource ids, not keys) but stop publishing them. |
| `Terragrunt-Aws-Private-Eks/README.md` | Names an S3 bucket used as a Terraform state backend. | Low. Confirm the bucket is not live, or stop publishing the name. |
| `Docker_Sonarqube-Scanner/sonar-nodejs-example-master/.scannerwork/report-task.txt` | Localhost SonarQube URL and a compute-engine task id. No token field. | Low. The committed `node_modules` tree is the larger problem. |
| `py.app` repository description field | Claims offensive tooling. The words are not copied into this file. Tree has no application code. | Medium as a reputation issue. Rewrite the description. Do not add code to match it. |
| `Terraform_prod` HCL sampled (`terragrunt.hcl`, both `account.hcl`, one module) | No access keys, no private keys, no password assignments, no 12-digit account ids. | None in the sample. |
| `azure-devops/awsiam.yaml` | No keys and no account ids in the pattern scan. | None. |
| This profile README, before the rewrite | No credentials. | — |

Screenshots and the PDF inside `prometheus-grafana-kubernetes` were not OCR'd. Review them before that repository is pinned, in case a dashboard shows a cluster name or an internal host.

Residual risk: GitHub code search can lag, and the large forks were not cloned. A later pass with Gitleaks over fresh clones of the originals would be cheap. The forks of Kubernetes and similar should be scanned only if he intends to keep committing to them. He has not, since 2019–2020.

## Supply-chain notes that are not secrets

- `Docker_Sonarqube-Scanner` commits `node_modules` and `.scannerwork`.
- `katalon-azure-devops` is a large vendored tree (~16 MB) with a stub pipeline.
- `Helm_secrets` and the fork `helm-secrets` are secret-management tooling, not a leaked vault.

## Gaps a principal profile still has

The public code does not yet show the work the CV describes: private multi-tenant AKS, a blocking DevSecOps gate, GitOps promotion, SLOs. Pinning the six best existing repos is honest. It is not a substitute for one or two reference implementations. Do not create empty repositories to hold the names. When he wants to build them, useful shapes are:

1. **enterprise-kubernetes-platform.** A sanitised private cluster baseline (policy, workload identity, GitOps app-of-apps) with fictional names and no customer network.
2. **devsecops-security-pipeline.** The gate as reusable templates (Gitleaks, Semgrep, Trivy, Grype, Checkov, SBOM, ZAP) with a fixture that fails on purpose and no real findings.
3. **slo-error-budget.** A Prometheus rule set and a short error-budget report for a fictional service.
4. **finops-rightsizing.** A read-only cost note on synthetic data.

Each of those would do more for the profile than another fork.

## Plan executed in this branch

1. Replace the README with the verified narrative, theme-aware SVG, scoped metrics, and no vanity widgets.
2. Add the case studies, the design system, this audit, the verification file, and the maintenance guide.
3. Add the static portfolio under `portfolio/` and leave Pages off.
4. Add CI: content guard, Markdown lint, link check, pa11y, npm audit, Gitleaks, and Trivy. Actions pinned to commit SHAs. Every job is `contents: read`. GitHub dependency review is omitted: the API returned 403 on this account.
5. Leave every other repository untouched.

## Plan that still needs him

1. Read the pull request preview. Merge only if the voice is right.
2. Apply [REPO_RECOMMENDATIONS.md](REPO_RECOMMENDATIONS.md), or mark the rows he rejects.
3. Rewrite the `py.app` description. Remove or quarantine `move_secrets.sh` in the two repos that carry it.
4. Update the GitHub profile fields listed at the top.
5. Decide whether the empty originals and the 2019-era forks should be archived. This branch will not do that.
6. Send credential URLs when he has them. The TODOs are in the verification file.
7. Build a reference repository only when there is code to put in it.
8. Enable GitHub Pages only as a separate change, using the steps in [MAINTENANCE.md](MAINTENANCE.md). Do not change DNS.

## How this reads

**As a recruiter.** The first screen now says who he is, where the public profile says he is, and what he wants to talk about. The timeline matches a CV a background check can hold. The old "working at IBM" line is gone. The overlap between Snyk and Smart Energy Water is documented for him in the verification file and is visible to anyone who adds the dates up. He should be ready to explain it. It is not papered over.

**As a principal engineer.** Metrics have a scope. FIFA is not given Google's 99.99%. The South Dakota platform is not silently merged into the four-tenant story. `Terraform_prod` is kept off the pin list because of the upstream CODEOWNERS. Go and Terragrunt are not smuggled into the skills list.

**As a CTO.** The interesting work (gates, private AKS, SLOs, FinOps) is still mostly narrative. The pinned code is the best of what is public, and the audit says so. CI on this repo is the standard he describes in the case studies: least privilege, pinned actions, secret scanning, dependency scanning. The `move_secrets.sh` copies and the `py.app` description are the items to clean up before a customer looks at the account.

## Limitations of this audit

- Stats image host returned 503 here. The widget may still render inside GitHub's image proxy.
- LinkedIn returned 200 and the profile body was not read.
- Prometheus and Grafana screenshots were not OCR'd.
- Large forks were not cloned.
- Code search coverage is whatever GitHub had indexed on 9 December 2026.
