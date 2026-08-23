const CONTACTS = [
  { label: "Email", value: "farrashafizhudin@gmail.com", href: "mailto:farrashafizhudin@gmail.com" },
  { label: "Phone", value: "+62 813-8595-9574", href: "tel:+6281385959574" },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/farras-hafizhudin-indra-wijaya",
    href: "https://linkedin.com/in/farras-hafizhudin-indra-wijaya/",
  },
  {
    label: "Portfolio",
    value: "farrasjay.site",
    href: "https://farrasjay.site",
  },
];

export default function Contact() {
  return (
    <footer
      id="contact"
      className="mx-auto max-w-6xl border-t-2 border-ink px-4 py-20 sm:px-8 sm:py-28"
    >
      <div className="grid grid-cols-1 gap-10 md:grid-cols-[220px_1fr]">
        <p className="font-mono text-sm uppercase tracking-widest text-muted">
          04 &middot; Contact
        </p>

        <div>
          <h2 className="font-serif text-5xl sm:text-6xl">
            Let&rsquo;s build the next best thing.
          </h2>
          <p className="mt-5 max-w-xl font-sans text-lg text-muted">
            Open to full-stack, backend, frontend, data engineering, and ux
            design roles, Graduated August 2026.
          </p>

          <dl className="mt-12 grid grid-cols-1 gap-x-8 gap-y-6 font-mono text-base sm:grid-cols-2">
            {CONTACTS.map((c) => (
              <div key={c.label} className="flex flex-col">
                <dt className="text-sm uppercase tracking-widest text-muted">
                  {c.label}
                </dt>
                <dd>
                  <a
                    href={c.href}
                    target={c.href.startsWith("http") ? "_blank" : undefined}
                    rel={c.href.startsWith("http") ? "noopener noreferrer" : undefined}
                    className="transition-colors hover:text-accent"
                  >
                    {c.value}
                  </a>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      <p className="mt-20 border-t-2 border-ink pt-6 font-mono text-xs uppercase tracking-widest text-muted">
        &copy; {new Date().getFullYear()} Farras Hafizhudin Indra Wijaya
      </p>
    </footer>
  );
}
