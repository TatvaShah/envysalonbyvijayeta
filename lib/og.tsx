import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { isRasterForOg, resolveTheme, site } from "./site";

export async function localDataUrl(path?: string) {
  if (!isRasterForOg(path)) return null;
  try {
    const buf = await readFile(join(process.cwd(), "public", path!));
    const type = /\.png$/i.test(path!) ? "image/png" : "image/jpeg";
    return `data:${type};base64,${buf.toString("base64")}`;
  } catch {
    return null;
  }
}

// 1200x630 share card, Envy art direction: espresso, champagne and gold.
export async function shareImage() {
  const photo = await localDataUrl(site.seo.ogPhoto);
  const logo = await localDataUrl(site.logo);
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#15100d", color: "#f6ede1" }}>
        <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", padding: "64px 56px 64px 72px" }}>
          {logo ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={logo} width={84} height={84} style={{ borderRadius: 42, marginBottom: 30, objectFit: "cover", background: "#f6ede1" }} alt="" />
          ) : null}
          <div style={{ fontSize: 20, letterSpacing: 6, textTransform: "uppercase", color: "#c9a27a" }}>Balayage · Colour · Cuts</div>
          <div style={{ fontSize: 96, lineHeight: 1, marginTop: 22, fontFamily: "Georgia, serif" }}>Envy</div>
          <div style={{ fontSize: 40, lineHeight: 1.2, marginTop: 8, color: "#e0c29c", fontFamily: "Georgia, serif", fontStyle: "italic" }}>Salon by Vijayeta</div>
          <div style={{ fontSize: 26, lineHeight: 1.4, marginTop: 26, color: "#cdbdab" }}>2397 Finch Ave W, North York</div>
          <div style={{ display: "flex", marginTop: 34 }}>
            <div style={{ background: "#c9a27a", color: "#1a1411", fontSize: 24, padding: "14px 30px", borderRadius: 999 }}>Book online</div>
          </div>
        </div>
        {photo ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={photo} width={480} height={630} style={{ objectFit: "cover" }} alt="" />
        ) : null}
      </div>
    ),
    { width: 1200, height: 630 },
  );
}

// Square icon: the logo when it is a PNG or JPG, otherwise a monogram on the accent color.
export async function iconImage(size: number) {
  const { colors } = resolveTheme();
  const logo = await localDataUrl(site.logo);
  return new ImageResponse(
    logo ? (
      // eslint-disable-next-line @next/next/no-img-element
      <img src={logo} width={size} height={size} style={{ objectFit: "cover", borderRadius: size / 2 }} alt="" />
    ) : (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: colors.accent,
          color: colors.accentInk,
          fontSize: size * 0.6,
          fontWeight: 800,
          borderRadius: size / 5,
        }}
      >
        {site.name.trim().charAt(0).toUpperCase()}
      </div>
    ),
    { width: size, height: size },
  );
}
