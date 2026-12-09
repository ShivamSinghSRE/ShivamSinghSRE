<h1>
<picture>
  <source media="(max-width: 720px) and (prefers-color-scheme: dark)" srcset="assets/banners/hero-mobile-dark.svg" />
  <source media="(max-width: 720px)" srcset="assets/banners/hero-mobile-light.svg" />
  <source media="(prefers-color-scheme: dark)" srcset="assets/banners/hero-dark.svg" />
  <img src="assets/banners/hero-light.svg" width="1200" alt="Shivam Singh, San Francisco, CA. Principal SRE, DevSecOps, Cloud Security, and AI Infrastructure. Engineering reliable, secure and intelligent infrastructure at scale." />
</picture>
</h1>

Senior SRE, DevSecOps and platform engineer with 8+ years securing and operating Azure, AWS and GCP. I build Kubernetes platforms, put security gates on the path to production, and run services against SLOs.

San Francisco, CA. Open to international remote roles and to relocation, including the EU with visa sponsorship.

[Email](mailto:shivam.singhdevops@gmail.com) · [LinkedIn](https://linkedin.com/in/shivam) · [GitHub](https://github.com/ShivamSinghSRE)

A static portfolio of the same material lives in [`portfolio/`](portfolio/). It is not published to GitHub Pages.

## Engineering impact

Each figure below is tied to the engagement that produced it. None of them is a standing promise about the next system.

| Outcome | Where it applies |
| --- | --- |
| 99.99% availability | Incident ownership for globally scaled systems at Google Operations Center (Jul 2020–Oct 2021). The CV summary also connects this availability level with zero-downtime releases. |
| About 30% lower MTTR | SRE Manager at Snyk, within eight weeks, after SLO reporting, error budgets and incident management (Apr–Jul 2024). |
| 25% less operational toil | The same Snyk engagement. |
| 40% faster deployments | Nexus Ocean AI, by standardising Kubernetes and Terraform delivery (Jul 2024–Dec 2025). |
| 40–50% lower cloud spend | FinOps work described in the CV summary: rightsizing and open-source tooling. A separate, scoped result at Ezaix was about USD 1,100 a month from a VM-to-AKS migration. |
| SOC 2 readiness | Four isolated production tenants at Ezaix, each on its own AKS cluster, including ISO 27001 in-scope environments (Jan 2026–present). |

## Expertise

Grouped by the work the CV actually describes. Tools that only appear in a public repository, and not on the CV, are called out in [content verification](docs/CONTENT_VERIFICATION.md) and are not listed here.

### Cloud infrastructure

Azure (AKS, Front Door Premium WAF, Azure Firewall, Key Vault, VPN Gateway, Private Link). AWS (EKS, EC2, S3, RDS, Lambda, Security Hub). GCP (GKE, IAM, VPC). Cloudflare, DNS, TLS and mTLS, private networking.

### Cloud-native

Kubernetes on AKS, EKS and GKE. Docker, Helm, Istio, Traefik. MongoDB Atlas, PostgreSQL, Redis, Kafka.

### Cybersecurity and DevSecOps

Trivy, Gitleaks, Semgrep, Grype, Checkov, OWASP ZAP, Snyk. Falco, OPA Gatekeeper, Kyverno, Sigstore. HashiCorp Vault, Azure Key Vault, SBOM. Vulnerability management and incident response. Zero Trust, least-privilege IAM, Kubernetes RBAC.

### Security and compliance

SOC 2 readiness, ISO 27001, HIPAA, GDPR, CIS Benchmarks. Audit-ready evidence and change records.

### Site reliability

SLOs, SLIs, error budgets. Incident response, RCA and blameless postmortems. Disaster recovery with an RTO/RPO target. Capacity planning, toil reduction, zero-downtime releases.

### Observability

Prometheus, Grafana, OpenTelemetry, Datadog, ELK and OpenSearch, Azure Monitor, Application Insights, CloudWatch, Nagios.

### Infrastructure as code

Terraform, Bicep, ARM, Ansible. Python, Bash, PowerShell.

### CI/CD and GitOps

GitHub Actions, GitLab CI/CD, Azure DevOps, Jenkins, IBM One Pipeline. Argo CD. Signed commits, staged promotion, Helm atomic deploys, canary and blue-green releases.

### AI and ML infrastructure

Platform operations for Kubeflow, MLflow, TensorFlow and PyTorch at Nexus Ocean AI. This is the running of the platform, not model research.

### FinOps

Rightsizing, open-source tooling in place of overlapping managed services, and cost governance on Azure.

## Experience

Dates are the CV dates.

| Dates | Role | Organisation |
| --- | --- | --- |
| Jan 2026 – present | Head of DevSecOps | Ezaix |
| Jul 2024 – Dec 2025 | Head of Engineering, DevOps, Security and ML Infrastructure | Nexus Ocean AI |
| Apr 2024 – Jul 2024 | SRE Manager | Snyk |
| Mar 2023 – Jul 2024 | DevOps Tech Lead | Smart Energy Water |
| Nov 2022 – Mar 2023 | DevOps Tech Lead | Turing |
| Oct 2021 – Oct 2022 | Head of Infrastructure | Neoma AI |
| Jul 2020 – Oct 2021 | Site Reliability Engineer | Google Operations Center |
| Oct 2018 – Jul 2020 | DevOps Engineer | BCS Technology International |
| Jul 2017 – Oct 2018 | Cloud Engineer | IBM |

Snyk (Apr 2024–Jul 2024) overlaps Smart Energy Water (Mar 2023–Jul 2024). Both intervals are the dates on the CV.

**Ezaix.** Security, SRE and Azure compliance across four isolated enterprise and US government production tenants. CIS-aligned AKS controls, five CI/CD security and change-control gates, and a private AKS platform. Two high-severity production incidents (an authentication outage and a TLS handshake failure) closed with documented root cause.

**Nexus Ocean AI.** Kubernetes and Terraform delivery standardised across AWS, Azure and GCP, cutting deployment time by 40%. Zero Trust access, with GDPR, SOC 2 and HIPAA controls mapped onto the platform. ML platform operations with Kubeflow, MLflow, TensorFlow and PyTorch.

**Snyk.** SLO reporting, error budgets and incident management. About 30% lower MTTR within eight weeks, 25% less toil, and 50% faster time-to-market on the delivery and monitoring path (GitLab CI/CD, Kubernetes, Prometheus, Grafana, OpenTelemetry).

**Smart Energy Water.** Azure DevOps pipelines and Terraform/ARM for AKS, databases and VMs. Backup and disaster recovery with an RTO under four hours. DNS, TLS, DDoS and WAF through Cloudflare. Azure Monitor, Application Insights, and cost governance.

**Turing.** Azure infrastructure and CI/CD with Terraform, Docker and Ansible, repairing failing delivery workflows. Monitoring for four environments with ELK, Prometheus, Grafana and Nagios.

**Neoma AI.** Private EKS for FIFA World Cup Qatar 2022. Canary and blue-green delivery for FIFA Women's World Cup 2023. GAIA, a Terraform and Argo CD platform for EKS. GitOps, Helm, Istio and chaos engineering for the Transport Ministry of Greece. AWS and Azure operations, and a monolith moved to Docker microservices.

**Google Operations Center.** Incident response for globally scaled systems at 99.99% uptime. Recurring failures turned into permanent fixes through RCA and blameless postmortems. Automation of manual operations, plus capacity planning, logging and monitoring at peak.

**BCS Technology International.** AWS infrastructure and Jenkins CI/CD with Terraform and Docker. Support for security audits. Kubernetes resource tuning that improved application performance by 20%.

**IBM.** Cloud deployments automated with Jenkins, IBM One Pipeline, Docker, Kubernetes and Ansible, cutting provisioning and deployment time by 30%. Db2 Warehouse latency reduced by 15%.

## Selected work

Eight engagements, written up in full in [the case studies](docs/PROJECT_CASE_STUDIES.md). Diagrams name products only. They do not show endpoints, addresses, or account identifiers.

| Work | What shipped |
| --- | --- |
| [FIFA World Cup Qatar 2022](docs/PROJECT_CASE_STUDIES.md#fifa-world-cup-qatar-2022) | Private EKS, WAF, network firewall, Security Hub, Datadog, zero-downtime progressive delivery. Neoma AI. |
| [FIFA Women's World Cup 2023](docs/PROJECT_CASE_STUDIES.md#fifa-womens-world-cup-2023) | Kubernetes CI/CD with canary and blue-green delivery, automated rollback, zero-downtime releases. Neoma AI. |
| [GAIA](docs/PROJECT_CASE_STUDIES.md#gaia-global-kubernetes-platform) | Terraform templates for EKS, automated Argo CD, multi-region ECR for GitOps. Neoma AI. |
| [Transport Ministry of Greece](docs/PROJECT_CASE_STUDIES.md#transport-ministry-of-greece) | GitOps, Helm, Istio, and chaos engineering before production. Neoma AI. |
| [Security Intelligence Platform](docs/PROJECT_CASE_STUDIES.md#dhamecha-group-security-intelligence-platform) | React, Fastify and PostgreSQL on AKS behind Traefik. Fifty Azure DevOps pipelines synced every five minutes into one findings register. Dhamecha Group, at Ezaix. |
| [DevSecOps pipeline gates](docs/PROJECT_CASE_STUDIES.md#dhamecha-group-devsecops-pipeline-gates) | Blocking Gitleaks, Semgrep, Trivy, Grype, Checkov, SBOM and ZAP gate. Eight of 49 pipelines audited, 27 findings. Dhamecha Group, at Ezaix. |
| [Multi-tenant Azure compliance](docs/PROJECT_CASE_STUDIES.md#multi-tenant-azure-compliance-readiness) | Four isolated AKS tenants, including Keurig Dr Pepper. CIS-aligned controls, SOC 2 evidence, VM-to-AKS migration. Ezaix. |
| [Private SOC 2 AKS platform](docs/PROJECT_CASE_STUDIES.md#private-soc-2-aks-platform) | Bicep-built private AKS for the State of South Dakota. Deny-by-default firewall, VPN Gateway, Front Door Premium WAF. Ezaix. |

## Featured repositories

These six are the strongest non-fork repositories on the account today. Descriptions below are the ones I would publish. They are **not** applied yet. The ready-to-apply text, topics, and the pin order are in [repo recommendations](docs/REPO_RECOMMENDATIONS.md).

| Repository | Why it is on the list |
| --- | --- |
| [Terragrunt-Aws-Private-Eks](https://github.com/ShivamSinghSRE/Terragrunt-Aws-Private-Eks) | Terragrunt layout for a private EKS cluster. The clearest infrastructure-as-code sample. |
| [Envoy-Proxy-Go](https://github.com/ShivamSinghSRE/Envoy-Proxy-Go) | A small Envoy xDS control plane in Go. A study repo, with one unrelated script called out in the recommendations. |
| [prometheus-grafana-kubernetes](https://github.com/ShivamSinghSRE/prometheus-grafana-kubernetes) | Prometheus and Grafana Helm values for Kubernetes. Screenshots should be reviewed before a wider share. |
| [LogCleanUp-Linux](https://github.com/ShivamSinghSRE/LogCleanUp-Linux) | Bash maintenance for log retention, index cleanup, and host snapshots. The most recently documented operations repo. |
| [Azure_DevOps_React_IOS_CI_CD](https://github.com/ShivamSinghSRE/Azure_DevOps_React_IOS_CI_CD) | Azure DevOps pipeline for an iOS build and App Center distribution. Secrets stay in a variable group. |
| [AWS_AMI_Creation](https://github.com/ShivamSinghSRE/AWS_AMI_Creation) | Lambda jobs that create and delete EC2 AMIs on a schedule, with an IAM role and setup notes. |

Empty or stub repositories, including `kubernetes-helm-canary-blue-green-master` and `Golang-DevOps`, are intentionally absent. So is `Terraform_prod`: its CODEOWNERS file still names the upstream Terragrunt example maintainers.

## Certifications

Three certifications, and no others. Verification links are not published yet. Tracked in [content verification](docs/CONTENT_VERIFICATION.md).

|  |  |  |
| --- | --- | --- |
| <img src="assets/certifications/aws-devops-engineer-professional.svg" width="280" alt="AWS Certified DevOps Engineer, Professional. Credential link not published." /> | <img src="assets/certifications/gcp-professional-cloud-architect.svg" width="280" alt="Google Cloud Professional Cloud Architect. Credential link not published." /> | <img src="assets/certifications/gcp-professional-cloud-security-engineer.svg" width="280" alt="Google Cloud Professional Cloud Security Engineer. Credential link not published." /> |

## Public activity

The cards are rendered by [github-readme-stats](https://github.com/anuraghazra/github-readme-stats) from the public GitHub API. The numbers are not typed by hand. Animations are disabled. If an image does not load, the profile contribution graph is the record: [github.com/ShivamSinghSRE](https://github.com/ShivamSinghSRE).

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://github-readme-stats.vercel.app/api?username=ShivamSinghSRE&amp;show_icons=true&amp;hide_border=true&amp;hide_rank=true&amp;disable_animations=true&amp;bg_color=0c1222&amp;title_color=e7edf6&amp;text_color=c5d0e0&amp;icon_color=3b82f6" />
  <img src="https://github-readme-stats.vercel.app/api?username=ShivamSinghSRE&amp;show_icons=true&amp;hide_border=true&amp;hide_rank=true&amp;disable_animations=true&amp;bg_color=f4f6f9&amp;title_color=121826&amp;text_color=3d4c63&amp;icon_color=1d4ed8" width="480" alt="GitHub statistics for ShivamSinghSRE, generated live by github-readme-stats from the public API. If this image is missing, use https://github.com/ShivamSinghSRE." />
</picture>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://github-readme-stats.vercel.app/api/top-langs?username=ShivamSinghSRE&amp;layout=compact&amp;hide_border=true&amp;disable_animations=true&amp;bg_color=0c1222&amp;title_color=e7edf6&amp;text_color=c5d0e0" />
  <img src="https://github-readme-stats.vercel.app/api/top-langs?username=ShivamSinghSRE&amp;layout=compact&amp;hide_border=true&amp;disable_animations=true&amp;bg_color=f4f6f9&amp;title_color=121826&amp;text_color=3d4c63" width="480" alt="Most used languages on public repositories for ShivamSinghSRE, generated live by github-readme-stats. Language share includes whatever the public API returns, including fork activity." />
</picture>

Language share follows the public API, forks included, so it is not a map of the CV.

## Opportunities

I am open to conversations about:

- Principal SRE
- Staff Platform Engineer
- Head of DevSecOps
- Cloud Security Architect
- Principal Infrastructure Engineer
- Engineering Manager
- AI Infrastructure Architect
- Consulting
- Partnerships

International remote, and relocation, including the EU with visa sponsorship.

[shivam.singhdevops@gmail.com](mailto:shivam.singhdevops@gmail.com) · [linkedin.com/in/shivam](https://linkedin.com/in/shivam)

## Background

English C1. Hindi, native. Punjabi, fluent.

B.Tech, Computer Science, National Institute of Technology Delhi, 2018.

San Francisco, CA.
