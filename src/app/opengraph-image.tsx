import { ImageResponse } from "next/og";

export const alt = "Boarding pass for Naman Tyagi, Software Engineer in applied AI and ML, flying Delhi to New York";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const BACKGROUND = "#F6F5F0";
const FOREGROUND = "#171715";
const MUTED = "#6A6963";
const ACCENT = "#355C8A";
const ACCENT_SECONDARY = "#A54A42";
const BORDER = "#C4C1B6";
const SURFACE = "#ECEAE4";

const BAR_HEIGHTS = [6, 3, 9, 3, 3, 12, 6, 3, 9, 6, 3, 3, 12, 3, 6, 9, 3, 6, 3, 9, 6, 3, 12, 3];

function Field({ label, value }: { label: string; value: string }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", marginRight: "48px" }}>
      <div style={{ display: "flex", fontSize: "16px", fontFamily: "monospace", letterSpacing: "0.12em", color: MUTED, marginBottom: "8px" }}>
        {label}
      </div>
      <div style={{ display: "flex", fontSize: "25px", color: FOREGROUND }}>{value}</div>
    </div>
  );
}

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "1200px",
          height: "630px",
          background: BACKGROUND,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div
          style={{
            width: "1080px",
            height: "480px",
            background: SURFACE,
            borderRadius: "24px",
            display: "flex",
            position: "relative",
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", flexGrow: 1, padding: "44px 52px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: "18px", fontFamily: "monospace", letterSpacing: "0.16em", color: MUTED }}>
              <div style={{ display: "flex" }}>BOARDING PASS</div>
              <div style={{ display: "flex", color: ACCENT_SECONDARY }}>namantyagi.dev</div>
            </div>

            <div style={{ display: "flex", fontSize: "68px", fontWeight: 600, letterSpacing: "-2px", color: FOREGROUND, marginTop: "26px" }}>
              Naman Tyagi
            </div>

            <div style={{ display: "flex", alignItems: "center", fontSize: "58px", fontFamily: "monospace", fontWeight: 600, color: FOREGROUND, marginTop: "22px" }}>
              <div style={{ display: "flex" }}>DEL</div>
              <div style={{ display: "flex", flexGrow: 1, height: "3px", background: ACCENT_SECONDARY, margin: "0 28px" }} />
              <div style={{ display: "flex" }}>NYC</div>
            </div>

            <div style={{ display: "flex", marginTop: "auto" }}>
              <Field label="ROLE" value="Software Engineer" />
              <Field label="CLASS" value="Applied AI · LLM systems · CV" />
            </div>
          </div>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              width: "190px",
              flexShrink: 0,
              borderLeft: `4px dashed ${BORDER}`,
              padding: "32px 0",
            }}
          >
            <div style={{ display: "flex", fontSize: "34px", fontFamily: "monospace", fontWeight: 600, color: ACCENT, marginBottom: "22px" }}>NYC</div>
            <div style={{ display: "flex", flexDirection: "column", width: "104px" }}>
              {BAR_HEIGHTS.map((height, i) => (
                <div key={i} style={{ display: "flex", height: `${height}px`, background: FOREGROUND, marginBottom: "5px" }} />
              ))}
            </div>
          </div>

          <div style={{ display: "flex", position: "absolute", top: "-20px", right: "170px", width: "40px", height: "40px", borderRadius: "20px", background: BACKGROUND }} />
          <div style={{ display: "flex", position: "absolute", bottom: "-20px", right: "170px", width: "40px", height: "40px", borderRadius: "20px", background: BACKGROUND }} />
        </div>
      </div>
    ),
    { ...size },
  );
}
