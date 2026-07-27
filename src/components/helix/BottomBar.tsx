type BottomBarProps = {
  total: number;
  mobile: boolean;
};

export default function BottomBar({ total, mobile }: BottomBarProps) {
  return (
    <div className="absolute inset-x-0 bottom-0 z-30 flex h-10 items-center justify-between gap-2 whitespace-nowrap border-t-2 border-ink bg-paper px-4 font-mono text-xs uppercase tracking-widest sm:px-6">
      <span className="truncate">
        {mobile ? "Tap to open" : "Drag to spin · Esc to close"}
      </span>
      <span className="shrink-0">Helix &middot; {total} projects</span>
    </div>
  );
}
