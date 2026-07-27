import { SKILL_ICONS } from "@/data/skillIcons";

const SKILL_GROUPS = [
  {
    label: "Languages",
    items: ["Python", "Java", "JavaScript", "TypeScript", "Dart", "SQL"],
  },
  {
    label: "Frameworks",
    items: ["Django", "Spring Boot", "Flutter", "Node", "React", "Next.js", "FastAPI"],
  },
  {
    label: "Database",
    items: ["PostgreSQL", "SQLite", "MongoDB", "AWS RDS", "ORM"],
  },
  {
    label: "Platforms",
    items: ["AWS", "GCP", "Git", "GitHub", "GitLab", "Docker", "Kubernetes", "Firebase", "Supabase", "Vercel"],
  },
  {
    label: "DevOps",
    items: ["CI/CD Pipelines", "Deployment Automation"],
  },
];

export default function Skills() {
  return (
    <section
      id="skills"
      className="mx-auto grid max-w-6xl grid-cols-1 gap-12 border-t-2 border-ink px-4 py-20 sm:px-8 sm:py-28 md:grid-cols-[220px_1fr]"
    >
      <div>
        <p className="font-mono text-sm uppercase tracking-widest text-muted">
          02 &middot; Skills
        </p>
      </div>

      <div className="grid max-w-4xl grid-cols-1 gap-10 sm:grid-cols-2">
        {SKILL_GROUPS.map((group) => (
          <div key={group.label}>
            <h3 className="font-mono text-sm uppercase tracking-widest text-accent">
              {group.label}
            </h3>
            <ul className="mt-4 flex flex-wrap gap-2.5">
              {group.items.map((item) => {
                const Icon = SKILL_ICONS[item];
                return (
                  <li
                    key={item}
                    className="flex items-center gap-2 border-2 border-ink px-3 py-1.5 font-sans text-sm text-ink"
                  >
                    {Icon && <Icon className="h-4 w-4 shrink-0" />}
                    {item}
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
