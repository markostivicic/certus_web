import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt =
  "CERTUS PROJEKT d.o.o. — Energetski certifikati i strojarski projekti";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#f8faf5",
          fontFamily: "Inter, sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "24px",
          }}
        >
          <div
            style={{
              fontSize: "64px",
              fontWeight: 700,
              color: "#0d1f12",
              textAlign: "center",
              lineHeight: 1.1,
            }}
          >
            CERTUS PROJEKT d.o.o.
          </div>
          <div
            style={{
              fontSize: "28px",
              color: "#16a34a",
              fontWeight: 600,
              textAlign: "center",
            }}
          >
            Energetski certifikati i strojarski projekti
          </div>
          <div
            style={{
              fontSize: "22px",
              color: "#6b7280",
              textAlign: "center",
              maxWidth: "700px",
            }}
          >
            Strojarski inženjer iz Požege • Grijanje • Hlađenje • Ventilacija •
            Plinske instalacije
          </div>
        </div>
        <div
          style={{
            position: "absolute",
            bottom: "40px",
            display: "flex",
            alignItems: "center",
            gap: "8px",
            fontSize: "18px",
            color: "#9ca3af",
          }}
        >
          certusprojekt.hr
        </div>
      </div>
    ),
    { ...size }
  );
}
