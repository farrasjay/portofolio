import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#111111",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 14,
            width: 130,
            height: 130,
          }}
        >
          <div style={{ display: "flex", flex: 1, gap: 14 }}>
            <div style={{ flex: 1, background: "#f4f1ea" }} />
            <div style={{ flex: 1, background: "#f4f1ea" }} />
          </div>
          <div style={{ display: "flex", flex: 1, gap: 14 }}>
            <div style={{ flex: 1, background: "#f4f1ea" }} />
            <div style={{ flex: 1, background: "#ff3b00" }} />
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
