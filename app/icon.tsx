import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";

export const size = { width: 128, height: 128 };
export const contentType = "image/png";

export default async function Icon() {
  const portrait = await readFile(path.join(process.cwd(), "public", "cover-portrait.jpg"));
  const src = `data:image/jpeg;base64,${portrait.toString("base64")}`;

  return new ImageResponse(
    (
      <div style={{ display: "flex", position: "relative", width: "100%", height: "100%", overflow: "hidden", borderRadius: 28, background: "#d4d4d4" }}>
        {/* The source portrait stays unchanged; the icon shows its central crop. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt="" width={128} height={281} style={{ position: "absolute", left: 0, top: -78 }} />
      </div>
    ),
    size
  );
}
