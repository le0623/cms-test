import { experience as localExperience } from "@/data/experience";
import { projects as localProjects } from "@/data/projects";
import { site as localSite } from "@/data/site";
import { skills as localSkills } from "@/data/skills";
import { sanityClient } from "@/sanity/client";
import { useSanity } from "@/sanity/env";
import {
  experienceQuery,
  projectBySlugQuery,
  projectSlugsQuery,
  projectsQuery,
  siteSettingsQuery,
  skillsQuery,
  type Experience,
  type Project,
  type SiteSettings,
  type Skill,
} from "@/sanity/queries";

const gradients = [
  "from-violet-600 via-indigo-500 to-blue-500",
  "from-amber-500 via-orange-500 to-rose-500",
  "from-emerald-500 via-teal-500 to-cyan-500",
  "from-fuchsia-500 via-purple-500 to-indigo-500",
];

function withGradient(projects: Project[]): Project[] {
  return projects.map((project, index) => ({
    ...project,
    gradient: project.gradient || gradients[index % gradients.length],
  }));
}

export async function getSiteSettings(): Promise<SiteSettings> {
  if (!useSanity) {
    return localSite;
  }

  try {
    const data = await sanityClient.fetch<SiteSettings>(siteSettingsQuery);
    return data ?? localSite;
  } catch {
    return localSite;
  }
}

export async function getSkills(): Promise<Skill[]> {
  if (!useSanity) {
    return localSkills;
  }

  try {
    const data = await sanityClient.fetch<Skill[]>(skillsQuery);
    return data?.length ? data : localSkills;
  } catch {
    return localSkills;
  }
}

export async function getExperience(): Promise<Experience[]> {
  if (!useSanity) {
    return localExperience;
  }

  try {
    const data = await sanityClient.fetch<Experience[]>(experienceQuery);
    return data?.length ? data : localExperience;
  } catch {
    return localExperience;
  }
}

export async function getProjects(): Promise<Project[]> {
  if (!useSanity) {
    return localProjects;
  }

  try {
    const data = await sanityClient.fetch<Project[]>(projectsQuery);
    return withGradient(data?.length ? data : localProjects);
  } catch {
    return localProjects;
  }
}

export async function getFeaturedProjects(): Promise<Project[]> {
  const all = await getProjects();
  return all.filter((project) => project.featured);
}

export async function getProjectBySlug(slug: string): Promise<Project | undefined> {
  if (!useSanity) {
    return localProjects.find((project) => project.slug === slug);
  }

  try {
    const data = await sanityClient.fetch<Project | null>(projectBySlugQuery, { slug });
    if (!data) {
      return localProjects.find((project) => project.slug === slug);
    }
    return withGradient([data])[0];
  } catch {
    return localProjects.find((project) => project.slug === slug);
  }
}

export async function getProjectSlugs(): Promise<string[]> {
  if (!useSanity) {
    return localProjects.map((project) => project.slug);
  }

  try {
    const data = await sanityClient.fetch<{ slug: string }[]>(projectSlugsQuery);
    return data?.length ? data.map((item) => item.slug) : localProjects.map((p) => p.slug);
  } catch {
    return localProjects.map((project) => project.slug);
  }
}

export function groupSkillsByCategory(skills: Skill[]) {
  return skills.reduce<Record<string, Skill[]>>((groups, skill) => {
    const key = skill.category;
    if (!groups[key]) {
      groups[key] = [];
    }
    groups[key].push(skill);
    return groups;
  }, {});
}
