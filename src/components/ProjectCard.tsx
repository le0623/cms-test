import Link from "next/link";
import type { Project } from "@/sanity/queries";
import { FadeIn } from "./FadeIn";
import { ProjectCover } from "./ProjectCover";

type ProjectCardProps = {
  project: Project;
  index?: number;
};

export function ProjectCard({ project, index = 0 }: ProjectCardProps) {
  return (
    <FadeIn delay={index * 0.08}>
      <Link
        href={`/projects/${project.slug}`}
        className="group block overflow-hidden rounded-3xl border border-white/10 bg-surface transition hover:border-accent/30 hover:shadow-glow"
      >
        <ProjectCover project={project} />

        <div className="space-y-4 p-6">
          <div>
            <h3 className="text-xl font-semibold text-foreground transition group-hover:text-accent">
              {project.title}
            </h3>
            <p className="mt-2 text-sm leading-6 text-muted">{project.summary}</p>
          </div>

          <div className="flex flex-wrap gap-2">
            {project.technologies.slice(0, 4).map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-white/10 px-3 py-1 text-xs text-muted"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </Link>
    </FadeIn>
  );
}
