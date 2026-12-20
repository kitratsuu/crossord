import { ImageResponse } from "next/og";

export const alt = "Crossord — Software that grows your business";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: 80,
          background: "linear-gradient(135deg, #0B1220 0%, #0F2A33 55%, #1E1B4B 100%)",
          color: "white",
        }}
      >
        <div style={{ fontSize: 36, color: "#5EEAD4", fontWeight: 700 }}>CROSSORD</div>
        <div style={{ fontSize: 72, fontWeight: 800, marginTop: 24, lineHeight: 1.05 }}>
          Software that grows your business.
        </div>
        <div style={{ fontSize: 30, marginTop: 28, color: "rgba(255,255,255,0.6)" }}>
          Websites · Apps · AI Automation
        </div>
      </div>
    ),
    size,
  );
}
