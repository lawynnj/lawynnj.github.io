import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteCompare } from "@/components/compare";
import { pageMetadata } from "@/lib/metadata";
import { formatDate, getWork } from "@/lib/work";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return getWork().map(({ slug }) => ({ slug }));
}

async function find(params: Props["params"]) {
  const { slug } = await params;
  return getWork().find((item) => item.slug === slug) ?? notFound();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { title, summary, slug } = await find(params);
  return pageMetadata({ title, description: summary, path: `/works/${slug}` });
}

export default async function CaseStudy({ params }: Props) {
  const item = await find(params);

  return (
    <article className="band study">
      <header>
        <h1>{item.title}</h1>
        <p className="lead">{item.summary}</p>
        <p className="meta">{formatDate(item.date)}. {item.stack.join(", ")}.</p>
        <p className="actions">
          {item.demo && <a className="button" href={item.demo}>{item.demoLabel}</a>}
          {item.source && <a href={item.source}>Code</a>}
        </p>
      </header>
      {item.slug === "this-site" && <SiteCompare />}
      <div className="prose" dangerouslySetInnerHTML={{ __html: item.html }} />
      <p className="actions"><Link href="/works">All work</Link></p>
    </article>
  );
}
