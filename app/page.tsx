import Link from "next/link";
import { SiteCompare } from "@/components/compare";
import { Deal } from "@/components/deal";
import { WorkList } from "@/components/work-list";
import { site } from "@/lib/site";
import { getWork } from "@/lib/work";

export default function Home() {
  const work = getWork();
  const ai = work.filter((item) => item.kind === "ai");
  const earlier = work.filter((item) => item.kind === "earlier");

  return (
    <>
      <section className="hero band">
        <div>
          <h1>I’m Lawynn, a <span className="nowrap">full-stack</span> engineer who builds with AI.</h1>
          <p>
            I write the spec, hand the work to coding agents, and build the checks that tell me
            whether to trust what comes back. I’m in Toronto.
          </p>
          <p className="actions">
            <a className="button" href={`mailto:${site.email}`}>Email me</a>
            <a href={site.linkedin}>LinkedIn</a>
            <a href={site.github}>GitHub</a>
          </p>
        </div>
        <div>
          <Deal />
          <p className="note">
            Real cards from <Link href="/works/impostor-word-game">Impostor</Link>, my party game. The hard part was
            telling a language model what makes a hint fair.
          </p>
        </div>
      </section>

      <section className="band" aria-labelledby="ai-work">
        <h2 id="ai-work">Work with AI</h2>
        {ai.map((item) => (
          <article className="feature" key={item.slug}>
            <div>
              <h3><Link href={`/works/${item.slug}`}>{item.title}</Link></h3>
              <p>{item.summary}</p>
              <p className="meta">{item.stack.join(", ")}</p>
              <p className="actions">
                <Link className="button" href={`/works/${item.slug}`} aria-label={`Read the case study: ${item.title}`}>Read the case study</Link>
                {item.demo && <a href={item.demo}>Play it</a>}
                {item.source && <a href={item.source} aria-label={`Code for ${item.title}`}>Code</a>}
              </p>
            </div>
            <FeatureArt slug={item.slug} />
          </article>
        ))}
      </section>

      <section className="band grey" aria-labelledby="earlier">
        <h2 id="earlier">Before coding agents</h2>
        <WorkList heading="h3" work={earlier} />
      </section>
    </>
  );
}

function FeatureArt({ slug }: { slug: string }) {
  if (slug === "this-site") return <SiteCompare />;
  if (slug === "impostor-word-game")
    return (
      <div className="phones">
        <img src="/images/work/impostor/civilian.webp" alt="A player’s screen showing the secret word, Bread" width={780} height={1160} />
        <img src="/images/work/impostor/impostor.webp" alt="The impostor’s screen showing only the clue, Baked good" width={780} height={1160} />
      </div>
    );
  return null;
}
