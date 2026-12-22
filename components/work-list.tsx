import Link from "next/link";
import { formatDate, type Work } from "@/lib/work";

export function WorkList({ work, heading: Heading }: { work: Work[]; heading: "h2" | "h3" }) {
  return (
    <ul className="rows">
      {work.map((item) => (
        <li key={item.slug}>
          <Heading><Link href={`/works/${item.slug}`}>{item.title}</Link></Heading>
          <p>{item.summary}</p>
          <p className="meta">{formatDate(item.date)}<br />{item.stack.join(", ")}</p>
        </li>
      ))}
    </ul>
  );
}
