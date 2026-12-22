import type { Metadata } from "next";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description: "About Lawynn Jana, a full-stack software engineer in Toronto.",
};

export default function About() {
  return (
    <section className="band about">
      <img src="/images/lawynn-jana.webp" alt="Lawynn Jana sitting on stone steps in a winter jacket" width={600} height={600} />
      <div className="prose">
        <h1>About me</h1>
        <p>
          I’m a full-stack software engineer in Toronto. I like building things for the web, on
          the front end and the back end, mostly with TypeScript, React, Node.js and Python.
        </p>
        <p>
          Over the years I’ve worked across the whole job: talking to clients and gathering
          requirements, estimating, leading front-end and back-end work, building REST services and
          microservices, and setting up CI/CD.
        </p>
        <p>
          That turns out to be good training for working with coding agents. A vague requirement
          gives you a vague result, and somebody still has to check it.
        </p>
        <p>
          The best way to reach me is <a href={`mailto:${site.email}`}>{site.email}</a> or{" "}
          <a href={site.linkedin}>LinkedIn</a>.
        </p>
      </div>
    </section>
  );
}
