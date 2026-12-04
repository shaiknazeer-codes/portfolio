import { ImageResponse } from "next/og";
import { SITE_CONFIG } from "@/data/content";

export const alt = `${SITE_CONFIG.name} — ${SITE_CONFIG.role}`;
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#141414",
          padding: "72px 80px",
          color: "#E8E4DE",
          fontFamily: "Georgia, serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "12px",
            fontSize: "18px",
            letterSpacing: "0.2em",
            textTransform: "uppercase",
            color: "#C4713B",
            fontFamily: "monospace",
          }}
        >
          <span>PORTFOLIO</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              fontSize: "96px",
              lineHeight: 0.95,
              letterSpacing: "-0.04em",
            }}
          >
            {SITE_CONFIG.name}
          </div>
          <div
            style={{
              display: "flex",
              fontSize: "34px",
              color: "#A39E96",
              fontFamily: "sans-serif",
            }}
          >
            {`${SITE_CONFIG.role} · ${SITE_CONFIG.stackHeadline}`}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(232,228,222,0.14)",
            paddingTop: "24px",
            fontSize: "20px",
            color: "#A39E96",
            fontFamily: "monospace",
          }}
        >
          <span>{SITE_CONFIG.email}</span>
          <span>github.com/{SITE_CONFIG.githubUsername}</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
