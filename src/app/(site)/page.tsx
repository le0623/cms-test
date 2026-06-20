import Link from "next/link";
import { ExperienceTimeline } from "@/components/ExperienceTimeline";
import { FadeIn } from "@/components/FadeIn";
import { ProjectCard } from "@/components/ProjectCard";
import { SectionHeading } from "@/components/SectionHeading";
import { SkillsGrid } from "@/components/SkillsGrid";
import { skillCategoryLabels } from "@/data/skills";
import {
  getExperience,
  getFeaturedProjects,
  getSiteSettings,
  getSkills,
  groupSkillsByCategory,
} from "@/lib/cms";

export default async function Home() {
  const [site, skills, experience, featuredProjects] = await Promise.all([
    getSiteSettings(),
    getSkills(),
    getExperience(),
    getFeaturedProjects(),
  ]);

  const groupedSkills = groupSkillsByCategory(skills);
  const previewSkills = Object.fromEntries(
    Object.entries(groupedSkills).map(([key, value]) => [key, value.slice(0, 2)]),
  );

  return (
    <>
      <section className="mx-auto max-w-6xl px-6 pb-20 pt-16 md:pt-24">
        <FadeIn>
          <p className="inline-flex rounded-full border border-white/10 bg-surface px-4 py-2 text-sm text-muted">
            {site.role} · CMS-powered portfolio
          </p>
        </FadeIn>

        <FadeIn delay={0.08}>
          <h1 className="mt-8 max-w-4xl text-4xl font-semibold tracking-tight text-foreground md:text-6xl md:leading-[1.05]">
            {site.name}
          </h1>
        </FadeIn>

        <FadeIn delay={0.16}>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-muted">{site.tagline}</p>
        </FadeIn>

        <FadeIn delay={0.24} className="mt-10 flex flex-wrap gap-4">
          <Link
            href="/projects"
            className="rounded-full bg-accent px-6 py-3 text-sm font-medium text-white transition hover:bg-accent-hover"
          >
            View projects
          </Link>
          <Link
            href="/contact"
            className="rounded-full border border-white/10 px-6 py-3 text-sm font-medium text-foreground transition hover:border-accent/40"
          >
            Get in touch
          </Link>
        </FadeIn>

        <div className="mt-16 grid gap-4 sm:grid-cols-3">
          {site.stats.map((stat, index) => (
            <FadeIn key={stat.label} delay={0.1 * index}>
              <div className="rounded-3xl border border-white/10 bg-surface p-6">
                <p className="text-3xl font-semibold text-foreground">{stat.value}</p>
                <p className="mt-2 text-sm text-muted">{stat.label}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      <section id="about" className="border-y border-white/10 bg-surface/60 py-20">
        <div className="mx-auto max-w-6xl px-6">
          <SectionHeading
            eyebrow="About Me"
            title="Professional background at a glance"
            description={site.bio}
          />
          <FadeIn className="mt-8">
            <Link
              href="/about"
              className="inline-flex text-sm font-medium text-accent hover:text-accent-hover"
            >
              Read full about page →
            </Link>
          </FadeIn>
        </div>
      </section>

      <section id="skills" className="mx-auto max-w-6xl px-6 py-20">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-4">
          <SectionHeading
            eyebrow="Skills"
            title="Technologies I work with"
            description="Frontend, backend, tools, and design — organized so employers and clients can quickly understand my strengths."
          />
          <Link
            href="/skills"
            className="text-sm font-medium text-accent hover:text-accent-hover"
          >
            View all skills →
          </Link>
        </div>
        <SkillsGrid
          skills={skills}
          grouped={previewSkills}
          categoryLabels={skillCategoryLabels}
        />
      </section>

      <section id="projects" className="border-y border-white/10 bg-surface/60 py-20">
        <div className="mx-auto max-w-6xl px-6">
          <SectionHeading
            eyebrow="Projects"
            title="Selected work"
            description="Each project includes a detail page with descriptions, tech stack, screenshots, and links to live demos or GitHub."
          />

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {featuredProjects.map((project, index) => (
              <ProjectCard key={project._id} project={project} index={index} />
            ))}
          </div>

          <FadeIn className="mt-10">
            <Link
              href="/projects"
              className="inline-flex text-sm font-medium text-accent hover:text-accent-hover"
            >
              Browse all projects →
            </Link>
          </FadeIn>
        </div>
      </section>

      <section id="experience" className="mx-auto max-w-6xl px-6 py-20">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-4">
          <SectionHeading
            eyebrow="Experience"
            title="Where I've worked"
            description="A timeline of roles, responsibilities, and measurable outcomes."
          />
          <Link
            href="/experience"
            className="text-sm font-medium text-accent hover:text-accent-hover"
          >
            Full experience →
          </Link>
        </div>

        <ExperienceTimeline items={experience.slice(0, 2)} />
      </section>

      <section id="contact" className="border-t border-white/10 bg-surface/60 py-20">
        <div className="mx-auto max-w-6xl px-6">
          <FadeIn className="rounded-3xl border border-white/10 bg-surface p-10 md:p-12">
            <div className="grid gap-8 md:grid-cols-[1fr_auto] md:items-center">
              <div>
                <p className="text-sm font-medium uppercase tracking-[0.15em] text-accent">
                  Contact
                </p>
                <h2 className="mt-3 text-3xl font-semibold text-foreground">
                  Let's work together
                </h2>
                <p className="mt-4 max-w-xl text-sm leading-7 text-muted">
                  Reach out for collaborations, freelance projects, or full-time
                  opportunities. Content across the site is managed through Sanity CMS
                  at <Link href="/studio" className="text-accent hover:underline">/studio</Link>.
                </p>
                <p className="mt-4 text-sm text-muted">
                  Email:{" "}
                  <a href={`mailto:${site.email}`} className="text-foreground hover:text-accent">
                    {site.email}
                  </a>
                </p>
              </div>
              <Link
                href="/contact"
                className="inline-flex rounded-full bg-accent px-6 py-3 text-sm font-medium text-white transition hover:bg-accent-hover"
              >
                Send a message
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
