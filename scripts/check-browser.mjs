// Opens every built page in a browser. Run `npm run build` first.
// Fails on accessibility violations, sideways scrolling and script errors.
import fs from "node:fs";
import http from "node:http";
import { createRequire } from "node:module";
import path from "node:path";
import { chromium } from "playwright";

const OUT = path.resolve("out");
const AXE = createRequire(import.meta.url).resolve("axe-core/axe.min.js");
const WIDTHS = [1440, 390, 320];
const SCHEMES = ["light", "dark"];
const TYPES = {
  ".html": "text/html", ".css": "text/css", ".js": "text/javascript", ".json": "application/json",
  ".webp": "image/webp", ".png": "image/png", ".jpg": "image/jpeg", ".svg": "image/svg+xml",
  ".ico": "image/x-icon", ".woff2": "font/woff2", ".txt": "text/plain",
};

/** Like GitHub Pages, serves /about from about.html. */
const server = http.createServer((request, response) => {
  const target = path.join(OUT, decodeURIComponent(new URL(request.url, "http://localhost").pathname));
  const file = [target, `${target}.html`, path.join(target, "index.html")].find(
    (name) => fs.existsSync(name) && fs.statSync(name).isFile(),
  );
  if (!file) return response.writeHead(404).end();
  response.writeHead(200, { "content-type": TYPES[path.extname(file)] ?? "application/octet-stream" });
  fs.createReadStream(file).pipe(response);
});
await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
const origin = `http://127.0.0.1:${server.address().port}`;

const pages = fs
  .readdirSync(OUT, { recursive: true })
  // Google's site verification file is one line of text, not a page.
  .filter((file) => file.endsWith(".html") && !/^google[0-9a-f]+\.html$/.test(path.basename(file)))
  .map((file) => `/${file.split(path.sep).join("/")}`);
const problems = [];
const browser = await chromium.launch();

for (const colorScheme of SCHEMES)
  for (const width of WIDTHS) {
    const context = await browser.newContext({ colorScheme, viewport: { width, height: 844 } });
    for (const url of pages) {
      const where = `${url} at ${width}px, ${colorScheme}`;
      const page = await context.newPage();
      page.on("pageerror", (error) => problems.push(`${where}: ${error.message}`));
      await page.goto(origin + url, { waitUntil: "load" });

      const extra = await page.evaluate(() => {
        // Clipping would hide the overflow without fixing it.
        document.documentElement.style.overflowX = document.body.style.overflowX = "visible";
        return document.documentElement.scrollWidth - window.innerWidth;
      });
      if (extra > 0) problems.push(`${where}: ${extra}px too wide`);

      await page.addScriptTag({ path: AXE });
      const { violations } = await page.evaluate(() => window.axe.run());
      for (const { id, help, nodes } of violations)
        problems.push(`${where}: ${help} (${id}): ${nodes.map((node) => node.target.join(" ")).join(", ")}`);
      await page.close();
    }
    await context.close();
  }

await browser.close();
server.close();

if (problems.length) {
  console.error(problems.join("\n"));
  console.error(`\n${problems.length} problem(s) in ${pages.length} pages`);
  process.exit(1);
}
console.log(`${pages.length} pages checked at ${WIDTHS.join(", ")}px in light and dark mode, no problems`);
