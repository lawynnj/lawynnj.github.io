// Checks the built site in out/. Run `npm run build` first.
import fs from "node:fs";
import path from "node:path";

const OUT = path.resolve("out");
const problems = [];

const files = fs
  .readdirSync(OUT, { recursive: true, withFileTypes: true })
  .filter((entry) => entry.isFile())
  .map((entry) => path.join(entry.parentPath, entry.name));
// Google's site verification file is one line of text, not a page.
const pages = files.filter((file) => file.endsWith(".html") && !/^google[0-9a-f]+\.html$/.test(path.basename(file)));

const attr = (tag, name) => tag.match(new RegExp(`\\s${name}="([^"]*)"`))?.[1];

/** GitHub Pages serves /about from about.html. */
function resolves(url) {
  const target = path.join(OUT, decodeURIComponent(url.split(/[?#]/)[0]));
  return [target, `${target}.html`, path.join(target, "index.html")].some(
    (file) => fs.existsSync(file) && fs.statSync(file).isFile(),
  );
}

for (const page of pages) {
  const name = path.relative(OUT, page);
  const html = fs.readFileSync(page, "utf8").replace(/<script\b[\s\S]*?<\/script>/g, "");

  if (!/<title>[^<]+<\/title>/.test(html)) problems.push(`${name}: no title`);
  if (!/<meta name="description" content="[^"]+/.test(html)) problems.push(`${name}: no description`);
  const headings = html.match(/<h1\b/g)?.length ?? 0;
  if (headings !== 1) problems.push(`${name}: ${headings} h1 elements, expected 1`);

  if (/<mark\b/.test(html)) problems.push(`${name}: placeholder still to fill in`);

  for (const tag of html.match(/<img\b[^>]*>/g) ?? [])
    if (!attr(tag, "alt")) problems.push(`${name}: image without alt text: ${attr(tag, "src")}`);

  for (const tag of html.match(/<(?:a|img|link)\b[^>]*>/g) ?? []) {
    const url = attr(tag, "href") ?? attr(tag, "src");
    if (url?.startsWith("/") && !resolves(url)) problems.push(`${name}: broken link ${url}`);
  }
}

// Images are published without embedded metadata.
for (const file of files.filter((file) => /\.(jpe?g|png|webp)$/i.test(file))) {
  const bytes = fs.readFileSync(file);
  if (["Exif\0\0", "EXIF", "eXIf", "http://ns.adobe.com/xap/"].some((marker) => bytes.includes(marker)))
    problems.push(`${path.relative(OUT, file)}: contains embedded metadata`);
}

for (const file of fs.readdirSync("content/work")) {
  const text = fs.readFileSync(path.join("content/work", file), "utf8");
  const slug = text.match(/^slug:\s*(\S+)/m)?.[1];
  if (/^draft:\s*true/m.test(text) && fs.existsSync(path.join(OUT, "works", `${slug}.html`)))
    problems.push(`${file}: draft was published`);
}

if (problems.length) {
  console.error(problems.join("\n"));
  console.error(`\n${problems.length} problem(s) in ${pages.length} pages`);
  process.exit(1);
}
console.log(`${pages.length} pages and ${files.length} files checked, no problems`);
