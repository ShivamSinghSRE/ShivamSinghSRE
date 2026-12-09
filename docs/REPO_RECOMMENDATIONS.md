# Repository recommendations

Apply these by hand. This pull request does not change any repository except the profile README.

GitHub allows six pins. The order below is left to right.

Before pinning `Envoy-Proxy-Go` and `LogCleanUp-Linux`, remove `move_secrets.sh` from both. The script is described in [the audit](PROFILE_AUDIT.md). Before pinning `prometheus-grafana-kubernetes`, open the PNG, PDF and docx and confirm they show no cluster names or internal hosts.

## Pin set

### 1. Terragrunt-Aws-Private-Eks

- URL: [Terragrunt-Aws-Private-Eks](https://github.com/ShivamSinghSRE/Terragrunt-Aws-Private-Eks)
- Current description: `IaC journey to deploy an EKS cluster with terragrunt`
- Proposed description: `Terragrunt and Terraform for a private Amazon EKS cluster, with a remote state backend and a small module layout.`
- Proposed topics: `terraform`, `terragrunt`, `aws`, `amazon-eks`, `kubernetes`, `infrastructure-as-code`
- Current topics to replace: `aws`, `eks-cluster`, `terragrunt`

### 2. Envoy-Proxy-Go

- URL: [Envoy-Proxy-Go](https://github.com/ShivamSinghSRE/Envoy-Proxy-Go)
- Current description: empty
- Proposed description: `Minimal Envoy xDS control plane in Go: a snapshot cache, a gRPC server, and a sample Envoy config. A study repo, not a production mesh.`
- Proposed topics: `envoy`, `golang`, `xds`, `service-mesh`

Go is not listed as a CV skill. The description calls this a study repo on purpose.

### 3. prometheus-grafana-kubernetes

- URL: [prometheus-grafana-kubernetes](https://github.com/ShivamSinghSRE/prometheus-grafana-kubernetes)
- Current description: empty
- Proposed description: `Prometheus and Grafana Helm values for Kubernetes, with a storage class and dashboard notes.`
- Proposed topics: `prometheus`, `grafana`, `kubernetes`, `helm`, `observability`

### 4. LogCleanUp-Linux

- URL: [LogCleanUp-Linux](https://github.com/ShivamSinghSRE/LogCleanUp-Linux)
- Current description: the long maintenance-script sentence already on the repo. Replace it with the shorter line so it fits the pin.
- Proposed description: `Bash maintenance for Linux hosts: log retention, Elasticsearch index cleanup, and memory and disk snapshots.`
- Proposed topics: `bash`, `linux`, `sre`, `observability`

While editing, point the README at `cleanup_script.sh`. It currently names `maintenance_script.sh`, which is not in the tree.

### 5. Azure_DevOps_React_IOS_CI_CD

- URL: [Azure_DevOps_React_IOS_CI_CD](https://github.com/ShivamSinghSRE/Azure_DevOps_React_IOS_CI_CD)
- Current description: empty
- Proposed description: `Azure DevOps pipeline for a React iOS build: certificate install, Xcode archive, and App Center distribution. Secrets stay in a variable group.`
- Proposed topics: `azure-devops`, `cicd`, `ios`

The distribution group id in `azure-pipeline-ios.yml` should move to a variable before this repo is used as a public sample. See the audit.

### 6. AWS_AMI_Creation

- URL: [AWS_AMI_Creation](https://github.com/ShivamSinghSRE/AWS_AMI_Creation)
- Current description: `Serverless — Automate AMI creation and deletion using AWS Lambda`
- Proposed description: `Lambda functions that create and delete EC2 AMIs on a schedule, with an IAM role document and setup notes. Personal copy of a public AMI-backup walkthrough.`
- Proposed topics: `aws`, `aws-lambda`, `ec2`, `backup`

The last sentence is there so the pin does not read as a unique product. A fork, `AWS-AMI-Automated-Creation-Deletion`, covers the same ground and should not also be pinned.

## Pins to remove

| Current pin | Why |
| --- | --- |
| `safehousetech/active-defense-block-lists` | Another organisation's repository. Commit search returned 476 hits for `author:ShivamSinghSRE`. Confirm that login before deciding it matters more than one of the six above. |
| `AWS-AMI-Automated-Creation-Deletion` | Fork, duplicate of pin 6. |
| `config-rules-cloudformation` | Untouched fork from 2018. |
| `governance` | Unrelated fork from 2019. |
| `kubernetes-helm-canary-blue-green-master` | Empty. |

`AWS_AMI_Creation` is already pinned. It stays, with the new description, and moves to position 6.

## Considered and rejected

| Repository | Why it is not in the six |
| --- | --- |
| `kubernetes-helm-canary-blue-green-master` | Empty. The FIFA Women's World Cup work is real. This repository is not. |
| `Golang-DevOps` | License and a 15-byte README. |
| `azure-devops` | One IAM template. |
| `Multi-Stage-pipeline-for-AzureDevops` | Vendored demo, two folders deep. |
| `Terraform_prod` | `CODEOWNERS` still names `@brikis98` and `@yorinasub17`. The layout matches the public Terragrunt live example, also forked here as `terragrunt-infrastructure-live-example`. Useful as private study. Misleading as a pin. |
| `Docker_Sonarqube-Scanner` | Commits `node_modules` and a scanner working directory. |

## Descriptions only, if he wants the rejected repos to stop looking abandoned

Not pins. Still his decision.

| Repository | Proposed description |
| --- | --- |
| `Terraform_prod` | `Study copy of a public Terragrunt live-repo layout for non-prod and prod. Not a customer estate.` |
| `Golang-DevOps` | `Placeholder. No sample checked in yet.` |
| `kubernetes-helm-canary-blue-green-master` | `Empty. Canary and blue-green notes were not added.` |

## Reference repositories to build later

Do not create these empty.

| Name | What would make it worth a pin |
| --- | --- |
| `enterprise-kubernetes-platform` | A private cluster baseline with policy, workload identity, and a GitOps app-of-apps. Fictional names only. |
| `devsecops-security-pipeline` | Reusable blocking templates for Gitleaks, Semgrep, Trivy, Grype, Checkov, SBOM and ZAP, with a fixture that fails on purpose. |
| `slo-error-budget` | Prometheus rules and a one-page error-budget report for a fictional service. |
| `finops-rightsizing` | A read-only cost note on synthetic billing data. |
