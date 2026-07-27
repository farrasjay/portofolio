/**
 * Custom "rotate" stage cursor: a clean circular-arrow icon hinting at
 * dragging to spin the helix. Built as an inline data-URL SVG so no
 * external asset/request is needed.
 *
 * OS cursors are static bitmaps outside the page's CSS cascade, so they
 * can't reference our CSS custom properties — the light/dark colors are
 * mirrored here from globals.css and picked explicitly per theme.
 */
function rotateCursorSvg(strokeColor: string, backingColor: string): string {
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='36' height='36' viewBox='0 0 36 36'><circle cx='18' cy='18' r='16' fill='${backingColor}' stroke='${strokeColor}' stroke-width='1.5'/><g transform='translate(6,6)'><path d='M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8' fill='none' stroke='${strokeColor}' stroke-width='2.2' stroke-linecap='round' stroke-linejoin='round'/><path d='M21 3v5h-5' fill='none' stroke='${strokeColor}' stroke-width='2.2' stroke-linecap='round' stroke-linejoin='round'/></g></svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}

const THEME_COLORS = {
  light: { ink: "#111111", paper: "#f4f1ea", accent: "#ff3b00" },
  dark: { ink: "#f2efe6", paper: "#16150f", accent: "#ff6a3d" },
} as const;

export function getStageCursorStyles(theme: "light" | "dark"): string {
  const { ink, paper, accent } = THEME_COLORS[theme];
  const cursorInk = rotateCursorSvg(ink, paper);
  const cursorAccent = rotateCursorSvg(accent, paper);

  return `
    .helix-stage {
      cursor: url("${cursorInk}") 18 18, grab;
    }
    .helix-stage:active {
      cursor: url("${cursorAccent}") 18 18, grabbing;
    }
  `;
}
