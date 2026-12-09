# Project case studies

Long form for the eight projects named on the CV. Clients are named because Shivam approved it. Every diagram is a sanitised product flow: no hostnames, no IP addresses, no subscription IDs, no internal URLs, no security-group identifiers.

Where the CV does not state a control, a number, or a product, the section says so.

## FIFA World Cup Qatar 2022

Neoma AI, Head of Infrastructure, October 2021–October 2022.

![Private EKS flow: WAF, firewall, EKS, Datadog, Security Hub](../assets/architecture/fifa-eks.svg)

**Challenge.** The tournament platform had to run on a private EKS cluster, with edge protection and security findings visible to operators, and releases that did not take the service down.

**Architecture.** Private Amazon EKS, a WAF in front, a network firewall, AWS Security Hub checks, and Datadog for monitoring. The diagram is those planes and nothing else.

**Stack.** Amazon EKS, AWS WAF, network firewall, AWS Security Hub, Datadog.

**Security controls.** WAF, network firewall, Security Hub checks. Rule contents, account topology, and log sinks are not stated.

**Reliability.** Zero-downtime progressive delivery.

**Contribution.** Built the platform.

**Outcomes.** Zero-downtime releases for this platform. No availability percentage, request volume, or region count is stated for the event. The 99.99% figure belongs to Google Operations Center and is not reused here.

## FIFA Women's World Cup 2023

Neoma AI, same role.

![Release path: CI, canary, blue-green, automated rollback](../assets/architecture/gitops-delivery.svg)

**Challenge.** Ship a Kubernetes workload for the tournament with a gradual release and a way back if the new version misbehaves.

**Architecture.** CI/CD onto Kubernetes. Canary and blue-green delivery. Automated rollback.

**Stack.** Kubernetes, canary delivery, blue-green delivery. The CI product is not named for this project.

**Security controls.** Not itemised on the CV beyond the release controls. None are added here.

**Reliability.** Canary, blue-green, automated rollback, and zero-downtime releases.

**Contribution.** Built the CI/CD platform.

**Outcomes.** Zero-downtime releases. No error-rate or duration figure is stated.

## GAIA, global Kubernetes platform

Neoma AI, same role.

![GAIA: Terraform, EKS, Argo CD, multi-region ECR](../assets/architecture/gaia-gitops.svg)

**Challenge.** Teams needed a repeatable EKS footprint and a GitOps path, with container images available in more than one region.

**Architecture.** Terraform templates that stand up EKS, an automated Argo CD install, and multi-region Amazon ECR so GitOps has images close to the cluster.

**Stack.** Terraform, Amazon EKS, Argo CD, Amazon ECR.

**Security controls.** Not itemised for GAIA beyond the shape of the platform. Pod security, IRSA, and image signing are not claimed.

**Reliability.** GitOps delivery through Argo CD. RTO and RPO are not stated.

**Contribution.** Created the Terraform templates and the Argo CD automation.

**Outcomes.** A reusable GitOps path for EKS. No cost or lead-time number is stated for GAIA. The 40% deployment-time result is from Nexus Ocean AI, a later role.

## Transport Ministry of Greece

Neoma AI, same role.

![GitOps, Helm, Istio, chaos experiments](../assets/architecture/istio-resilience.svg)

**Challenge.** Releases and failure modes needed to be visible before they reached production.

**Architecture.** GitOps release workflows, Helm charts, an Istio service mesh, and chaos engineering run to expose failure modes ahead of production.

**Stack.** GitOps, Helm, Istio, chaos engineering. The cloud provider for this project is not named.

**Security controls.** The Istio service mesh is stated. Mutual TLS, authorization policy, and certificate handling are not stated, so they are not claimed.

**Reliability.** Chaos experiments before production, and GitOps releases. The same role also ran AWS and Azure (EC2, S3, RDS) and moved a monolith to Docker microservices. Those are role-level and are not attributed only to this ministry system.

**Contribution.** Delivered the workflows and charts, operated the mesh, and ran the chaos experiments.

**Outcomes.** Failure modes found before production. No error-budget or downtime figure is stated for this system.

## Dhamecha Group Security Intelligence Platform

Ezaix, Head of DevSecOps, January 2026–present.

![Fifty pipelines sync every five minutes into Fastify and PostgreSQL on AKS](../assets/architecture/findings-register.svg)

**Challenge.** Findings from a large set of pipelines were spread too widely to review as one estate.

**Architecture.** A register running on AKS. React and TypeScript in the browser. Fastify and PostgreSQL behind Traefik. A sync reads 50 Azure DevOps pipelines every five minutes. The register has RBAC, secret redaction, and an audit log.

**Stack.** React, TypeScript, Fastify, PostgreSQL, AKS, Traefik, Azure DevOps.

**Security controls.** Role-based access, redacted secrets, audit log. The redaction approach is not described beyond the fact of redaction.

**Reliability.** A five-minute sync cadence is stated. Replica count, RPO, and on-call are not stated.

**Contribution.** Built the platform.

**Outcomes.** One findings register fed by 50 pipelines. No reduction percentage is stated for this product.

## Dhamecha Group DevSecOps pipeline gates

Ezaix, same role, same client.

![Blocking gate: Gitleaks, Semgrep, Trivy and Grype, Checkov, OWASP ZAP](../assets/architecture/pipeline-gates.svg)

**Challenge.** HRMS pipelines could merge vulnerable images, leaked secrets, and unreviewed infrastructure changes.

**Architecture.** A blocking gate packaged as reusable Azure DevOps templates and wired into four HRMS pipelines.

**Stack.** Azure DevOps, Gitleaks, Semgrep, Trivy, Grype, Checkov, SBOM generation, OWASP ZAP.

**Security controls.** The scanners above, as a blocking gate. Related work on the same client, called out separately on the CV: HRMS containers on AKS hardened with a non-root user, a read-only root filesystem, dropped capabilities, health probes, and Helm atomic rollback. A base image carrying 23 critical and 264 high CVEs was replaced with an image that passed Trivy and Grype with zero blocking findings.

**Reliability.** Helm atomic rollback on the hardened workloads. The CV does not describe retry or quarantine behavior beyond the gate being blocking.

**Contribution.** Wrote the gate and the container hardening. Audited 8 of 49 pipelines against OWASP CI/CD risks.

**Outcomes.** The audit logged 27 findings, including 2 critical and 10 high. That count covers 8 pipelines, not the other 41. The replacement image had zero blocking findings from Trivy and Grype.

## Multi-tenant Azure compliance readiness

Ezaix, same role. Named client: Keurig Dr Pepper. Three further tenants are on the CV and are not named. Their names are not guessed.

![Four tenants, each with its own AKS cluster and Atlas project](../assets/architecture/four-tenants.svg)

**Challenge.** Four production tenants, including enterprise and US government estates, needed isolation and evidence for SOC 2, with ISO 27001 in scope for the environments the role describes.

**Architecture.** Each tenant has its own AKS cluster and its own MongoDB Atlas project. CIS-aligned Azure and AKS controls. Legacy VMs moved onto AKS and managed data services, which shrank the unmanaged attack surface.

**Stack.** Azure, AKS, MongoDB Atlas. The role's delivery gates use Trivy (image and IaC), Gitleaks, signed commits, staged GitOps promotion, and Helm atomic deploys. Change records sit in Jira and Azure Repos.

**Security controls.** The role describes the set used across these tenants: least-privilege RBAC, Key Vault for secrets, non-root containers, resource requests and limits, HPA minimums, and TLS on ingress, plus the five gates above.

**Reliability.** HPA minimums, staged promotion, and Helm atomic deploys with a documented rollback. No availability percentage is stated for these tenants. Two high-severity production incidents in the role, an authentication outage and a TLS handshake failure, were closed with documented root cause. They are role-level and are not pinned to a single named tenant.

**Contribution.** Led the security, SRE and compliance work across the four tenants, including the VM migration.

**Outcomes.** SOC 2 evidence for the four tenants. The migration saved about USD 1,100 a month. The 40–50% FinOps range in the CV summary is a different, broader claim and is not restated as this migration's percentage.

## Private SOC 2 AKS platform

Ezaix, same role. Client: State of South Dakota.

![Front Door WAF, VPN Gateway, deny-by-default firewall, private AKS](../assets/architecture/private-edge.svg)

**Challenge.** A SOC 2 production platform that is private by default, on its own subscriptions.

**Architecture.** Built with Bicep on dedicated subscriptions. Deny-by-default Azure Firewall. VPN Gateway. Private API access. Azure Front Door Premium in front, with WAF, bot protection, rate limiting, and HSTS.

**Stack.** Bicep, AKS, Azure Firewall, VPN Gateway, Azure Front Door Premium, WAF.

**Security controls.** The controls named in this project's CV entry, listed above. Surrounding Ezaix standards such as Key Vault are described in the multi-tenant study and are not repeated as if they were unique to this design.

**Reliability.** Private API access and a WAF at the edge. RTO, RPO, backup, and multi-region behaviour are not stated for this platform.

**Contribution.** Delivered the private AKS platform.

**Outcomes.** A deny-by-default private platform with Front Door Premium WAF. No uptime or cost figure is attached to this project on the CV.

The CV lists this platform as its own project and also describes four isolated production tenants. It does not say whether the State of South Dakota platform is one of those four. This write-up does not choose.

## Reference pattern

The portfolio's interactive diagram uses one generalised pattern, not a customer network.

![Edge, private network, Kubernetes, GitOps gates, SLOs](../assets/architecture/platform-pattern.svg)

It combines planes that recur across the work: a WAF and TLS at the edge, private networking, Kubernetes with policy and least privilege, GitOps gates, and SLO signals. It is a teaching view. It is not a map of any client's estate.
