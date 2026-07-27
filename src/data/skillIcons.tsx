import type { ComponentType } from "react";
import {
  SiPython,
  SiJavascript,
  SiTypescript,
  SiDart,
  SiDjango,
  SiSpringboot,
  SiFlutter,
  SiNodedotjs,
  SiReact,
  SiNextdotjs,
  SiFastapi,
  SiPostgresql,
  SiSqlite,
  SiMongodb,
  SiGooglecloud,
  SiGit,
  SiGithub,
  SiGitlab,
  SiDocker,
  SiKubernetes,
  SiFirebase,
  SiSupabase,
  SiVercel,
} from "react-icons/si";
import { FaJava, FaAws } from "react-icons/fa6";
import { Database, Layers, Workflow, Rocket } from "lucide-react";

type IconComponent = ComponentType<{ className?: string }>;

/** Tech-stack label -> logo/icon. Rendered monochrome (currentColor) to match the editorial palette. */
export const SKILL_ICONS: Record<string, IconComponent> = {
  Python: SiPython,
  Java: FaJava,
  JavaScript: SiJavascript,
  TypeScript: SiTypescript,
  Dart: SiDart,
  SQL: Database,

  Django: SiDjango,
  "Spring Boot": SiSpringboot,
  Flutter: SiFlutter,
  Node: SiNodedotjs,
  React: SiReact,
  "Next.js": SiNextdotjs,
  FastAPI: SiFastapi,

  PostgreSQL: SiPostgresql,
  SQLite: SiSqlite,
  MongoDB: SiMongodb,
  "AWS RDS": FaAws,
  ORM: Layers,

  AWS: FaAws,
  GCP: SiGooglecloud,
  Git: SiGit,
  GitHub: SiGithub,
  GitLab: SiGitlab,
  Docker: SiDocker,
  Kubernetes: SiKubernetes,
  Firebase: SiFirebase,
  Supabase: SiSupabase,
  Vercel: SiVercel,

  "CI/CD Pipelines": Workflow,
  "Deployment Automation": Rocket,
};
