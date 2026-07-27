"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { PROJECTS } from "@/data/projects";
import { useIsMobile, useReducedMotion } from "@/hooks/useMediaQuery";
import { useTheme } from "@/hooks/useTheme";
import {
  AUTO_ROTATE_DEG_PER_SEC,
  CLICK_DRAG_THRESHOLD_PX,
  DRAG_SENSITIVITY,
  FOCUS_EASE,
  VELOCITY_DECAY_PER_SEC,
  cardTransform,
  getRingLayout,
  lerpAngle,
} from "./geometry";
import { getStageCursorStyles } from "./cursor";
import TopBar from "./TopBar";
import BottomBar from "./BottomBar";
import SideRail from "./SideRail";
import HelixCard from "./HelixCard";
import DetailPanel from "./DetailPanel";
import MobileList from "./MobileList";

const pad = (n: number) => String(n).padStart(2, "0");

export default function HelixExperience() {
  const isMobile = useIsMobile();
  const prefersReducedMotion = useReducedMotion();
  const { theme } = useTheme();

  const [focusedId, setFocusedId] = useState<string | null>(null);
  const [railOpen, setRailOpen] = useState(true);

  const layout = useMemo(() => getRingLayout(PROJECTS.length), []);

  const cardRefs = useRef<Map<string, HTMLDivElement>>(new Map());
  const thetaRef = useRef(0);
  const velocityRef = useRef(0);
  const draggingRef = useRef(false);
  const lastPointerXRef = useRef(0);
  const lastMoveTimeRef = useRef<number | null>(null);
  const lastFrameTimeRef = useRef<number | null>(null);
  const pointerDownPosRef = useRef<{ x: number; y: number } | null>(null);
  const focusedIdRef = useRef<string | null>(null);
  const reducedMotionRef = useRef(prefersReducedMotion);

  useEffect(() => {
    focusedIdRef.current = focusedId;
  }, [focusedId]);

  useEffect(() => {
    reducedMotionRef.current = prefersReducedMotion;
  }, [prefersReducedMotion]);

  const handleSelect = useCallback((id: string) => {
    setFocusedId(id);
  }, []);

  const handleClose = useCallback(() => setFocusedId(null), []);

  // Esc closes the focused panel from anywhere on the page.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && focusedIdRef.current) {
        setFocusedId(null);
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  // Main render loop: auto-rotate / momentum / focus easing, applied
  // directly to card DOM nodes to avoid a React re-render every frame.
  useEffect(() => {
    if (isMobile) return;
    let rafId: number;

    const tick = (time: number) => {
      const last = lastFrameTimeRef.current;
      const dt = last == null ? 1 / 60 : (time - last) / 1000;
      lastFrameTimeRef.current = time;

      const currentFocusedId = focusedIdRef.current;

      if (currentFocusedId) {
        const idx = PROJECTS.findIndex((p) => p.id === currentFocusedId);
        const layoutEntry = layout[idx];
        if (layoutEntry) {
          thetaRef.current = lerpAngle(
            thetaRef.current,
            -layoutEntry.baseAngle,
            FOCUS_EASE
          );
        }
        velocityRef.current = 0;
      } else if (!draggingRef.current) {
        if (!reducedMotionRef.current) {
          thetaRef.current += AUTO_ROTATE_DEG_PER_SEC * dt;
        }
        thetaRef.current += velocityRef.current * dt;
        velocityRef.current *= Math.pow(VELOCITY_DECAY_PER_SEC, dt);
      }

      PROJECTS.forEach((p, i) => {
        const el = cardRefs.current.get(p.id);
        const layoutEntry = layout[i];
        if (!el || !layoutEntry) return;
        el.style.transform = cardTransform(
          thetaRef.current,
          layoutEntry.baseAngle,
          layoutEntry.ringY,
          p.id === currentFocusedId
        );
      });

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isMobile, layout]);

  const handlePointerDown = useCallback((e: React.PointerEvent) => {
    draggingRef.current = true;
    velocityRef.current = 0;
    lastPointerXRef.current = e.clientX;
    lastMoveTimeRef.current = performance.now();
    pointerDownPosRef.current = { x: e.clientX, y: e.clientY };
  }, []);

  const handlePointerMove = useCallback((e: React.PointerEvent) => {
    if (!draggingRef.current) return;
    const now = performance.now();
    const last = lastMoveTimeRef.current ?? now;
    const dt = Math.max((now - last) / 1000, 1 / 240);
    lastMoveTimeRef.current = now;

    const dx = e.clientX - lastPointerXRef.current;
    lastPointerXRef.current = e.clientX;

    const dAngle = dx * DRAG_SENSITIVITY;
    thetaRef.current += dAngle;
    velocityRef.current = dAngle / dt;
  }, []);

  const endDrag = useCallback((e: React.PointerEvent) => {
    const downPos = pointerDownPosRef.current;
    draggingRef.current = false;
    lastMoveTimeRef.current = null;
    pointerDownPosRef.current = null;
    if (!downPos) return;

    const dist = Math.hypot(e.clientX - downPos.x, e.clientY - downPos.y);
    if (dist >= CLICK_DRAG_THRESHOLD_PX) return;

    const target = e.target as HTMLElement;
    const cardEl = target.closest("[data-project-id]") as HTMLElement | null;
    if (cardEl?.dataset.projectId) {
      setFocusedId(cardEl.dataset.projectId);
    } else if (focusedIdRef.current) {
      setFocusedId(null);
    }
  }, []);

  const resetPointerState = useCallback(() => {
    draggingRef.current = false;
    lastMoveTimeRef.current = null;
    pointerDownPosRef.current = null;
  }, []);

  const focusedIndex = focusedId
    ? PROJECTS.findIndex((p) => p.id === focusedId)
    : -1;
  const focusedProject = focusedIndex >= 0 ? PROJECTS[focusedIndex] ?? null : null;
  const total = PROJECTS.length;
  const fileLabel =
    focusedIndex >= 0
      ? `File ${pad(focusedIndex + 1)}/${pad(total)} · Helix View`
      : `File 00/${pad(total)} · Helix View`;

  const stageLeft = railOpen ? 384 : 28;
  const stageRight = focusedId ? 460 : 0;

  return (
    <section
      id="experience"
      className="bg-editorial-grid relative h-[calc(100vh-4rem)] w-full overflow-hidden"
    >
      <style>{getStageCursorStyles(theme)}</style>

      <TopBar fileLabel={fileLabel} />

      {isMobile ? (
        <MobileList projects={PROJECTS} onSelect={handleSelect} />
      ) : (
        <>
          <SideRail
            projects={PROJECTS}
            focusedId={focusedId}
            open={railOpen}
            onToggle={() => setRailOpen((v) => !v)}
            onSelect={handleSelect}
          />

          <div
            className="helix-stage absolute bottom-10 top-14 touch-none transition-[left,right] duration-200"
            style={{
              left: stageLeft,
              right: stageRight,
              perspective: 1800,
              perspectiveOrigin: "50% 50%",
            }}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={endDrag}
            onPointerLeave={resetPointerState}
            onPointerCancel={resetPointerState}
          >
            <div
              className="relative h-full w-full"
              style={{ transformStyle: "preserve-3d" }}
            >
              {PROJECTS.map((p, i) => {
                const layoutEntry = layout[i];
                return (
                  <HelixCard
                    key={p.id}
                    ref={(el) => {
                      if (el) cardRefs.current.set(p.id, el);
                      else cardRefs.current.delete(p.id);
                    }}
                    project={p}
                    indexLabel={pad(i + 1)}
                    initialTransform={cardTransform(
                      0,
                      layoutEntry?.baseAngle ?? 0,
                      layoutEntry?.ringY ?? 0,
                      p.id === focusedId
                    )}
                    focused={p.id === focusedId}
                    dimmed={focusedId !== null && p.id !== focusedId}
                    hoverable={focusedId === null}
                    onSelect={handleSelect}
                  />
                );
              })}
            </div>
          </div>
        </>
      )}

      <DetailPanel
        project={focusedProject}
        indexLabel={focusedIndex >= 0 ? `${pad(focusedIndex + 1)}/${pad(total)}` : ""}
        onClose={handleClose}
        mobile={isMobile}
      />

      <BottomBar total={total} mobile={isMobile} />
    </section>
  );
}
