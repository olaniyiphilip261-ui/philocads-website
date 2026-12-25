import { ImageResponse } from "next/og";

export const alt = "PhilocAds digital marketing agency";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 90, background: "#0a1f44", color: "#fff" }}>
        <div style={{ fontSize: 40, color: "#8fb0ff" }}>PhilocAds</div>
        <div style={{ fontSize: 76, marginTop: 24 }}>Get found. Win customers. Keep them coming back.</div>
      </div>
    ),
    size,
  );
}
