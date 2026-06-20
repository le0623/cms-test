import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FadeIn } from "@/components/FadeIn";
import { ProjectLinks } from "@/components/ProjectLinks";
import { getProjectBySlug, getProjectSlugs } from "@/lib/cms";

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  const slugs = await getProjectSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);

  if (!project) {
    return { title: "Project not found" };
  }

  return {
    title: project.title,
    description: project.summary,
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const gallery =
    project.gallery && project.gallery.length > 0
      ? project.gallery
      : null;

  return (
    <article>
      <section className={`bg-gradient-to-br ${project.gradient}`}>
        <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">
          <FadeIn>
            <Link
              href="/projects"
              className="inline-flex text-sm text-white/80 transition hover:text-white"
            >
              ← Back to projects
            </Link>
          </FadeIn>

          <FadeIn delay={0.08}>
            <p className="mt-8 text-sm uppercase tracking-[0.2em] text-white/70">
              {project.category} · {project.year}
            </p>
            <h1 className="mt-4 max-w-3xl text-4xl font-semibold tracking-tight text-white md:text-5xl">
              {project.title}
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-white/85">
              {project.summary}
            </p>
            <div className="mt-8">
              <ProjectLinks liveUrl={project.liveUrl} githubUrl={project.githubUrl} />
            </div>
          </FadeIn>
        </div>
      </section>

      {project.coverImage ? (
        <section className="mx-auto max-w-6xl px-6 -mt-10">
          <FadeIn>
            <div className="relative aspect-[16/9] overflow-hidden rounded-3xl border border-white/10">
              <Image
                src={project.coverImage}
                alt={project.title}
                fill
                priority
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 1200px"
              />
            </div>
          </FadeIn>
        </section>
      ) : null}

      <section className="mx-auto max-w-6xl px-6 py-16">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_0.8fr]">
          <FadeIn>
            <h2 className="text-2xl font-semibold text-foreground">Overview</h2>
            <p className="mt-4 text-base leading-8 text-muted">{project.description}</p>

            <h3 className="mt-10 text-lg font-semibold text-foreground">Key highlights</h3>
            <ul className="mt-4 space-y-3">
              {project.highlights.map((item) => (
                <li key={item} className="flex items-start gap-3 text-muted">
                  <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-accent" />
                  {item}
                </li>
              ))}
            </ul>

            {gallery ? (
              <>
                <h3 className="mt-10 text-lg font-semibold text-foreground">Screenshots</h3>
                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  {gallery.map((image, index) => (
                    <div
                      key={`${image}-${index}`}
                      className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-white/10"
                    >
                      <Image
                        src={image}
                        alt={`${project.title} screenshot ${index + 1}`}
                        fill
                        className="object-cover"
                        sizes="(max-width: 768px) 100vw, 600px"
                      />
                    </div>
                  ))}
                </div>
              </>
            ) : (
              <>
                <h3 className="mt-10 text-lg font-semibold text-foreground">Screenshots</h3>
                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  {[1, 2, 3].map((item) => (
                    <div
                      key={item}
                      className={`aspect-[4/3] rounded-2xl bg-gradient-to-br ${project.gradient} opacity-80`}
                    />
                  ))}
                </div>
                <p className="mt-3 text-sm text-muted">
                  Upload project images in Sanity Studio to replace these placeholders.
                </p>
              </>
            )}
          </FadeIn>

          <FadeIn delay={0.1}>
            <div className="space-y-6">
              <div className="rounded-3xl border border-white/10 bg-surface p-8">
                <h3 className="text-lg font-semibold text-foreground">Technologies</h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-white/10 px-3 py-1 text-xs text-muted"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="rounded-3xl border border-white/10 bg-surface p-8">
                <h3 className="text-lg font-semibold text-foreground">Results</h3>
                <dl className="mt-6 space-y-5">
                  {project.metrics.map((metric) => (
                    <div key={metric.label}>
                      <dt className="text-sm text-muted">{metric.label}</dt>
                      <dd className="mt-1 text-2xl font-semibold text-foreground">
                        {metric.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="rounded-3xl border border-white/10 bg-surface p-8">
                <h3 className="text-lg font-semibold text-foreground">Links</h3>
                <div className="mt-4">
                  <ProjectLinks liveUrl={project.liveUrl} githubUrl={project.githubUrl} />
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>
    </article>
  );
}
