import Link from "next/link";
import { SiteCompare } from "@/components/compare";
import { pageMetadata } from "@/lib/metadata";
import { site } from "@/lib/site";
import { getWork } from "@/lib/work";

export const metadata = pageMetadata({ description: site.description, path: "/" });

const profile = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  mainEntity: {
    "@type": "Person",
    name: site.name,
    url: site.url,
    image: `${site.url}/images/lawynn-jana.webp`,
    jobTitle: "Senior Software Engineer and Tech Lead",
    worksFor: { "@type": "Organization", name: "Super.com", url: "https://www.super.com" },
    address: { "@type": "PostalAddress", addressLocality: "Toronto", addressRegion: "Ontario", addressCountry: "CA" },
    knowsAbout: [
      "AI agents", "LLM evals", "LLM APIs", "Prompt engineering", "MCP", "Claude Code", "Python", "TypeScript",
      "React", "A/B testing", "Playwright", "FastAPI", "REST API design", "Postgres", "Redis", "Kafka",
      "Airflow", "AWS", "Kubernetes", "Docker", "CI/CD", "Datadog",
    ],
    sameAs: [site.linkedin, site.github],
  },
};

export default function Home() {
  const ai = getWork().filter((item) => item.kind === "ai");

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(profile) }} />
      <section className="hero band">
        <div className="opening">
          <h1>I’m Lawynn Jana, a senior software engineer and tech lead who builds with AI.</h1>
          <p>
            I lead the platform team behind <strong>Super.com</strong>’s biggest fintech product.
            We own <strong>KYC, fraud and money movement</strong>.
          </p>
          <dl className="numbers">
            <div><dt>years, 5 at Super.com</dt><dd>10+</dd></div>
            <div><dt>engineers I lead now</dt><dd>4+</dd></div>
            <div><dt><a href="https://www.super.com/guides/about/">Super.com users</a></dt><dd>30M+</dd></div>
            <div><dt><a href="https://thelogic.co/briefing/super-com-lands-us65m-financing-at-us1-2b-valuation-for-savings-app/">Super.com revenue, 2025</a></dt><dd>US$200M+</dd></div>
          </dl>
          <div className="skills">
            <h2 className="stack-title">Skills</h2>
            <dl className="stack">
              <div><dt>AI</dt><dd>AI agents, LLM evals, MCP</dd></div>
              <div><dt>Product</dt><dd>TypeScript, React, A/B testing</dd></div>
              <div><dt>Backend</dt><dd>Python, FastAPI, Postgres, Kafka</dd></div>
              <div><dt>Platform</dt><dd>AWS, Kubernetes, Docker</dd></div>
            </dl>
          </div>
          <p className="actions">
            <a className="button quiet" href={site.linkedin}>LinkedIn</a>
            <a href={site.github}>GitHub</a>
          </p>
          <p className="cue"><a href="#checks">See how I check AI’s work</a></p>
        </div>
        <h2 id="checks">How I check AI’s work</h2>
        <div className="proof">
          <div>
            <p>
              The AI audience in Rehearsal Room, my practice app for presentations, kept interrupting
              before the talk had really started. I scored it on test cases, changed its
              instructions, then tried it on eight new openings.
            </p>
            <p><Link href="/works/rehearsal-room">How I tested it</Link></p>
          </div>
          <figure>
            <dl className="dots">
              <Dots label="Before" right={5} />
              <Dots label="After" right={8} />
            </dl>
            <figcaption>Each dot is the start of a talk. Filled means the audience was right to speak or stay quiet. Same score in all three runs.</figcaption>
          </figure>
        </div>
        <dl className="facts">
          <div>
            <dt><strong>30</strong> test moments</dt>
            <dd>Each goes through the app’s real prompt and code. Code checks the rules, and a second AI model judges the wording.</dd>
          </div>
          <div>
            <dt><strong>8 of 8</strong> bad lines caught</dt>
            <dd>Eight bad lines were planted to test that second model. It failed all of them and passed the seven real ones.</dd>
          </div>
          <div>
            <dt><strong>5 of 5</strong> breaks caught</dt>
            <dd>An AI agent rebuilt <Link href="/works/this-site">this site</Link>. It was broken on purpose in five ways, and the automatic checks caught them all.</dd>
          </div>
        </dl>
      </section>

      <section className="band history" aria-labelledby="experience">
        <h2 id="experience">Experience</h2>
        <ul className="rows">
          <li>
            <h3>Super.com</h3>
            <div>
              <ul className="roles">
                <li><strong>Senior Software Engineer, Eng Lead 2</strong> <span>2026 to now</span></li>
                <li>Senior Software Engineer, Eng Lead <span>2024 to 2026</span></li>
                <li>Senior Software Engineer <span>2023 to 2024</span></li>
                <li>Software Engineer <span>2021 to 2023</span></li>
              </ul>
              <p>
                I set the technical direction for 4+ engineers and work directly with our product
                manager on priorities, scope and the roadmap.
              </p>
              <p className="company">
                The company’s revenue grew more than 50% in 2025, and it is{" "}
                <a href="https://www.theglobeandmail.com/business/article-supercom-hits-12-billion-valuation-tpg-financing/">valued at US$1.2B</a>.
              </p>
            </div>
            <p className="meta">2021 to now</p>
          </li>
          <li>
            <h3>VerticalScope</h3>
            <p><strong>Software Engineer</strong><br />An online communities company.</p>
            <p className="meta">2020 to 2021</p>
          </li>
          <li>
            <h3>The Globe and Mail</h3>
            <p><strong>Software Developer</strong><br />A national newspaper.</p>
            <p className="meta">2018 to 2020</p>
          </li>
          <li>
            <h3>Discernica Systems</h3>
            <p><strong>Software Engineer</strong><br />A consultancy building software for real estate and accounting businesses.</p>
            <p className="meta">2016 to 2018</p>
          </li>
        </ul>
      </section>

      <section className="band tools" aria-labelledby="skills">
        <h2 id="skills">All skills</h2>
        <dl>
          <div><dt>AI</dt><dd>AI agents, <Link href="/works/rehearsal-room">LLM evals</Link>, LLM APIs, prompt engineering, MCP, Claude Code</dd></div>
          <div><dt>Product</dt><dd>TypeScript, React, A/B testing, Playwright</dd></div>
          <div><dt>Backend</dt><dd>Python, FastAPI, REST API design, Postgres, Redis, Kafka, Airflow, microservices</dd></div>
          <div><dt>Platform</dt><dd>AWS, Kubernetes, Docker, CI/CD, observability with Datadog</dd></div>
        </dl>
      </section>

      <section className="band" aria-labelledby="ai-work">
        <h2 id="ai-work">Work with AI</h2>
        <p className="intro">
          My own projects. I write the spec, hand the work to coding agents, and build the checks
          that tell me whether to trust what comes back.
        </p>
        {ai.map((item) => (
          <article className="feature" key={item.slug}>
            <div>
              <h3><Link href={`/works/${item.slug}`}>{item.title}</Link></h3>
              <p>{item.summary}</p>
              <p className="meta">{item.stack.join(", ")}</p>
              <p className="actions">
                <Link className="button" href={`/works/${item.slug}`} aria-label={`Read the case study: ${item.title}`}>Read the case study</Link>
                {item.demo && <a className="button quiet" href={item.demo}>{item.demoLabel}</a>}
                {item.source && <a href={item.source} aria-label={`Code for ${item.title}`}>Code</a>}
              </p>
            </div>
            <FeatureArt slug={item.slug} />
          </article>
        ))}
        <p><Link href="/works">All work</Link>, including projects from before coding agents.</p>
      </section>
    </>
  );
}

function Dots({ label, right }: { label: string; right: number }) {
  return (
    <div>
      <dt>{label}</dt>
      <dd>
        <span className="row" aria-hidden="true">
          {Array.from({ length: 8 }, (_, i) => <i key={i} className={i < right ? "on" : undefined} />)}
        </span>
        {right} of 8
      </dd>
    </div>
  );
}

function FeatureArt({ slug }: { slug: string }) {
  if (slug === "this-site") return <SiteCompare />;
  if (slug === "rehearsal-room")
    return (
      <div className="window">
        <div className="people">
          <img src="/images/work/rehearsal-room/call.webp" alt="Four AI attendees on a video call. Chris is speaking and Tariq has a hand up." width={1600} height={1039} />
        </div>
        <p><span>Chris Morgan</span> Sorry to interrupt, how does this compare to last quarter?</p>
      </div>
    );
  if (slug === "impostor-word-game")
    return (
      <div className="phones">
        <img src="/images/work/impostor/civilian.webp" alt="A player’s screen showing the secret word, Bread" width={780} height={1160} />
        <img src="/images/work/impostor/impostor.webp" alt="The impostor’s screen showing only the clue, Baked good" width={780} height={1160} />
      </div>
    );
  return null;
}
