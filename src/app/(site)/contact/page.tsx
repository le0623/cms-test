import { ContactForm } from "@/components/ContactForm";
import { FadeIn } from "@/components/FadeIn";
import { SectionHeading } from "@/components/SectionHeading";
import { getSiteSettings } from "@/lib/cms";

export const metadata = {
  title: "Contact",
};

export default async function ContactPage() {
  const site = await getSiteSettings();

  return (
    <section className="mx-auto max-w-6xl px-6 py-16 md:py-24">
      <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <SectionHeading
            eyebrow="Contact"
            title="Get in touch"
            description="Share your project goals, timeline, and whether you'd like CMS integration. I'll respond within 1–2 business days."
          />

          <FadeIn className="mt-10 space-y-6 rounded-3xl border border-white/10 bg-surface p-8">
            <div>
              <p className="text-sm text-muted">Email</p>
              <a
                href={`mailto:${site.email}`}
                className="mt-1 inline-flex text-foreground hover:text-accent"
              >
                {site.email}
              </a>
            </div>
            <div>
              <p className="text-sm text-muted">Location</p>
              <p className="mt-1 text-foreground">{site.location}</p>
            </div>
            <div>
              <p className="text-sm text-muted">Social</p>
              <div className="mt-2 flex flex-wrap gap-4 text-sm">
                <a href={site.social.github} className="text-muted hover:text-foreground">
                  GitHub
                </a>
                <a href={site.social.linkedin} className="text-muted hover:text-foreground">
                  LinkedIn
                </a>
                {site.social.twitter ? (
                  <a href={site.social.twitter} className="text-muted hover:text-foreground">
                    Twitter
                  </a>
                ) : null}
              </div>
            </div>
          </FadeIn>
        </div>

        <FadeIn delay={0.1}>
          <div className="rounded-3xl border border-white/10 bg-surface p-8">
            <ContactForm />
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
