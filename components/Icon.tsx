// Icons can be found in https://devicon.dev/ and https://techicons.dev/
import Image from "next/image";
import Link from "next/link";

export enum IconType {
  Tech = "tech",
  Company = "company",
}

export enum TechType {
  Languages = "Languages",
  AI = "AI",
  BackendWeb = "Backend & Web",
  CloudInfra = "Cloud & Infra",
  DevOpsCiCd = "DevOps & CI/CD",
  DataMl = "Data & ML",
  Tools = "Tools",
}

interface BaseIconDefinition {
  href: string;
  filename: string;
}

interface TechIconDefinition extends BaseIconDefinition {
  type: IconType.Tech;
  techType: TechType;
}

interface CompanyIconDefinition extends BaseIconDefinition {
  type: IconType.Company;
}

type IconDefinition =
  | TechIconDefinition
  | CompanyIconDefinition;

interface BaseResolvedIconData extends Omit<BaseIconDefinition, "filename"> {
  src: string;
}

export interface TechIconData
  extends BaseResolvedIconData,
    Omit<TechIconDefinition, "filename"> {}

export interface CompanyIconData
  extends BaseResolvedIconData,
    Omit<CompanyIconDefinition, "filename"> {}

export type IconData = TechIconData | CompanyIconData;

const ICON_BASE_PATHS: Record<IconType, string> = {
  [IconType.Tech]: "/icons/tech",
  [IconType.Company]: "/icons/company",
};

function getIconSrc({
  type,
  filename,
}: Pick<IconDefinition, "type" | "filename">) {
  return `${ICON_BASE_PATHS[type]}/${filename}`;
}

export const ICON_DATA: Record<IconType, Record<string, IconDefinition>> = {
  [IconType.Tech]: {
    PHP: {
      type: IconType.Tech,
      techType: TechType.Languages,
      href: "https://www.php.net",
      filename: "PHP.svg",
    },
    Python: {
      type: IconType.Tech,
      techType: TechType.Languages,
      href: "https://www.python.org/doc",
      filename: "Python.svg",
    },
    Golang: {
      type: IconType.Tech,
      techType: TechType.Languages,
      href: "https://go.dev",
      filename: "Golang.svg",
    },
    Java: {
      type: IconType.Tech,
      techType: TechType.Languages,
      href: "https://dev.java",
      filename: "Java.svg",
    },
    Scala: {
      type: IconType.Tech,
      techType: TechType.Languages,
      href: "https://www.scala-lang.org",
      filename: "scala.png",
    },
    JavaScript: {
      type: IconType.Tech,
      techType: TechType.Languages,
      href: "https://developer.mozilla.org/en-US/docs/Web/JavaScript",
      filename: "JavaScript.svg",
    },
    "Node.js": {
      type: IconType.Tech,
      techType: TechType.BackendWeb,
      href: "https://nodejs.org/",
      filename: "NodeJS.svg",
    },
    Express: {
      type: IconType.Tech,
      techType: TechType.BackendWeb,
      href: "https://expressjs.com/",
      filename: "Express.svg",
    },
    React: {
      type: IconType.Tech,
      techType: TechType.BackendWeb,
      href: "https://reactjs.org/",
      filename: "React.svg",
    },
    "Next.js": {
      type: IconType.Tech,
      techType: TechType.BackendWeb,
      href: "https://nextjs.org/",
      filename: "nextjs.png",
    },
    Cloudflare: {
      type: IconType.Tech,
      techType: TechType.CloudInfra,
      href: "https://www.cloudflare.com/",
      filename: "Cloudflare.svg",
    },
    Istio: {
      type: IconType.Tech,
      techType: TechType.CloudInfra,
      href: "https://istio.io",
      filename: "Istio.png",
    },
    Grafana: {
      type: IconType.Tech,
      techType: TechType.CloudInfra,
      href: "https://grafana.com/",
      filename: "Grafana.svg",
    },
    Prometheus: {
      type: IconType.Tech,
      techType: TechType.CloudInfra,
      href: "https://prometheus.io",
      filename: "Prometheus.png",
    },
    Opentelemetry: {
      type: IconType.Tech,
      techType: TechType.CloudInfra,
      href: "https://opentelemetry.io",
      filename: "opentelemetry.webp",
    },
    HiveMQ: {
      type: IconType.Tech,
      techType: TechType.CloudInfra,
      href: "https://www.hivemq.com",
      filename: "hivemq.webp",
    },
    Datadog: {
      type: IconType.Tech,
      techType: TechType.CloudInfra,
      href: "https://www.datadoghq.com/",
      filename: "datadog.jpg",
    },
    Splunk: {
      type: IconType.Tech,
      techType: TechType.CloudInfra,
      href: "https://www.splunk.com",
      filename: "splunk.jpeg",
    },
    RabbitMQ: {
      type: IconType.Tech,
      techType: TechType.CloudInfra,
      href: "https://www.rabbitmq.com",
      filename: "rabbitmq.png",
    },
    Helm: {
      type: IconType.Tech,
      techType: TechType.CloudInfra,
      href: "https://helm.sh/",
      filename: "helm.png",
    },
    NGINX: {
      type: IconType.Tech,
      techType: TechType.BackendWeb,
      href: "https://www.nginx.com/",
      filename: "NGINX.svg",
    },
    Apache: {
      type: IconType.Tech,
      techType: TechType.BackendWeb,
      href: "https://httpd.apache.org",
      filename: "apache.png",
    },
    Salesforce: {
      type: IconType.Tech,
      techType: TechType.CloudInfra,
      href: "https://www.salesforce.com",
      filename: "salesforce.png",
    },
    NPM: {
      type: IconType.Tech,
      techType: TechType.Tools,
      href: "https://www.npmjs.com/",
      filename: "NPM.svg",
    },
    "Tailwind CSS": {
      type: IconType.Tech,
      techType: TechType.BackendWeb,
      href: "https://tailwindcss.com/",
      filename: "TailwindCSS.svg",
    },
    TypeScript: {
      type: IconType.Tech,
      techType: TechType.Languages,
      href: "https://www.typescriptlang.org/docs/",
      filename: "TypeScript.svg",
    },
    Jenkins: {
      type: IconType.Tech,
      techType: TechType.DevOpsCiCd,
      href: "https://www.jenkins.io/doc",
      filename: "Jenkins.svg",
    },
    Ubuntu: {
      type: IconType.Tech,
      techType: TechType.DevOpsCiCd,
      href: "https://ubuntu.com",
      filename: "Ubuntu.svg",
    },
    Git: {
      type: IconType.Tech,
      techType: TechType.Tools,
      href: "https://git-scm.com/doc",
      filename: "Git.svg",
    },
    Docker: {
      type: IconType.Tech,
      techType: TechType.DevOpsCiCd,
      href: "https://docs.docker.com",
      filename: "Docker.svg",
    },
    Elasticsearch: {
      type: IconType.Tech,
      techType: TechType.DataMl,
      href: "https://www.elastic.co/elasticsearch",
      filename: "ElasticSearch.svg",
    },
    Kubernetes: {
      type: IconType.Tech,
      techType: TechType.CloudInfra,
      href: "https://kubernetes.io/docs/home",
      filename: "Kubernetes.svg",
    },
    Github: {
      type: IconType.Tech,
      techType: TechType.DevOpsCiCd,
      href: "https://docs.github.com/en",
      filename: "github.png",
    },
    "VS-Code": {
      type: IconType.Tech,
      techType: TechType.Tools,
      href: "https://code.visualstudio.com/docs",
      filename: "VSCode.svg",
    },
    Pytest: {
      type: IconType.Tech,
      techType: TechType.DevOpsCiCd,
      href: "https://docs.pytest.org",
      filename: "Pytest.svg",
    },
    Terraform: {
      type: IconType.Tech,
      techType: TechType.CloudInfra,
      href: "https://www.terraform.io",
      filename: "Terraform.svg",
    },
    GCP: {
      type: IconType.Tech,
      techType: TechType.CloudInfra,
      href: "https://cloud.google.com",
      filename: "GCP.svg",
    },
    AWS: {
      type: IconType.Tech,
      techType: TechType.CloudInfra,
      href: "https://aws.amazon.com",
      filename: "AWS.svg",
    },
    Azure: {
      type: IconType.Tech,
      techType: TechType.CloudInfra,
      href: "https://azure.microsoft.com",
      filename: "Azure.svg",
    },
    Linux: {
      type: IconType.Tech,
      techType: TechType.DevOpsCiCd,
      href: "https://www.linux.org",
      filename: "Linux.svg",
    },
    MongoDB: {
      type: IconType.Tech,
      techType: TechType.DataMl,
      href: "https://www.mongodb.com",
      filename: "MongoDB.svg",
    },
    TeamCity: {
      type: IconType.Tech,
      techType: TechType.DevOpsCiCd,
      href: "https://www.jetbrains.com/help/teamcity/teamcity-documentation.html",
      filename: "TeamCity.png",
    },
    JIRA: {
      type: IconType.Tech,
      techType: TechType.Tools,
      href: "https://www.atlassian.com/software/jira",
      filename: "JIRA.svg",
    },
    Confluence: {
      type: IconType.Tech,
      techType: TechType.Tools,
      href: "https://www.atlassian.com/software/confluence",
      filename: "Confluence.svg",
    },
    Bash: {
      type: IconType.Tech,
      techType: TechType.Languages,
      href: "https://www.gnu.org/software/bash/",
      filename: "Bash.svg",
    },
    CMake: {
      type: IconType.Tech,
      techType: TechType.Tools,
      href: "https://cmake.org",
      filename: "CMake.svg",
    },
    MySQL: {
      type: IconType.Tech,
      techType: TechType.DataMl,
      href: "https://www.mysql.com",
      filename: "MySQL.svg",
    },
    PostgreSQL: {
      type: IconType.Tech,
      techType: TechType.DataMl,
      href: "https://www.postgresql.org",
      filename: "postgresql.png",
    },
    Redis: {
      type: IconType.Tech,
      techType: TechType.DataMl,
      href: "https://redis.io",
      filename: "redis.png",
    },
    GithubCopilot: {
      type: IconType.Tech,
      techType: TechType.AI,
      href: "https://github.com/features/copilot",
      filename: "githubcopilot.jpg",
    },
    ClaudeCode: {
      type: IconType.Tech,
      techType: TechType.AI,
      href: "https://claude.com/product/claude-code",
      filename: "claudecode.webp",
    },
    OpenCode: {
      type: IconType.Tech,
      techType: TechType.AI,
      href: "https://opencode.ai",
      filename: "opencode.png",
    },
    OpenAICodex: {
      type: IconType.Tech,
      techType: TechType.AI,
      href: "https://openai.com/codex/",
      filename: "openiacodex.png",
    },
    Ollama: {
      type: IconType.Tech,
      techType: TechType.AI,
      href: "https://ollama.com",
      filename: "ollama.png",
    },
  },
  [IconType.Company]: {
    "HP Inc": {
      type: IconType.Company,
      href: "https://www.hp.com",
      filename: "hp.svg",
    },
    "Canada Drives Inc": {
      type: IconType.Company,
      href: "https://www.canadadrives.com",
      filename: "canadadrives.jpeg",
    },
    "Native Ads Inc": {
      type: IconType.Company,
      href: "https://www.nativeads.com",
      filename: "nativeads.jpg",
    },
    "Open-Source Projects": {
      type: IconType.Company,
      href: "https://github.com/maxim-grin",
      filename: "opensource.jpg",
    },
  },
};

export const ALL_TECH_NAMES = Object.keys(ICON_DATA[IconType.Tech]);

const ICON_ALIASES: Partial<Record<IconType, Record<string, string>>> = {
  [IconType.Tech]: {
    datadog: "Datadog",
    nodejs: "Node.js",
    "node.js": "Node.js",
    nextjs: "Next.js",
    nginx: "NGINX",
    npm: "NPM",
    tailwindcss: "Tailwind CSS",
  },
  [IconType.Company]: {
    hp: "HP Inc",
    "hp inc.": "HP Inc",
    canadadrives: "Canada Drives Inc",
    nativeads: "Native Ads Inc",
  },
};

function findCanonicalName(name: string, iconType: IconType): string | null {
  const normalizedName = name.trim();
  const aliases = ICON_ALIASES[iconType] ?? {};
  const canonicalName = aliases[normalizedName.toLowerCase()] ?? normalizedName;
  const iconGroup = ICON_DATA[iconType];

  if (iconGroup[canonicalName]) {
    return canonicalName;
  }

  const matchingKey = Object.keys(iconGroup).find(
    (key) => key.toLowerCase() === canonicalName.toLowerCase(),
  );

  return matchingKey ?? null;
}

export function getIconData(
  name: string,
  type: IconType.Tech,
): TechIconData | null;
export function getIconData(
  name: string,
  type: IconType.Company,
): CompanyIconData | null;
export function getIconData(name: string, type: IconType): IconData | null;
export function getIconData(name: string, type?: IconType): IconData | null {
  const typesToSearch = type
    ? [type]
    : [IconType.Tech, IconType.Company];

  for (const iconType of typesToSearch) {
    const canonicalName = findCanonicalName(name, iconType);

    if (!canonicalName) {
      continue;
    }

    const iconData = ICON_DATA[iconType][canonicalName];

    if (iconData) {
      return {
        ...iconData,
        src: getIconSrc(iconData),
      };
    }
  }

  return null;
}

interface IconProps {
  name: string;
  type?: IconType;
  width?: number;
  height?: number;
  alt?: string;
}

export function Icon({ name, type, width = 60, height = 60, alt }: IconProps) {
  const iconData = getIconData(name, type);

  if (!iconData) {
    console.warn(`Icon data not found for: ${name}`);
    return null;
  }

  return (
    <Link href={iconData.href}>
      <Image
        src={iconData.src}
        alt={alt ?? name}
        width={width}
        height={height}
      />
    </Link>
  );
}
