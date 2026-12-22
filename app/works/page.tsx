import { WorkList } from "@/components/work-list";
import { pageMetadata } from "@/lib/metadata";
import { getWork } from "@/lib/work";

export const metadata = pageMetadata({
  title: "Work",
  description: "Projects by Lawynn Jana, from AI-assisted builds to earlier full-stack work.",
  path: "/works",
});

export default function Works() {
  return (
    <section className="band">
      <h1>Work</h1>
      <WorkList work={getWork()} />
    </section>
  );
}
