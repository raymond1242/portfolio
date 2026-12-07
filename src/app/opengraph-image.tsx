import { readFile } from "node:fs/promises"
import { join } from "node:path"
import { ImageResponse } from "next/og"
import { site } from "@/content/site"

export const alt = `${site.name}, ${site.title}`
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

export default async function Image () {
  const [regular, semiBold, logo] = await Promise.all([
    readFile(join(process.cwd(), "assets/fonts/Inter-Regular.ttf")),
    readFile(join(process.cwd(), "assets/fonts/Inter-SemiBold.ttf")),
    readFile(join(process.cwd(), "public/images/logo-dark.svg"), "base64"),
  ])

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 80, background: "#ffffff", fontFamily: "Inter" }}>
        <img src={`data:image/svg+xml;base64,${logo}`} width={88} height={88} alt="" />
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 80, fontWeight: 600, letterSpacing: "-0.03em", color: "#171717" }}>{site.name}</div>
          <div style={{ marginTop: 4, fontSize: 44, color: "#737373" }}>{site.title}</div>
          <div style={{ marginTop: 32, maxWidth: 920, fontSize: 28, lineHeight: 1.45, color: "#525252" }}>{site.summary}</div>
        </div>
        <div style={{ fontSize: 24, color: "#a3a3a3" }}>{new URL(site.url).host}</div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Inter", data: regular, weight: 400, style: "normal" },
        { name: "Inter", data: semiBold, weight: 600, style: "normal" },
      ],
    },
  )
}
