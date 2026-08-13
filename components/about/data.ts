import type { SocialLink, TimelineEntry } from "@/components/about/types";

export const SOCIAL_LINKS: SocialLink[] = [
  {
    alt: "My GitHub profile",
    href: "https://github.com/maxim-grin",
    src: "/icons/tech/github.png",
  },
  {
    alt: "Maxym Gryn",
    href: "https://linkedin.com/in/maximgrin",
    src: "/icons/tech/linkedin.png",
  },
];

export const CURRENT_STATUS: string[] = [
  "I'm exploring AI, backend systems, microservices, system design, DevOps, SRE, and platform engineering.",
  "I'm looking to collaborate on more interesting open-source projects.",
  "Fun fact: Life is a precious journey that happens only once in the universe, so enjoy it every day.",
];

export const TIMELINE_ENTRIES: TimelineEntry[] = [
  {
    type: "experience",
    title: "Senior DevOps & AI Engineer",
    periods: [
      {
        organization: "Open-Source Projects",
        role: "Independent Platform & AI Engineering",
        location: "Calgary, Alberta, Canada · Remote",
        startTime: "2026-04",
        endTime: "Present",
        icons: [
          "Python",
          "JavaScript",
          "TypeScript",
          "Bash",
          "AWS",
          "Azure",
          "GCP",
          "Cloudflare",
          "GitHub",
          "Kubernetes",
          "Terraform",
          "Docker",
          "Node.js",
          "ClaudeCode",
          "Ollama",
          "Redis",
          "PostgreSQL"
        ],
        details: [
          "Self-directed technical growth across platform engineering, cloud architecture, and applied AI, building public projects at github.com/maxim-grin.",
          "agent-sandbox: Docker sandbox framework letting an LLM agent autonomously clone, build, test and run arbitrary repositories under hard isolation: per-run networks and volumes, cap_drop: ALL, no-new-privileges, non-root execution, secrets over env vars, and no Docker socket exposure. Pluggable stack definitions cover Node/Redis, Node/PostgreSQL and .NET, with a mock mode that runs the pipeline offline and deterministically.",
          "shift-handoff: Python service that collects overnight PagerDuty, Alertmanager, Kubernetes and Loki/CloudWatch data, correlates and deduplicates alerts, and uses an LLM to generate a prioritized shift briefing in Slack. Runs as a Kubernetes CronJob; degrades per-collector rather than failing the run. (Proof of concept.)",
          "cloud-report-portal: Multi-cloud reference architecture comparing equivalent implementations of a secured document-generation service across Azure, AWS, GCP and OCI. Each version is idiomatic to its platform, Entra ID/Cognito/Identity Platform for auth, Functions/Lambda/Cloud Run for compute, Blob/S3/Cloud Storage with time-limited signed URLs,  built on managed identities, private networking, and remote state throughout. Includes a documented production-readiness pass: async refactor for bursty traffic, a retention-compliance fix, and a tier-by-tier cost model per cloud.",
        ],
      },
    ],
  },
  {
    type: "experience",
    title: "Senior DevOps Platform Engineer",
    periods: [
      {
        organization: "HP Inc",
        role: "Senior DevOps Platform Engineer",
        location: "Calgary, Alberta, Canada · Remote",
        startTime: "2020-05",
        endTime: "2026-04",
        icons: [
          "Python",
          "JavaScript",
          "TypeScript",
          "Golang",
          "Bash",
          "AWS",
          "Azure",
          "GCP",
          "GitHub",
          "Kubernetes",
          "Terraform",
          "Docker",
          "Node.js",
          "DataDog",
          "Helm",
          "Nginx",
          "Istio",
          "Cloudflare",
          "Prometheus",
          "Grafana",
          "OpenTelemetry",
          "HiveMQ",
          "Redis",
          "GithubCopilot"

        ],
        details: [
          "Owned production and staging infrastructure for HP Anyware, a multi-cloud SaaS platform (Azure, AWS, GCP) serving 200 enterprise customers and ~300,000 active sessions per day, supporting ~30 engineers across 6 delivery teams and ~20 microservice repositories.",
          "Designed, built and shipped m.a.r.i.o, a role-based release control plane (Python API + React UI) that moved the organization from weekly releases to near-daily deploys, cut rollback time from 60 minutes to 10, and reduced failed releases by 25% by shrinking change batch size. Drove adoption from one volunteer team to all 6 delivery teams across ~20 repositories; colleagues built additional tooling against the API.",
          "Built and maintained YAML Azure DevOps pipelines for Anyware Manager Enterprise, alongside GitHub Actions-based CI/CD elsewhere in the platform; active participant in SAFe Agile within the 6-team delivery organization.",
          "Cut observability costs 60%, roughly $144,000/year off a $20K/month peak Datadog bill, by reclassifying false error-level events to info during on-call shifts and reducing info-log retention from 14 days to 5. Lower spend and higher signal quality came from the same change: the noisy events driving the bill were the same ones eroding trust in alerts.",
          "Wrote a custom Kubernetes operator (Python) for HiveMQ, automating broker lifecycle, scaling and recovery on a dedicated 4-node production cluster and replacing manual intervention with declarative, self-healing management.",
          "Cut GCP spend by 80% (~$72,000/year) by consolidating compute onto Azure and AWS, re-hosting the same workloads at materially lower unit cost under existing enterprise commitments. A net reduction in total cloud spend, not a transfer between providers.",
          "Built the golden path for new services: a reusable Terraform module library paired with GitHub Actions workflow templates that scaffold a service with pre-wired CI/CD, governed dependency resolution, and version-pinned Helm/Terraform references as the promotion unit, turning multi-day setup into a self-service action.",
          "Cut Cosmos DB spend by 50% by redesigning the partitioning strategy alongside indexing and query tuning to halve RU consumption, while simultaneously raising the max-RU ceiling to eliminate peak-hour latency. Lower cost and better performance from the same change.",
          "Rolled out mandatory security gating without breaking a single release. Embedded Veracode SAST with OWASP Top 10 rulesets, Black Duck SCA and Sysdig image scanning as pipeline gates in advisory mode first, cleared each team’s finding backlog alongside them, then converted the gates to blocking, with a documented exception path requiring security-owner sign-off.",
          "Migrated package management from JFrog Artifactory to Sonatype Nexus (Docker, npm, PyPI, NuGet) using proxy-based incremental cutover so teams migrated on their own schedule with zero build disruption; fully decommissioned Artifactory for $12,000/year in savings and rebuilt Black Duck and Sysdig gating on Nexus.",
          "Authored Azure Policy as code across 4 subscriptions using deployIfNotExists and modify effects with automated remediation tasks, feeding compliance state directly into SOC 2 evidence collection and eliminating manual control attestation.",
          "Operated production Kubernetes across three clouds (2 production clusters plus staging), covering cluster lifecycle and version upgrades, Istio ingress and service-to-service mTLS, autoscaling and workload right-sizing.",
          "Administered Windows Server, Debian, and Amazon Linux (bastion hosts) supporting HP Anyware infrastructure — provisioning via PowerShell and Bash, monthly security patching, and system hardening across production environments. Provisioned test environment infrastructure with Ansible across several projects.",
          "Implemented paired-region redundancy for Cosmos DB and Kubernetes, and participated in disaster recovery fire drills to validate failover readiness.",
          "Carried production on-call for 5 years, leading 10 Sev-1/Sev-2 incidents as incident commander and driving the root-cause analysis, permanent fixes and runbooks that came out of them.",
          "Built the observability layer on Datadog, Prometheus and Grafana, integrating OpenTelemetry-instrumented services with Azure Monitor managed Prometheus for service-owned, actionable alerting.",
          "Hardened cloud access with RBAC, Azure Key Vault, automated secret rotation across Azure and AWS, and managed identities in place of long-lived credentials; deployed Azure Functions and Lambda workloads for compliance monitoring and data lifecycle management.",
        ],
      },
    ],
  },
  {
    type: "experience",
    title: "Senior Software Engineer",
    periods: [
      {
        organization: "Canada Drives Inc",
        role: "Senior Software Engineer",
        location: "Vancouver, British Columbia, Canada · On-site",
        startTime: "2018-01",
        endTime: "2020-03",
        icons: [
          "Python",
          "Node.js",
          "AWS",
          "Docker",
          "Jenkins",
          "Splunk",
          "Salesforce"
        ],
        details: [
          "Owned backend architecture and delivery for online car dealership and personal loan SaaS products, working with dealerships and finance partners across Canada to enable auto financing for customers",
          "Migrated 10 microservices to AWS Lambda (Node.js, Python), decommissioning 60% of the EC2 fleet while improving scalability under peak application load.",
          "Raised automated test coverage from 30% to 70% on credit-decisioning services, writing tests and edge-case analysis myself and enforcing coverage through Jenkins pipelines so a bad release could no longer block customer financing.",
          "Created technical architecture and documentation for backend systems, including production deployment plans for DevOps execution",
          "Led code review and task distribution across a 20-engineer team, aligning estimates and delivery timelines and producing the architecture documentation and production deployment plans executed by DevOps.",
          "Collaborated closely with Business Analysts, DevOps, Salesforce, and QA teams to deliver features and resolve blockers",
          "Participated in Scrum meetings, tracked task statuses, and collected team feedback for project retrospectives",
          "Negotiated deployment timelines with stakeholder representatives when requirements changed, balancing delivery speed with reliability",
          "Supported production troubleshooting and incident analysis using Splunk, improving issue diagnosis and operational response",
          "Cut production incidents through improved deployment workflows, Splunk-based diagnostics and cross-team runbooks."
        ],
      },
    ]
  },
  {
    type: "experience",
    title: "Principal Software Engineer | Engineering Lead",
    periods: [
      {
        organization: "Native Ads Inc",
        role: "Principal Software Engineer | Engineering Lead",
        location: "Vancouver, British Columbia, Canada · On-site & Remote",
        startTime: "2008-07",
        endTime: "2018-01",
        icons: [
          "PHP",
          "Java",
          "Scala",
          "Node.js",
          "Git",
          "JIRA",
          "Confluence",
          "MySQL",
          "PostgreSQL",
          "MongoDB",
          "RabbitMQ",
          "Redis",
          "Nginx",
          "Apache",
          "Linux"
        ],
        details: [
          "Led backend architecture and engineering for high-load advertising and social media platforms across PHP, Scala, Java and Node.js on MySQL, PostgreSQL and MongoDB; reported to the CEO on delivery, roadmap and deployment planning.",
          "caled ad-serving infrastructure to 10,000 requests/second (~860M requests/day) by breaking a concurrency ceiling that was capping platform growth: Apache’s process-per-connection model could not sustain peak load, so I partnered with systems administration to migrate the serving tier to Nginx and tune connection and worker configuration, absorbing peak traffic on existing hardware with no added infrastructure spend.",
          "Rebuilt the raw log processing pipeline and introduced master/slave database replication, halving database contention and cutting stats reporting delay from 20 minutes to 5, directly improving how fast advertisers could act on campaign data.",
          "Built and optimized backend systems using PHP, Scala, Java, and Node.js with MySQL, PostgreSQL, and MongoDB",
          "Maintained main advertising site with very high load (PHP, Java) and launched new social/advertising-related projects",
          "Delivered DevOps and reliability engineering support across production environments, emphasizing automation, deployment safety, and operational stability",
          "Improved infrastructure consistency and reduced manual operational work by standardizing deployment and support practices",
          "Made technology stack, framework, and infrastructure decisions; created project architecture and technical documentation",
          "Led code reviews, enforced code style compliance, managed repositories, and prepared unit/integration tests",
          "Implemented critical business logic and executed production deployments",
          "Supported production systems in fast-changing environments requiring troubleshooting, adaptability, and clear cross-team communication",
          "Managed engineering teams of 5–10, covering task allocation, deadline negotiation, hiring (interviews and hiring recommendations to the CEO), onboarding and annual performance reviews.",
          "Drove migration from monolith to microservices, establishing the automation and testing practices that reduced release risk across the platform.",
        ],
      },
    ],
  },
];
