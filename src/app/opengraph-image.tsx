import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const alt =
  "FUWAVITA — Furaha ya Wanawake Wajasiliamali Viziwi Tanzania";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default async function OpenGraphImage() {
  const logoBuffer = await readFile(
    join(process.cwd(), "public", "logo.png")
  );
  const logoBase64 = `data:image/png;base64,${logoBuffer.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#2B8EAD",
          padding: "64px 72px",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Decorative Gold & Deep Blue Circles */}
        <div
          style={{
            position: "absolute",
            top: "-110px",
            right: "-90px",
            width: "420px",
            height: "420px",
            borderRadius: "9999px",
            backgroundColor: "#F5B700",
            opacity: 0.22,
            display: "flex",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: "-150px",
            left: "-100px",
            width: "460px",
            height: "460px",
            borderRadius: "9999px",
            backgroundColor: "#0F4C5C",
            opacity: 0.55,
            display: "flex",
          }}
        />

        {/* Top Brand Row: Logo + FUWAVITA Title */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "28px",
            zIndex: 10,
          }}
        >
          <img
            src={logoBase64}
            alt="FUWAVITA Logo"
            width={118}
            height={118}
            style={{ objectFit: "contain" }}
          />
          <div
            style={{
              display: "flex",
              flexDirection: "column",
            }}
          >
            <span
              style={{
                fontSize: "52px",
                fontWeight: 900,
                color: "#F5B700",
                letterSpacing: "-0.02em",
                lineHeight: 1,
              }}
            >
              FUWAVITA
            </span>
            <span
              style={{
                fontSize: "22px",
                fontWeight: 700,
                color: "#FFFFFF",
                marginTop: "8px",
              }}
            >
              Furaha ya Wanawake Wajasiliamali Viziwi Tanzania
            </span>
          </div>
        </div>

        {/* Center Headline */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            maxWidth: "960px",
            zIndex: 10,
          }}
        >
          <span
            style={{
              fontSize: "48px",
              fontWeight: 900,
              color: "#FFFFFF",
              lineHeight: 1.15,
            }}
          >
            Empowering Women, Girls & Children With Disabilities to Lead &
            Thrive.
          </span>
        </div>

        {/* Bottom Motto Pill */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            zIndex: 10,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              backgroundColor: "#F5B700",
              color: "#102532",
              fontSize: "22px",
              fontWeight: 800,
              padding: "12px 28px",
              borderRadius: "9999px",
            }}
          >
            // Disability is Not Inability
          </div>

          <span
            style={{
              fontSize: "22px",
              fontWeight: 700,
              color: "#FFFFFF",
              opacity: 0.9,
            }}
          >
            Dar es Salaam, Tanzania
          </span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}