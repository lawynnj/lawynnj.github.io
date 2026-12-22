import Link from "next/link";

export default function NotFound() {
  return (
    <section className="band">
      <h1>That page isn’t here</h1>
      <p>It may have moved when the site was rebuilt. <Link href="/works">See all work</Link>.</p>
    </section>
  );
}
