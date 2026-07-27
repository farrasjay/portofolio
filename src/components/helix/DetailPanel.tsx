"use client";

import { useState } from "react";
import Image from "next/image";
import { ExternalLink } from "lucide-react";
import type { Project } from "@/data/projects";

type DetailPanelProps = {
  project: Project | null;
  indexLabel: string;
  onClose: () => void;
  mobile: boolean;
};

export default function DetailPanel({
  project,
  indexLabel,
  onClose,
  mobile,
}: DetailPanelProps) {
  const open = project !== null;

  return (
    <div
      className={
        mobile
          ? `fixed inset-0 z-[60] flex flex-col overflow-y-auto bg-paper transition-transform duration-300 ${
              open ? "translate-x-0" : "translate-x-full pointer-events-none"
            }`
          : `helix-detail-panel absolute bottom-10 right-0 top-14 z-30 flex w-full flex-col overflow-y-auto border-l-2 border-ink bg-paper transition-transform duration-300 sm:w-115 ${
              open ? "translate-x-0" : "translate-x-full pointer-events-none"
            }`
      }
      aria-hidden={!open}
    >
      {project && (
        <ProjectDetailBody
          key={project.id}
          project={project}
          indexLabel={indexLabel}
          onClose={onClose}
        />
      )}
    </div>
  );
}

function ProjectDetailBody({
  project,
  indexLabel,
  onClose,
}: {
  project: Project;
  indexLabel: string;
  onClose: () => void;
}) {
  const images = [project.cover, ...project.gallery];
  const [activeImage, setActiveImage] = useState(0);

  return (
    <>
      <div className="flex items-center justify-between border-b-2 border-ink px-6 py-4 font-mono text-sm uppercase tracking-widest">
        <span>
          {indexLabel} &middot; {project.year}
        </span>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close project detail"
          className="text-xl leading-none transition-colors hover:text-accent"
        >
          &times;
        </button>
      </div>

      <div className="relative aspect-square w-full border-b-2 border-ink">
        <Image
          src={images[activeImage] ?? project.cover}
          alt={`${project.title} preview`}
          fill
          sizes="(max-width: 640px) 100vw, 460px"
          quality={95}
          className="object-contain"
          priority
        />
      </div>

      {images.length > 1 && (
        <div className="flex gap-2 border-b-2 border-ink bg-ink/3 p-3">
          {images.map((src, i) => (
            <button
              key={src}
              type="button"
              onClick={() => setActiveImage(i)}
              aria-label={`Show image ${i + 1} of ${images.length}`}
              aria-pressed={activeImage === i}
              className={`relative h-16 w-16 shrink-0 overflow-hidden border-2 transition-colors sm:h-20 sm:w-20 ${
                activeImage === i ? "border-accent" : "border-ink/30 hover:border-ink"
              }`}
            >
              <Image src={src} alt="" fill sizes="80px" quality={95} className="object-contain" />
            </button>
          ))}
        </div>
      )}

      <div className="flex-1 space-y-6 px-6 py-8">
        <div>
          <h3 className="font-serif text-[44px] leading-[1.05]">{project.title}</h3>
          <p className="mt-1 font-mono text-sm uppercase tracking-widest text-accent">
            {project.category}
          </p>
        </div>

        <p className="font-sans text-base leading-relaxed text-ink">
          {project.description}
        </p>

        {project.links.length > 0 && (
          <div className="flex flex-wrap gap-x-6 gap-y-2 border-t-2 border-ink pt-4">
            {project.links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-mono text-sm uppercase tracking-widest text-ink transition-colors hover:text-accent"
              >
                {link.label}
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            ))}
          </div>
        )}

        <dl className="grid grid-cols-2 gap-x-4 gap-y-4 border-t-2 border-ink pt-5 font-mono text-sm uppercase tracking-wide">
          <div>
            <dt className="text-muted">Client</dt>
            <dd className="mt-1 normal-case tracking-normal text-ink">{project.client}</dd>
          </div>
          <div>
            <dt className="text-muted">Role</dt>
            <dd className="mt-1 normal-case tracking-normal text-ink">{project.role}</dd>
          </div>
          <div>
            <dt className="text-muted">Year</dt>
            <dd className="mt-1 text-ink">{project.year}</dd>
          </div>
          <div>
            <dt className="text-muted">Index</dt>
            <dd className="mt-1 text-ink">{indexLabel}</dd>
          </div>
        </dl>
      </div>
    </>
  );
}
