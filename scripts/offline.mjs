import { readFileSync, readdirSync, writeFileSync } from "node:fs";
import { join, basename } from "node:path";
const folder = ".offline-dist";
const read = (path) => readFileSync(join(folder, path), "utf8");
const data = (path) =>
  "data:" +
  (path.endsWith("woff2")
    ? "font/woff2"
    : path.endsWith(".png")
      ? "image/png"
      : "image/webp") +
  ";base64," +
  readFileSync(join(folder, path)).toString("base64");
const images = Object.fromEntries(
  readdirSync(join(folder, "images"))
    .filter((x) => x.endsWith(".webp"))
    .map((x) => [basename(x, ".webp"), data("images/" + x)]),
);
const html = read("index.html")
  .replace(/<link\s+rel="preload"[^>]*>/g, "")
  .replaceAll("/share/cave-icon.png", data("share/cave-icon.png"))
  .replace(
    /<link rel="stylesheet"[^>]+href="([^"]+)"[^>]*>/,
    (_, file) =>
      "<style>" +
      read(file).replace(
        /\/(?:assets|images)\/[\w.-]+\.(?:woff2|webp)/g,
        (path) => data(path),
      ) +
      "</style>",
  )
  .replace(
    /<script type="module"[^>]+src="([^"]+)"[^>]*><\/script>/,
    (_, file) =>
      '<script type="module">window.caveImages=' +
      JSON.stringify(images) +
      ";\n" +
      read(file).replaceAll("</script", "<\\/script") +
      "\n</script>",
  );
writeFileSync("../CAVE-offline.html", html);
