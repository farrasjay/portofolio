"use client";

import type { Project } from "@/data/projects";

type SideRailProps = {
  projects: Project[];
  focusedId: string | null;
  open: boolean;
  onToggle: () => void;
  onSelect: (id: string) => void;
};

export default function SideRail({
  projects,
  focusedId,
  open,
  onToggle,
  onSelect,
}: SideRailProps) {
  return (
    <div className="absolute bottom-10 left-0 top-14 z-20 hidden md:flex">
      <nav
        aria-label="Project index"
        className={`editorial-scroll overflow-y-auto border-ink bg-paper transition-[width] duration-200 ${
          open ? "w-96 border-r-2" : "w-0 border-r-0"
        }`}
      >
        <ul className="w-96 divide-y divide-ink/20">
          {projects.map((p, i) => {
            const active = p.id === focusedId;
            return (
              <li key={p.id}>
                <button
                  type="button"
                  onClick={() => onSelect(p.id)}
                  className={`flex w-full flex-col gap-1 px-6 py-5 text-left transition-colors ${
                    active ? "bg-accent/10 text-accent" : "hover:bg-ink/5"
                  }`}
                >
                  <span className="font-mono text-xs uppercase tracking-widest text-muted">
                    {String(i + 1).padStart(2, "0")}/{String(projects.length).padStart(2, "0")}
                    &nbsp;&middot;&nbsp;{p.year}
                  </span>
                  <span className="font-sans text-base font-medium">{p.title}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        aria-label={open ? "Collapse project index" : "Expand project index"}
        className="mt-5 flex h-10 w-7 shrink-0 items-center justify-center self-start border-2 border-l-0 border-ink bg-paper font-mono text-sm"
      >
        {open ? "‹" : "›"}
      </button>
    </div>
  );
}
