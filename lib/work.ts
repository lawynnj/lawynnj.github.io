import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { marked } from "marked";

const DIR = path.join(process.cwd(), "content", "work");

export type Work = {
  slug: string;
  title: string;
  /** YYYY-MM */
  date: string;
  summary: string;
  /** "ai" projects lead the home page, "earlier" ones are only listed on /works. */
  kind: "ai" | "earlier";
  order: number;
  stack: string[];
  demo?: string;
  demoLabel: string;
  source?: string;
  html: string;
};

/** Every published case study. Files marked `draft: true` only show in `next dev`. */
export function getWork(): Work[] {
  return fs
    .readdirSync(DIR)
    .filter((file) => file.endsWith(".md"))
    .map((file) => matter(fs.readFileSync(path.join(DIR, file), "utf8")))
    .filter(({ data }) => !data.draft || process.env.NODE_ENV === "development")
    .map(({ data, content }) => ({
      slug: data.slug,
      title: data.title,
      date: data.date,
      summary: data.summary,
      kind: data.kind,
      order: data.order ?? 99,
      stack: data.stack ?? [],
      demo: data.demo,
      demoLabel: data.demoLabel ?? "Try it",
      source: data.source,
      html: marked.parse(content, { async: false }),
    }))
    .sort((a, b) => a.order - b.order || b.date.localeCompare(a.date));
}

export function formatDate(date: string) {
  const [year, month] = date.split("-").map(Number);
  return new Date(Date.UTC(year, month - 1)).toLocaleDateString("en-CA", {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}
