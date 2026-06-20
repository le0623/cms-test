import type { Experience } from "@/sanity/queries";
import { FadeIn } from "./FadeIn";

type ExperienceTimelineProps = {
  items: Experience[];
};

export function ExperienceTimeline({ items }: ExperienceTimelineProps) {
  return (
    <div className="space-y-6">
      {items.map((item, index) => (
        <FadeIn key={item._id} delay={index * 0.08}>
          <article className="relative rounded-3xl border border-white/10 bg-surface p-8 md:p-10">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <p className="text-sm font-medium text-accent">{item.company}</p>
                <h3 className="mt-2 text-xl font-semibold text-foreground">{item.role}</h3>
              </div>
              <p className="rounded-full border border-white/10 px-4 py-1.5 text-sm text-muted">
                {item.startDate} — {item.endDate}
              </p>
            </div>

            <p className="mt-5 text-sm leading-7 text-muted">{item.description}</p>

            {item.highlights.length > 0 ? (
              <ul className="mt-6 space-y-2">
                {item.highlights.map((highlight) => (
                  <li key={highlight} className="flex items-start gap-3 text-sm text-muted">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                    {highlight}
                  </li>
                ))}
              </ul>
            ) : null}
          </article>
        </FadeIn>
      ))}
    </div>
  );
}
