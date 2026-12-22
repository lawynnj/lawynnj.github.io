import { pageMetadata } from "@/lib/metadata";
import { site } from "@/lib/site";

export const metadata = pageMetadata({
  title: "About",
  description: "Lawynn Jana is a senior software engineer and tech lead at Super.com, based in Toronto.",
  path: "/about",
});

export default function About() {
  return (
    <section className="band about">
      <img src="/images/lawynn-jana.webp" alt="Lawynn Jana sitting on stone steps in a winter jacket" width={600} height={600} />
      <div className="prose">
        <h1>About me</h1>
        <p>
          I’m a senior software engineer with more than ten years of experience, the last five at
          Super.com. I’m the tech lead and engineering lead for the platform team behind its biggest
          fintech product.
        </p>
        <p>
          Super.com is a savings and fintech company with{" "}
          <a href="https://www.super.com/guides/about/">over 30 million users</a> and{" "}
          <a href="https://fortune.com/2026/07/07/the-1-2-billion-startup-become-amazon-prime-for-savings/">about 300 people</a>.
        </p>
        <p>
          My team’s product gives people cash advances. We’re responsible for what has to work before any money moves, and while it does: KYC,
          fraud, money movement, and back-end systems that need to operate at scale. If we get it
          wrong, someone doesn’t get their money, or the wrong person does.
        </p>
        <p>
          I lead a team of 4+ engineers and partner directly with our product manager on
          priorities, scope and the roadmap. I do it as an engineer: I set the technical direction
          and stay close to the design and the code.
        </p>
        <p>
          Leading a team turns out to be good training for working with coding agents. A vague
          requirement gives you a vague result, and somebody still has to check it. The projects
          on this site are where I practise that. I’m based in Toronto.
        </p>
        <p>
          The best way to reach me is <a href={`mailto:${site.email}`}>{site.email}</a> or{" "}
          <a href={site.linkedin}>LinkedIn</a>.
        </p>
      </div>
    </section>
  );
}
