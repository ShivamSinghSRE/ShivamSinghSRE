# Content verification

Checked against the CV dated 9 December 2026 (`058-master-livecareer-style-cv`). The CV is the source for dates, employers, metrics, certifications, projects and languages. Where a public-profile preference differs from the CV, this file says so.

Nothing in the profile, the portfolio, the Open Graph metadata, or these docs was invented to fill a gap. If the CV is silent, the write-up says so.

## Scope note

On 9 December 2026 Shivam narrowed this profile. Founder and CEO experience, Infravox AI, NVIDIA Inception, and the infravox.ai link are omitted from the README, the portfolio, metadata, Open Graph tags, and the rest of the docs. This paragraph is the only place those words appear, so a later edit does not put them back by accident. Public positioning is senior and principal engineering leadership supported by the CV roles.

## Location and contact

| Item | Decision |
| --- | --- |
| Public location | San Francisco, CA, wherever a location is shown. This is his standing preference for public profiles. |
| CV contact city | A different city is printed on the CV. It is omitted here so the public location stays singular. |
| Phone | A phone number is printed on the CV. It is omitted from every file in this repository. |
| Email | [shivam.singhdevops@gmail.com](mailto:shivam.singhdevops@gmail.com) |
| LinkedIn | [linkedin.com/in/shivam](https://linkedin.com/in/shivam) as specified. The HTTP check returned 200. The page body was not reviewed, because LinkedIn often interposes a wall. |
| Website | No personal or company site is linked. |

Employer cities are printed on the CV (the workplace, not a personal location). They are omitted so the only place named as his location is San Francisco, CA.

## Date overlap

Snyk is dated April 2024–July 2024. Smart Energy Water is dated March 2023–July 2024. The intervals overlap by about four months. Both are shown exactly as on the CV. This profile does not explain the overlap. He can add a sentence later if he wants it public.

## Headline metrics

| Claim | CV source | How it is phrased |
| --- | --- | --- |
| 99.99% availability | Google Operations Center: incident response for globally scaled systems at 99.99% uptime. Summary: maintained 99.99% availability with zero-downtime releases. | Scoped to that role, with the summary connection stated. Not applied to FIFA or to the Azure tenants. |
| About 30% lower MTTR | Snyk, within eight weeks, from SLO reporting, error budgets and incident management. | Scoped to Snyk. |
| 25% less toil | Snyk, same sentence as the MTTR result. | Scoped to Snyk. |
| 40% faster deployments | Nexus Ocean AI: standardising Kubernetes and Terraform delivery cut deployment time by 40%. | Scoped to Nexus Ocean AI. |
| 40–50% lower cloud spend | Summary: helps teams cut cloud spend by 40–50% through FinOps, rightsizing and open-source tooling. | Kept at summary scope. The USD 1,100 monthly VM-to-AKS saving is stated separately and is not converted into a percentage. |
| SOC 2 readiness across four production tenants | Ezaix role and the Keurig Dr Pepper project entry. | Four isolated tenants, each on its own AKS cluster. ISO 27001 is included because the role names ISO 27001 in-scope environments. |

Other CV metrics, kept in the timeline and not promoted to the headline table:

| Claim | Scope |
| --- | --- |
| 50% faster time-to-market | Snyk, delivery and monitoring path. |
| RTO under four hours | Smart Energy Water, backup and disaster recovery. |
| About USD 1,100 a month | Ezaix, VM-to-AKS migration. |
| Application performance improved by 20% | BCS Technology International, Kubernetes resource tuning. |
| Provisioning and deployment time cut by 30% | IBM. |
| Db2 Warehouse latency reduced by 15% | IBM. |
| Base image with 23 critical and 264 high CVEs replaced by one with zero blocking Trivy and Grype findings | Dhamecha Group, Ezaix. |
| 8 of 49 pipelines audited, 27 findings (2 critical, 10 high) | Dhamecha Group, Ezaix. The audit did not cover the other 41 pipelines. |
| 50 Azure DevOps pipelines, sync every five minutes | Dhamecha Group Security Intelligence Platform. |

## Experience

| Role | Dates on the profile | CV |
| --- | --- | --- |
| Head of DevSecOps, Ezaix | Jan 2026–present | Jan 2026–Current |
| Head of Engineering, DevOps, Security and ML Infrastructure, Nexus Ocean AI | Jul 2024–Dec 2025 | Matches |
| SRE Manager, Snyk | Apr 2024–Jul 2024 | Matches. Title on the CV is Site Reliability Engineering Manager. |
| DevOps Tech Lead, Smart Energy Water | Mar 2023–Jul 2024 | Matches |
| DevOps Tech Lead, Turing | Nov 2022–Mar 2023 | Matches |
| Head of Infrastructure, Neoma AI | Oct 2021–Oct 2022 | Matches |
| Site Reliability Engineer, Google Operations Center | Jul 2020–Oct 2021 | Matches. The employer is written as Google Operations Center, not Google. |
| DevOps Engineer, BCS Technology International | Oct 2018–Jul 2020 | Matches |
| Cloud Engineer, IBM | Jul 2017–Oct 2018 | Matches |

"8+ years" is the CV summary's own figure. The span from July 2017 to the present is longer. The profile uses the CV's figure.

## Projects

He approved naming these clients. Architecture diagrams stay at product level.

| Project | CV support | Left unstated on purpose |
| --- | --- | --- |
| FIFA World Cup Qatar 2022 | Private EKS, WAF, network firewall, Security Hub, Datadog, zero-downtime progressive delivery. Neoma AI. | Traffic, regions, cluster counts, rule contents. 99.99% is not attached to this event. |
| FIFA Women's World Cup 2023 | Kubernetes CI/CD, canary, blue-green, automated rollback, zero-downtime releases. | The CI product is not named. No security-tool list is given for this project. |
| GAIA | Terraform EKS templates, automated Argo CD, multi-region ECR. | No cost or lead-time figure is given for GAIA. The 40% deployment figure belongs to Nexus Ocean AI. |
| Transport Ministry of Greece | GitOps, Helm, Istio, chaos engineering before production. | mTLS, cloud provider, and RTO are not stated for this project. The role also ran AWS and Azure and a monolith-to-Docker migration; those stay on the role, not on this project. |
| Dhamecha Group Security Intelligence Platform | React, TypeScript, Fastify, PostgreSQL, AKS, Traefik, 50 pipelines, five-minute sync, RBAC, redacted secrets, audit log. | HA and RPO are not stated. |
| Dhamecha Group DevSecOps pipeline gates | Blocking gate as reusable Azure DevOps templates: Gitleaks, Semgrep, Trivy, Grype, Checkov, SBOM, OWASP ZAP. Four HRMS pipelines. Audit of 8 of 49. Container hardening and the base-image replacement are separate bullets under the same client and are included in that case study, labeled as related work. | Findings are not described as a full-estate scan. |
| Multi-tenant Azure compliance | Keurig Dr Pepper and three unnamed tenants. Four isolated AKS clusters, CIS-aligned controls, SOC 2 evidence, VM-to-AKS migration, about USD 1,100 a month. The role's control list (RBAC, Key Vault, non-root, requests and limits, HPA minimums, TLS ingress, five gates) is described as the operating model for those tenants. | The other three tenant names are not on the CV and are not guessed. |
| State of South Dakota private AKS | Bicep, dedicated subscriptions, deny-by-default Azure Firewall, VPN Gateway, private API access, Front Door Premium WAF, bot protection, rate limiting, HSTS. SOC 2 is in the project title. | The CV does not say whether this platform is one of the four tenants. The write-up does not decide that. |

## Certifications

Listed, because they are on the CV and he confirmed them:

- AWS Certified DevOps Engineer – Professional
- Google Cloud Professional Cloud Architect
- Google Cloud Professional Cloud Security Engineer

### TODO — credential links

There are no verification URLs on file. Do not invent Credly or Google Cloud skill-badge links.

- [ ] AWS Certified DevOps Engineer – Professional — credential URL
- [ ] Google Cloud Professional Cloud Architect — credential URL
- [ ] Google Cloud Professional Cloud Security Engineer — credential URL

Omitted, on his confirmation:

- CKA is not held, and is not mentioned on the profile.
- The AWS Solutions Architect certification has lapsed, and is not mentioned on the profile.

Cards are typographic. Vendor badge artwork is not copied.

## Skills that are easy to over-claim

| Topic | Treatment |
| --- | --- |
| Terragrunt | Used in a public repository. Not named on the CV. Not listed under expertise. |
| Go | A public sample exists (`Envoy-Proxy-Go`). Go is not on the CV. Not listed as a professional language. |
| OpenShift | The previous README said he was learning it. The CV does not. Removed. |
| Arduino, Firebase, Mocha, Scala, Selenium, Travis CI, Vagrant, Zapier, CircleCI | Previous README icon row. Not on the CV. Removed. |
| CloudFormation | Present in older public repositories. Not in the CV skills list. Not listed under expertise. |
| ISO 27001 | He confirmed the experience. The CV names ISO 27001 alongside SOC 2 in-scope environments. Phrased as experience and in-scope environments, not as a personal auditor credential. |
| Kubeflow, MLflow, TensorFlow, PyTorch | CV: ML platform operations at Nexus Ocean AI. Phrased that way. |
| Nagios | CV, Turing. Listed under observability. |
| IBM One Pipeline | CV, IBM. Listed under CI/CD. |

## Languages and education

| Claim | Source |
| --- | --- |
| English C1 | CV, and his confirmation. |
| Hindi, native | CV. He confirmed Hindi. |
| Punjabi, fluent | CV. He confirmed Punjabi. |
| B.Tech, Computer Science, National Institute of Technology Delhi, January 2018 | CV. The profile says 2018. |

## Activity widgets

| Widget | Decision |
| --- | --- |
| github-readme-stats, stats and top languages | Kept. Values come from the public API. `disable_animations=true`, `hide_rank=true`. |
| Profile views, trophies, streak | Removed. They are vanity counters. The streak host still responded during the audit. Trophies returned HTTP 402. |
| Hand-typed contribution totals | Not used. They would go stale and read as fake. |

On 9 December 2026 the stats image URL returned HTTP 503 from this environment. The README alt text points at the profile when the image fails. See the audit for the link log.

## What was removed from the old README

| Old claim | Why it is gone |
| --- | --- |
| "6+ years" and "from India" | Superseded by the CV's 8+ years, and by the San Francisco public location. |
| "currently working on IBM" linking to `atlantis-terraform` | The IBM role ended in October 2018. That repository returns 404. |
| Medium, YouTube, empty Twitter shield, Buy Me a Coffee, Ko-fi | Not on the CV. The YouTube URL 404s. The Ko-fi URL contained a space. |
| "looking for help with DevOps" and the freelance ask | Does not match the seniority of the CV. |
