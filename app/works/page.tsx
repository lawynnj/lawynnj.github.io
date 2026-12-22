import type { Metadata } from "next";
import { WorkList } from "@/components/work-list";
import { getWork } from "@/lib/work";

export const metadata: Metadata = {
  title: "Work",
  description: "Projects by Lawynn Jana, from AI-assisted builds to earlier full-stack work.",
};

export default function Works() {
  return (
    <section className="band">
      <h1>Work</h1>
      <WorkList heading="h2" work={getWork()} />
    </section>
  );
}
