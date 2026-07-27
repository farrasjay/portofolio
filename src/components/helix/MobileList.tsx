"use client";

import Image from "next/image";
import type { Project } from "@/data/projects";

type MobileListProps = {
  projects: Project[];
  onSelect: (id: string) => void;
};

export default function MobileList({ projects, onSelect }: MobileListProps) {
  return (
    <div className="editorial-scroll absolute inset-x-0 bottom-10 top-14 overflow-y-auto">
      <div className="border-b-2 border-ink px-5 py-6">
        <p className="font-serif text-3xl leading-tight">
          Farras Hafizhudin Indra Wijaya
        </p>
        <p className="mt-2 font-mono text-xs uppercase tracking-widest text-muted">
          Full-Stack &middot; Cloud &middot; DevOps &middot; Game Dev
        </p>
      </div>

      <ul className="divide-y divide-ink/10">
        {projects.map((p, i) => (
          <li key={p.id} className="px-5 py-5">
            <button
              type="button"
              onClick={() => onSelect(p.id)}
              className="block w-full border-2 border-ink bg-paper text-left shadow-[8px_8px_0_0_var(--color-ink)] transition-[box-shadow,border-color] duration-150 hover:border-accent hover:shadow-[8px_8px_0_0_var(--color-accent)]"
            >
              <div className="relative aspect-4/3 w-full overflow-hidden border-b-2 border-ink">
                <Image
                  src={p.cover}
                  alt=""
                  fill
                  sizes="100vw"
                  quality={95}
                  className="object-contain"
                />
              </div>
              <div className="flex items-center justify-between px-4 py-3">
                <span className="font-sans text-base font-medium">
                  {String(i + 1).padStart(2, "0")} &middot; {p.title}
                </span>
                <span className="font-mono text-sm text-muted">{p.year}</span>
              </div>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
