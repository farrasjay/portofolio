"use client";

import { forwardRef } from "react";
import Image from "next/image";
import type { Project } from "@/data/projects";

type HelixCardProps = {
  project: Project;
  indexLabel: string;
  initialTransform: string;
  focused: boolean;
  dimmed: boolean;
  hoverable: boolean;
  onSelect: (id: string) => void;
};

const HelixCard = forwardRef<HTMLDivElement, HelixCardProps>(
  ({ project, indexLabel, initialTransform, focused, dimmed, hoverable, onSelect }, ref) => {
    return (
      <div
        ref={ref}
        role="button"
        tabIndex={0}
        data-project-id={project.id}
        aria-label={`${project.title}, ${project.category}, ${project.year}. Press Enter to view details.`}
        aria-pressed={focused}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            onSelect(project.id);
          }
        }}
        style={{
          transform: initialTransform,
          transformStyle: "preserve-3d",
        }}
        className={[
          "helix-card absolute left-1/2 top-1/2 h-85 w-70 -translate-x-1/2 -translate-y-1/2 border-2 bg-paper shadow-[8px_8px_0_0_var(--color-ink)]",
          "transition-[box-shadow,border-color,opacity,filter] duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-2",
          dimmed ? "opacity-20 grayscale" : "opacity-100",
          focused ? "border-accent shadow-[8px_8px_0_0_var(--color-accent)]" : "border-ink",
          !focused && hoverable
            ? "hover:border-accent hover:shadow-[8px_8px_0_0_var(--color-accent)]"
            : "",
        ].join(" ")}
      >
        <div className="relative h-full w-full select-none overflow-hidden">
          <Image
            src={project.cover}
            alt=""
            fill
            draggable={false}
            sizes="280px"
            quality={95}
            className="object-contain"
          />
          <div className="absolute inset-x-0 bottom-0 border-t-2 border-ink bg-paper/90 px-4 py-3">
            <p className="font-mono text-xs uppercase tracking-widest text-muted">
              {indexLabel} &middot; {project.year}
            </p>
            <p className="truncate font-sans text-base font-medium leading-snug text-ink">
              {project.title}
            </p>
          </div>
        </div>
      </div>
    );
  }
);

HelixCard.displayName = "HelixCard";

export default HelixCard;
