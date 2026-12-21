/** "Rz.": the logo mark. The same glyphs draw the nav mark, app/icon.svg and app/apple-icon.tsx. */
export const MARK_R = "M15 48V16M12 19h11a7 7 0 0 1 0 14h-8";
export const MARK_LEG = "M25.18 31.66 33.35 48h-6.7l-6.83-13.66z"; // filled, so it stops on the baseline
export const MARK_Z = "M36 31.5h12l-11 14h11.5";
export const MARK_DOT = "M52 45.5h5";

export function Mark({ className = "mark" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 64 64" aria-hidden="true" focusable="false">
      <rect className="mark-tile" width="64" height="64" rx="15" />
      <g className="mark-glyphs" transform="translate(-2.5 0)" strokeWidth="6">
        <path d={MARK_R} fill="none" />
        <path d={MARK_LEG} stroke="none" />
        <path d={MARK_Z} fill="none" strokeWidth="5" />
        <path d={MARK_DOT} fill="none" strokeWidth="5" />
      </g>
    </svg>
  );
}
