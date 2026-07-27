type TopBarProps = {
  fileLabel: string;
};

export default function TopBar({ fileLabel }: TopBarProps) {
  return (
    <div className="absolute inset-x-0 top-0 z-30 flex h-14 items-center justify-between whitespace-nowrap border-b-2 border-ink bg-paper px-4 font-mono text-sm uppercase tracking-widest sm:px-6">
      <span>
        farrasjay
        <span className="hidden sm:inline"> &middot; Index of Work &middot; 2023&ndash;2026</span>
      </span>
      <span className="hidden sm:inline">{fileLabel}</span>
      <span>
        <span className="hidden sm:inline">Est. </span>Depok, ID
      </span>
    </div>
  );
}
