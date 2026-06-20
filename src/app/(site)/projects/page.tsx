import { ProjectCard } from "@/components/ProjectCard";
import { SectionHeading } from "@/components/SectionHeading";
import { getProjects } from "@/lib/cms";

export const metadata = {
  title: "Projects",
};

export default async function ProjectsPage() {
  const allProjects = await getProjects();

  return (
    <section className="mx-auto max-w-6xl px-6 py-16 md:py-24">
      <SectionHeading
        eyebrow="Projects"
        title="Portfolio work"
        description="Browse case studies with detailed descriptions, technology stacks, screenshots, and links to live demos or GitHub repositories."
      />

      <div className="mt-12 grid gap-6 md:grid-cols-2">
        {allProjects.map((project, index) => (
          <ProjectCard key={project._id} project={project} index={index} />
        ))}
      </div>
    </section>
  );
}
