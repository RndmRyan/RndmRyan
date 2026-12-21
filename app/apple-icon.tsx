import { ImageResponse } from "next/og";
import { MARK_DOT, MARK_LEG, MARK_R, MARK_Z } from "./mark";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

// Hex twins of --color-accent and --color-accent-ink: a PNG cannot read CSS tokens.
const TILE = "#fc8731";
const INK = "#230d02";

const glyphs = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><g transform="translate(-2.5 0)" fill="none" stroke="${INK}" stroke-width="6"><path d="${MARK_R}"/><path d="${MARK_LEG}" fill="${INK}" stroke="none"/><path d="${MARK_Z}" stroke-width="5"/><path d="${MARK_DOT}" stroke-width="5"/></g></svg>`;

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: TILE }}>
        <img width={180} height={180} alt="" src={`data:image/svg+xml;utf8,${encodeURIComponent(glyphs)}`} />
      </div>
    ),
    size,
  );
}
