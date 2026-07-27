import Image from "next/image";

const CERTIFICATES = [
  {
    title: "World Design for Video Games",
    platform: "Coursera",
    date: "Jun 2022",
    image: "/images/activities/cert-world-design-video-games.png",
  },
  {
    title: "The Psychology of Games: Secrets of Good Game Design",
    platform: "Udemy",
    date: "May 2022",
    image: "/images/activities/cert-psychology-of-games.png",
  },
];

export default function Activities() {
  return (
    <section
      id="activities"
      className="mx-auto grid max-w-6xl grid-cols-1 gap-12 border-t-2 border-ink px-4 py-20 sm:px-8 sm:py-28 md:grid-cols-[220px_1fr]"
    >
      <div>
        <p className="font-mono text-sm uppercase tracking-widest text-muted">
          03 &middot; Activities
        </p>
      </div>

      <div className="max-w-4xl space-y-16">
        <div>
          <div className="flex items-start gap-5">
            <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-full border-2 border-ink sm:h-20 sm:w-20">
              <Image
                src="/images/activities/ukor-esport.png"
                alt="UKOR Esport Fasilkom UI logo"
                fill
                sizes="80px"
                quality={95}
                className="object-cover"
              />
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-serif text-2xl sm:text-3xl">
                  Unit Kegiatan Olahraga (UKOR) Esport Fasilkom UI
                </h3>
                <span className="font-mono text-sm uppercase tracking-widest text-muted">
                  Feb 2022 &ndash; Aug 2022
                </span>
              </div>
              <p className="mt-1 font-mono text-sm uppercase tracking-widest text-accent">
                Vice Chairman, Valorant Branch
              </p>
              <ul className="mt-4 list-disc space-y-1.5 pl-5 font-sans text-base text-muted marker:text-accent">
                <li>Managed tournaments, including rules, structure, and execution.</li>
                <li>Assisted the design team with live-stream overlays and visuals.</li>
                <li>Coordinated with other divisions to ensure smooth operations.</li>
              </ul>
            </div>
          </div>
        </div>

        <div>
          <h3 className="font-mono text-sm uppercase tracking-widest text-accent">Thesis</h3>
          <div className="mt-4 flex flex-col gap-6 sm:flex-row sm:items-start">
            <div className="relative aspect-3/4 w-32 shrink-0 border-2 border-ink bg-white shadow-[6px_6px_0_0_var(--color-ink)] sm:w-40">
              <Image
                src="/images/activities/thesis-cover.png"
                alt="Thesis title page preview"
                fill
                sizes="160px"
                quality={95}
                className="object-contain"
              />
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-3">
                <div className="relative h-10 w-10 shrink-0">
                  <Image
                    src="/images/education/makara-fasilkom.png"
                    alt="Faculty of Computer Science, Universitas Indonesia logo"
                    fill
                    sizes="40px"
                    quality={95}
                    className="object-contain"
                  />
                </div>
                <span className="font-mono text-sm uppercase tracking-widest text-muted">
                  Faculty of Computer Science, Universitas Indonesia &middot; 2026
                </span>
              </div>
              <h4 className="mt-3 font-serif text-2xl leading-snug sm:text-3xl">
                Deforestation Detection on Sentinel-2 Satellite Imagery Using
                Index Based Thresholding and Deep Learning
              </h4>
              <p className="mt-3 font-sans text-base text-muted">
                Undergraduate thesis combining index-based thresholding with
                deep learning models to detect deforestation from Sentinel-2
                satellite imagery. Co-authored with Majid Rajendra Rahmat.
              </p>
            </div>
          </div>
        </div>

        <div>
          <h3 className="font-mono text-sm uppercase tracking-widest text-accent">
            Courses &amp; Certifications
          </h3>
          <ul className="mt-4 space-y-5">
            {CERTIFICATES.map((cert) => (
              <li key={cert.title} className="flex flex-wrap items-center gap-5">
                <div className="relative aspect-4/3 w-32 shrink-0 border-2 border-ink bg-white shadow-[4px_4px_0_0_var(--color-ink)] sm:w-40">
                  <Image
                    src={cert.image}
                    alt={`${cert.title} certificate`}
                    fill
                    sizes="160px"
                    quality={95}
                    className="object-contain"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="font-sans text-lg font-medium leading-snug">{cert.title}</p>
                  <p className="mt-1 font-mono text-sm uppercase tracking-wide text-muted">
                    {cert.platform} &middot; {cert.date}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
