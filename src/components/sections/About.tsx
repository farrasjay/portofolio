import Image from "next/image";
import { SKILL_ICONS } from "@/data/skillIcons";

const FOCUS = [
  "Django",
  "Spring Boot",
  "Flutter",
  "Node",
  "React",
  "Next.js",
  "PostgreSQL",
  "AWS",
  "Docker",
  "Kubernetes",
];

export default function About() {
  return (
    <section
      id="about"
      className="mx-auto grid max-w-6xl grid-cols-1 gap-12 border-t-2 border-ink px-4 py-20 sm:px-8 sm:py-28 md:grid-cols-[220px_1fr]"
    >
      <div>
        <p className="font-mono text-sm uppercase tracking-widest text-muted">
          01 &middot; About
        </p>
      </div>

      <div className="max-w-4xl space-y-12">
        <p className="font-serif text-xl leading-relaxed sm:text-2xl">
          Dedicated computer science fresh graduate student with adequate
          knowledge in a wide variety of modern development frameworks and
          technologies. Solid foundation in working with Django, Spring Boot,
          Flutter, Node, React and Next, enabling the development and
          reliability of production-ready apps, as well as SQL for database
          management and querying. Proficient in Git workflows and
          collaborative development using tickets and pull requests.
          Well-versed in CI/CD practices for streamlining deployment
          workflows. Strong dedication within problem-solving cases and
          abilities.
        </p>

        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2">
          <div>
            <h3 className="font-mono text-sm uppercase tracking-widest text-accent">
              Education
            </h3>
            <div className="mt-4 flex items-start gap-4">
              <div className="relative h-14 w-14 shrink-0 sm:h-16 sm:w-16">
                <Image
                  src="/images/education/makara-ui.png"
                  alt="Universitas Indonesia logo"
                  fill
                  sizes="64px"
                  quality={95}
                  className="object-contain"
                />
              </div>
              <div>
                <p className="font-sans text-lg font-medium leading-snug">
                  Faculty of Computer Science, Universitas Indonesia
                </p>
                <p className="mt-1 font-sans text-base text-muted">
                  Bachelor of Computer Science &middot; GPA 3.09 / 4.00
                </p>
                <p className="mt-1 font-mono text-sm uppercase tracking-wide text-muted">
                  Aug 2026
                </p>
              </div>
            </div>
          </div>

          <div>
            <h3 className="font-mono text-sm uppercase tracking-widest text-accent">
              Focus
            </h3>
            <ul className="mt-4 flex flex-wrap gap-2.5">
              {FOCUS.map((item) => {
                const Icon = SKILL_ICONS[item];
                return (
                  <li
                    key={item}
                    className="flex items-center gap-2 border-2 border-ink px-3 py-1.5 font-sans text-sm"
                  >
                    {Icon && <Icon className="h-4 w-4 shrink-0" />}
                    {item}
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
