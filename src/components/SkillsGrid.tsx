import type { Skill } from "@/sanity/queries";
import { FadeIn } from "./FadeIn";

type SkillsGridProps = {
  skills: Skill[];
  grouped: Record<string, Skill[]>;
  categoryLabels: Record<string, string>;
};

export function SkillsGrid({ skills, grouped, categoryLabels }: SkillsGridProps) {
  return (
    <div className="space-y-10">
      {Object.entries(grouped).map(([category, items], sectionIndex) => (
        <FadeIn key={category} delay={sectionIndex * 0.06}>
          <div>
            <h3 className="text-sm font-medium uppercase tracking-[0.15em] text-accent">
              {categoryLabels[category] ?? category}
            </h3>
            <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {items.map((skill) => (
                <div
                  key={skill._id}
                  className="rounded-2xl border border-white/10 bg-surface p-5"
                >
                  <div className="flex items-center justify-between gap-4">
                    <p className="font-medium text-foreground">{skill.name}</p>
                    <span className="text-xs text-muted">{skill.level}/5</span>
                  </div>
                  <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/10">
                    <div
                      className="h-full rounded-full bg-accent transition-all"
                      style={{ width: `${(skill.level / 5) * 100}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </FadeIn>
      ))}

      <FadeIn>
        <p className="text-sm text-muted">
          Showing {skills.length} skills across {Object.keys(grouped).length} categories.
        </p>
      </FadeIn>
    </div>
  );
}
