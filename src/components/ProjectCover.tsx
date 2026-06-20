import Image from "next/image";
import type { Project } from "@/sanity/queries";

type ProjectCoverProps = {
  project: Pick<Project, "title" | "coverImage" | "gradient" | "category" | "year">;
  priority?: boolean;
};

export function ProjectCover({ project, priority }: ProjectCoverProps) {
  if (project.coverImage) {
    return (
      <div className="relative h-56 overflow-hidden md:h-72">
        <Image
          src={project.coverImage}
          alt={project.title}
          fill
          priority={priority}
          className="object-cover"
          sizes="(max-width: 768px) 100vw, 1200px"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
      </div>
    );
  }

  return (
    <div className={`h-56 bg-gradient-to-br ${project.gradient} p-6 md:h-72`}>
      <div className="flex h-full flex-col justify-between">
        <span className="inline-flex w-fit rounded-full bg-black/20 px-3 py-1 text-xs font-medium text-white backdrop-blur">
          {project.category}
        </span>
        <p className="text-sm text-white/80">{project.year}</p>
      </div>
    </div>
  );
}
