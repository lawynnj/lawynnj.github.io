import Link from "next/link";
import { formatDate, type Work } from "@/lib/work";

export function WorkList({ work }: { work: Work[] }) {
  return (
    <ul className="rows">
      {work.map((item) => (
        <li key={item.slug}>
          <h2><Link href={`/works/${item.slug}`}>{item.title}</Link></h2>
          <p>{item.summary}</p>
          <p className="meta">{formatDate(item.date)}<br />{item.stack.join(", ")}</p>
        </li>
      ))}
    </ul>
  );
}
