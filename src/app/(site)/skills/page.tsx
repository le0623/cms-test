import { SectionHeading } from "@/components/SectionHeading";
import { SkillsGrid } from "@/components/SkillsGrid";
import { skillCategoryLabels } from "@/data/skills";
import { getSkills, groupSkillsByCategory } from "@/lib/cms";

export const metadata = {
  title: "Skills",
};

export default async function SkillsPage() {
  const skills = await getSkills();
  const grouped = groupSkillsByCategory(skills);

  return (
    <section className="mx-auto max-w-6xl px-6 py-16 md:py-24">
      <SectionHeading
        eyebrow="Skills"
        title="Technical skills & tools"
        description="Organized by category so potential employers and clients can quickly understand my capabilities."
      />

      <div className="mt-12">
        <SkillsGrid
          skills={skills}
          grouped={grouped}
          categoryLabels={skillCategoryLabels}
        />
      </div>
    </section>
  );
}
