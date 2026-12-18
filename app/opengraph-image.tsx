import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";

export const alt = "Somil Gupta | Software Developer, with bright pink clouds rendered in diagonal strokes";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** A self-contained social image, without network requests at render time. */
export default async function OpengraphImage() {
  const [cloud, serif] = await Promise.all([
    readFile(path.join(process.cwd(), "public/social/pink-cloud-diagonals-v3.png")),
    readFile(path.join(process.cwd(), "public/fonts/InstrumentSerif-Regular.ttf")),
  ]);
  const source = `data:image/png;base64,${cloud.toString("base64")}`;

  return new ImageResponse(
    (
      <div style={{ display: "flex", position: "relative", width: "100%", height: "100%", background: "#344b50", color: "#fff9ef", overflow: "hidden" }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={source} alt="" width={1200} height={630} style={{ position: "absolute", inset: 0 }} />
        <div style={{ display: "flex", position: "relative", flexDirection: "column", width: "100%", height: "100%", padding: "98px 68px" }}>
          <div style={{ display: "flex", fontFamily: "Instrument Serif", fontSize: 112, fontWeight: 400, lineHeight: 1.05, letterSpacing: -2 }}>Somil Gupta</div>
          <div style={{ display: "flex", marginTop: 8, fontFamily: "Instrument Serif", fontSize: 48, fontWeight: 400, lineHeight: 1.15 }}>Software Developer</div>
          <div style={{ display: "flex", flexDirection: "column", marginTop: 26, color: "#e3eeea", fontSize: 23, lineHeight: 1.5 }}>
            <span>Building backends, systems,</span>
            <span>and thoughtful interfaces.</span>
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [{ name: "Instrument Serif", data: serif, style: "normal", weight: 400 }],
    }
  );
}
