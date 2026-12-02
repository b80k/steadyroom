// Shared pieces of the README graphics: paths, palette, languages, and SVG to PNG at double resolution.
import { mkdir } from "node:fs/promises";
import { Resvg } from "@resvg/resvg-js";

export const IMAGES = `${import.meta.dir}/..`;
export const REPO = `${import.meta.dir}/../../..`;
export const FONT = "'Helvetica Neue', Helvetica, Arial, sans-serif";

// One meaning per colour in every graphic: orange is the unit and heating,
// blue the room sensor and cooling, pink SteadyRoom.
export const ORANGE = "#F97316", PINK = "#E5488A", BLUE = "#3B82F6";
export const INK = "#1E293B", MUTED = "#64748B", LINE = "#E2E8F0", GRID = "#EEF2F6", AXIS = "#94A3B8";

// English for README.md, German for README.de.md.
export type Lang = "en" | "de";
export const LANGS: Lang[] = ["en", "de"];

/** A number as the language writes it: 0.5 in English, 0,5 in German. */
export const num = (value: number, lang: Lang) => (lang === "de" ? String(value).replace(".", ",") : String(value));

export const path = (points: [number, number][]) =>
  points.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`).join(" ");

/** Render an SVG body to docs/images/<name>.png, or to docs/images/<lang>/<name>.png for a translation. */
export async function render(name: string, width: number, height: number, body: string, lang: Lang = "en"): Promise<void> {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" font-family="${FONT}">${body}</svg>`;
  const png = new Resvg(svg, { fitTo: { mode: "zoom", value: 2 }, font: { loadSystemFonts: true, defaultFontFamily: "Helvetica Neue" } }).render().asPng();
  const file = lang === "en" ? `${name}.png` : `${lang}/${name}.png`;
  if (lang !== "en") await mkdir(`${IMAGES}/${lang}`, { recursive: true });
  await Bun.write(`${IMAGES}/${file}`, png);
  console.log(file);
}
