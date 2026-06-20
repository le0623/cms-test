import Link from "next/link";
import { FadeIn } from "@/components/FadeIn";
import { SectionHeading } from "@/components/SectionHeading";
import { getSiteSettings } from "@/lib/cms";

export const metadata = {
  title: "About",
};

export default async function AboutPage() {
  const site = await getSiteSettings();

  return (
    <section className="mx-auto max-w-6xl px-6 py-16 md:py-24">
      <SectionHeading
        eyebrow="About Me"
        title={site.name}
        description={site.bio}
      />

      <div className="mt-12 grid gap-6 lg:grid-cols-3">
        <FadeIn>
          <div className="rounded-3xl border border-white/10 bg-surface p-8">
            <p className="text-sm text-muted">Role</p>
            <p className="mt-2 text-lg font-medium text-foreground">{site.role}</p>
          </div>
        </FadeIn>
        <FadeIn delay={0.08}>
          <div className="rounded-3xl border border-white/10 bg-surface p-8">
            <p className="text-sm text-muted">Location</p>
            <p className="mt-2 text-lg font-medium text-foreground">{site.location}</p>
          </div>
        </FadeIn>
        <FadeIn delay={0.16}>
          <div className="rounded-3xl border border-white/10 bg-surface p-8">
            <p className="text-sm text-muted">Email</p>
            <a
              href={`mailto:${site.email}`}
              className="mt-2 inline-flex text-lg font-medium text-foreground hover:text-accent"
            >
              {site.email}
            </a>
          </div>
        </FadeIn>
      </div>

      <FadeIn className="mt-12 rounded-3xl border border-white/10 bg-surface p-8 md:p-10">
        <h3 className="text-xl font-semibold text-foreground">What I bring to the table</h3>
        <ul className="mt-6 grid gap-4 md:grid-cols-2">
          {[
            "Modern, responsive portfolio and marketing websites",
            "Headless CMS integration for easy content updates",
            "Performance-focused builds with strong Lighthouse scores",
            "Clean UI/UX with subtle animations and accessible navigation",
          ].map((item) => (
            <li key={item} className="flex items-start gap-3 text-sm text-muted">
              <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-accent" />
              {item}
            </li>
          ))}
        </ul>

        <div className="mt-10 flex flex-wrap gap-4">
          <Link
            href="/projects"
            className="rounded-full bg-accent px-6 py-3 text-sm font-medium text-white transition hover:bg-accent-hover"
          >
            See my projects
          </Link>
          <Link
            href="/contact"
            className="rounded-full border border-white/10 px-6 py-3 text-sm font-medium text-foreground transition hover:border-accent/40"
          >
            Contact me
          </Link>
        </div>
      </FadeIn>
    </section>
  );
}
