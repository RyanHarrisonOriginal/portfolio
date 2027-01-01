import { Contact } from "@/components/home/Contact";
import { Hero } from "@/components/home/Hero";
import { Systems } from "@/components/home/Systems";
import { getProjects } from "@/lib/projects";

export default function Page() {
  const projects = getProjects();
  const nodes = projects.map((project) => ({
    slug: project.slug,
    name: project.name,
    graphLabel: project.graphLabel,
    status: project.status,
    stack: project.stack,
    invariant: project.invariant,
  }));

  return (
    <>
      <Hero nodes={nodes} />
      <Systems projects={projects} />
      <Contact />
    </>
  );
}
