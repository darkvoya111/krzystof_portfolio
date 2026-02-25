"use client";

import {
  FaBrain,
  FaCloud,
  FaDatabase,
  FaCode,
  FaServer,
  FaCheckCircle,
  FaStream,
  FaFlask,
  FaCodeBranch,
} from "react-icons/fa";
import {
  SiTensorflow,
  SiPytorch,
  SiPython,
  SiDocker,
  SiKubernetes,
  SiTerraform,
  SiGithub,
  SiJenkins,
  SiFastapi,
  SiFlask,
  SiDjango,
  SiPrometheus,
  SiGrafana,
  SiAmazonaws,
  SiMicrosoftazure,
  SiGooglecloud,
  SiPostgresql,
  SiMongodb,
  SiApache,
  SiDatabricks,
  SiReact,
  SiNextdotjs,
  SiExpress,
  SiGraphql,
  SiVuedotjs,
  SiAngular,
  SiTailwindcss,
  SiRedux,
  SiHtml5,
  SiCss3,
  SiSass,
  SiJavascript,
  SiTypescript,
  SiCplusplus,
  SiCsharp,
  SiGo,
  SiPytest,
  SiJest,
  SiCypress,
  SiPandas,
  SiNumpy,
  SiScikitlearn,
  SiOpenai,
  SiMlflow,
  SiApacheairflow,
  SiNginx,
  SiRabbitmq,
  SiApachekafka,
  SiLaravel,
  SiRedis,
  SiMysql,
  SiPhp,
  SiDotnet,
  SiFlutter,
  SiDart,
  SiGitlab,
  SiOracle,
  SiMariadb,
  SiSpringboot,
  SiNodedotjs,
  SiGodotengine,
} from "react-icons/si";
import type { IconType } from "react-icons";

// Section title -> icon for section header
export const SECTION_ICONS: Record<string, IconType> = {
  "AI/ML": FaBrain,
  "DL/ML Frameworks": SiTensorflow,
  "MLOps & DevOps (CI/CD)": SiDocker,
  "Cloud & Infra": FaCloud,
  "Data & Storage": FaDatabase,
  "Programming Languages": FaCode,
  "Web Development": SiReact,
  "Testing & QA": FaCheckCircle,
  "Messaging & Streaming": FaStream,
  Frontend: SiReact,
  DevOps: SiDocker,
  Backend: FaServer,
  Databases: FaDatabase,
  "Game Development": SiGodotengine,
};

// Section title -> gradient classes and icon color for vivid styling
export const SECTION_COLORS: Record<
  string,
  { gradient: string; iconColor: string; iconBg: string; border: string; pillBg: string }
> = {
  Frontend: {
    gradient: "from-amber-400 via-orange-400 to-rose-500",
    iconColor: "text-amber-400",
    iconBg: "bg-gradient-to-br from-amber-500/25 to-rose-500/25 ring-amber-400/40",
    border: "border-amber-400/25",
    pillBg: "hover:from-amber-500/25 hover:to-rose-500/25",
  },
  DevOps: {
    gradient: "from-cyan-400 via-sky-400 to-blue-500",
    iconColor: "text-cyan-400",
    iconBg: "bg-gradient-to-br from-cyan-500/25 to-blue-500/25 ring-cyan-400/40",
    border: "border-cyan-400/25",
    pillBg: "hover:from-cyan-500/25 hover:to-blue-500/25",
  },
  Backend: {
    gradient: "from-violet-400 via-purple-400 to-fuchsia-500",
    iconColor: "text-violet-400",
    iconBg: "bg-gradient-to-br from-violet-500/25 to-fuchsia-500/25 ring-violet-400/40",
    border: "border-violet-400/25",
    pillBg: "hover:from-violet-500/25 hover:to-fuchsia-500/25",
  },
  Databases: {
    gradient: "from-emerald-400 via-teal-400 to-cyan-500",
    iconColor: "text-emerald-400",
    iconBg: "bg-gradient-to-br from-emerald-500/25 to-cyan-500/25 ring-emerald-400/40",
    border: "border-emerald-400/25",
    pillBg: "hover:from-emerald-500/25 hover:to-cyan-500/25",
  },
};

const DEFAULT_SECTION_COLOR = {
  gradient: "from-purple-400 to-cyan-500",
  iconColor: "text-purple-400",
  iconBg: "bg-gradient-to-br from-purple-500/20 to-cyan-500/20 ring-purple-400/50",
  border: "border-purple-400/30",
  pillBg: "hover:from-purple-500/25 hover:to-cyan-500/25",
};

export function getSectionColor(sectionTitle: string) {
  return SECTION_COLORS[sectionTitle] ?? DEFAULT_SECTION_COLOR;
}

// Skill name -> icon for pill (partial match or exact)
export const SKILL_ICON_MAP: Record<string, IconType> = {
  // AI/ML & frameworks
  "Gen AI": FaBrain,
  "LLM": FaBrain,
  TensorFlow: SiTensorflow,
  "TensorFlow Lite": SiTensorflow,
  PyTorch: SiPytorch,
  "Scikit-learn": SiScikitlearn,
  "Hugging Face Transformers": FaBrain,
  XGBoost: FaBrain,
  MLflow: SiMlflow,
  Kubeflow: SiKubernetes,
  Gensim: FaBrain,
  spaCy: FaBrain,
  NumPy: SiNumpy,
  Pandas: SiPandas,
  // MLOps & DevOps
  Docker: SiDocker,
  Kubernetes: SiKubernetes,
  Terraform: SiTerraform,
  "GitHub Actions": SiGithub,
  Jenkins: SiJenkins,
  FastAPI: SiFastapi,
  Flask: SiFlask,
  Django: SiDjango,
  Prometheus: SiPrometheus,
  Grafana: SiGrafana,
  Nginx: SiNginx,
  Airflow: SiApacheairflow,
  // Cloud
  "AWS SageMaker": SiAmazonaws,
  "AWS Lambda": SiAmazonaws,
  "AWS Bedrock": SiAmazonaws,
  EC2: SiAmazonaws,
  S3: SiAmazonaws,
  RDS: SiAmazonaws,
  Azure: SiMicrosoftazure,
  GCP: SiGooglecloud,
  // Data & Storage
  PostgreSQL: SiPostgresql,
  MongoDB: SiMongodb,
  "Apache Spark": SiApache,
  DataBricks: SiDatabricks,
  // Languages
  Python: SiPython,
  JavaScript: SiJavascript,
  TypeScript: SiTypescript,
  "C/C++": SiCplusplus,
  "C++": SiCplusplus,
  Go: SiGo,
  "C#": SiCsharp,
  Golang: SiGo,
  // Web
  ReactJS: SiReact,
  "Next.js": SiNextdotjs,
  "Express.js": SiExpress,
  GraphQL: SiGraphql,
  Vue: SiVuedotjs,
  Angular: SiAngular,
  "Tailwind CSS": SiTailwindcss,
  TailwindCSS: SiTailwindcss,
  Redux: SiRedux,
  HTML5: SiHtml5,
  "HTML/CSS/jQuery": SiHtml5,
  CSS3: SiCss3,
  SCSS: SiSass,
  // Testing
  Pytest: SiPytest,
  Jest: SiJest,
  Cypress: SiCypress,
  TDD: FaCheckCircle,
  BDD: FaCheckCircle,
  // Extra backend & DevOps
  AWS: SiAmazonaws,
  GitLab: SiGitlab,
  Java: FaCodeBranch,
  "Spring Boot": SiSpringboot,
  Scala: FaCodeBranch,
  Laravel: SiLaravel,
  CodeIgniter: FaCodeBranch,
  OAuth: FaCodeBranch,
  Celery: FaCodeBranch,
  Selenium: FaCodeBranch,
  ".NET": SiDotnet,
  PHP: SiPhp,
  "Node.js": SiNodedotjs,
  MySQL: SiMysql,
  Oracle: SiOracle,
  Cassandra: FaDatabase,
  MariaDB: SiMariadb,
  "Microsoft SQL Server": FaDatabase,
  Redis: SiRedis,
  Flutter: SiFlutter,
  Dart: SiDart,
  // Game Development
  "Godot Engine": SiGodotengine,
  Godot: SiGodotengine,
  GDScript: FaCode,
  "2D/3D": FaCodeBranch,
  "Scene composition": FaCodeBranch,
  "Signals & nodes": FaCodeBranch,
  TileMap: FaCodeBranch,
  AnimationPlayer: FaCodeBranch,
  Particles: FaCodeBranch,
  // Messaging
  RabbitMQ: SiRabbitmq,
  "Apache Kafka": SiApachekafka,
};

export const DEFAULT_SKILL_ICON = FaCodeBranch;

function normalizeSkillKey(s: string): string {
  return s.replace(/\s+/g, " ").trim().toLowerCase();
}

export function getSkillIcon(skillName: string): IconType {
  const exact = SKILL_ICON_MAP[skillName];
  if (exact) return exact;
  const normalized = normalizeSkillKey(skillName);
  const entry = Object.entries(SKILL_ICON_MAP).find(([key]) =>
    normalizeSkillKey(key).includes(normalized) || normalized.includes(normalizeSkillKey(key))
  );
  return entry ? entry[1] : DEFAULT_SKILL_ICON;
}

export function getSectionIcon(sectionTitle: string): IconType {
  return SECTION_ICONS[sectionTitle] ?? FaCode;
}
