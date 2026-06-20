import { SectionHeading } from "@/components/SectionHeading";
import { ExperienceTimeline } from "@/components/ExperienceTimeline";
import { getExperience } from "@/lib/cms";

export const metadata = {
  title: "Experience",
};

export default async function ExperiencePage() {
  const experience = await getExperience();

  return (
    <section className="mx-auto max-w-6xl px-6 py-16 md:py-24">
      <SectionHeading
        eyebrow="Experience"
        title="Work history"
        description="Roles, responsibilities, and key outcomes from recent positions and freelance work."
      />

      <div className="mt-12">
        <ExperienceTimeline items={experience} />
      </div>
    </section>
  );
}
