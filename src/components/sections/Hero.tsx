import Image from "next/image";

const INTERESTS = [
  "Full-Stack Engineer",
  "Frontend Engineer",
  "Backend Engineer",
  "Cloud",
  "DevOps",
  "QA",
  "Game Development",
];

export default function Hero() {
  return (
    <section
      id="home"
      className="bg-editorial-grid relative flex min-h-[calc(100vh-4rem)] w-full flex-col justify-between px-4 py-10 sm:px-8 sm:py-14"
    >
      <p className="font-mono text-sm uppercase tracking-widest text-muted">
        Portfolio &middot; Index 2021&ndash;2026
      </p>

      <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-[1fr_320px] md:gap-16">
        <div className="max-w-4xl">
          <h1 className="font-serif text-[13vw] leading-[0.95] tracking-tight sm:text-7xl md:text-8xl">
            Farras Hafizhudin
            <br />
            Indra Wijaya
          </h1>

          <div className="mt-8 flex flex-wrap items-center gap-2.5">
            <span className="mr-1 font-mono text-sm uppercase tracking-widest text-muted">
              Interests:
            </span>
            {INTERESTS.map((interest) => (
              <span
                key={interest}
                className="border-2 border-ink px-3 py-1.5 font-mono text-sm uppercase tracking-wide"
              >
                {interest}
              </span>
            ))}
          </div>

          <p className="mt-6 max-w-xl font-sans text-lg text-muted sm:text-xl">
            Building production-ready apps across web, mobile, and cloud —
            from Django and Spring Boot to Next.js and Flutter.
          </p>
        </div>

        <div className="relative mx-auto aspect-square w-56 shrink-0 border-2 border-ink bg-paper shadow-[8px_8px_0_0_var(--color-ink)] sm:w-72 md:mx-0 md:w-full">
          <Image
            src="/images/profile/casual.png"
            alt="Farras Hafizhudin Indra Wijaya"
            fill
            sizes="(max-width: 768px) 224px, 320px"
            quality={95}
            className="object-cover"
            priority
          />
        </div>
      </div>

      <div className="flex flex-col gap-2 font-mono text-sm uppercase tracking-widest sm:flex-row sm:items-end sm:justify-between">
        <span>Depok, Indonesia</span>
        <span className="text-accent">Fresh Graduate &middot; Aug 2026</span>
        <span>Universitas Indonesia &middot; Faculty of Computer Science</span>
      </div>
    </section>
  );
}
