export type SiteSettings = {
  name: string;
  role: string;
  tagline: string;
  bio: string;
  email: string;
  location: string;
  social: {
    github: string;
    linkedin: string;
    twitter?: string;
    dribbble?: string;
  };
  stats: { label: string; value: string }[];
};

export type Skill = {
  _id: string;
  name: string;
  category: "frontend" | "backend" | "tools" | "design";
  level: number;
  order: number;
};

export type Experience = {
  _id: string;
  company: string;
  role: string;
  startDate: string;
  endDate: string;
  description: string;
  highlights: string[];
  order: number;
};

export type ProjectMetric = {
  label: string;
  value: string;
};

export type Project = {
  _id: string;
  slug: string;
  title: string;
  summary: string;
  description: string;
  category: string;
  year: string;
  featured: boolean;
  gradient?: string;
  coverImage?: string;
  gallery?: string[];
  technologies: string[];
  liveUrl?: string;
  githubUrl?: string;
  metrics: ProjectMetric[];
  highlights: string[];
  order: number;
};

export const siteSettingsQuery = `*[_type == "siteSettings"][0]{
  name,
  role,
  tagline,
  bio,
  email,
  location,
  social,
  stats
}`;

export const skillsQuery = `*[_type == "skill"] | order(order asc){
  _id,
  name,
  category,
  level,
  order
}`;

export const experienceQuery = `*[_type == "experience"] | order(order asc){
  _id,
  company,
  role,
  startDate,
  endDate,
  description,
  highlights,
  order
}`;

export const projectsQuery = `*[_type == "project"] | order(order asc){
  _id,
  "slug": slug.current,
  title,
  summary,
  description,
  category,
  year,
  featured,
  "coverImage": coverImage.asset->url,
  "gallery": gallery[].asset->url,
  technologies,
  liveUrl,
  githubUrl,
  metrics,
  highlights,
  order
}`;

export const projectBySlugQuery = `*[_type == "project" && slug.current == $slug][0]{
  _id,
  "slug": slug.current,
  title,
  summary,
  description,
  category,
  year,
  featured,
  "coverImage": coverImage.asset->url,
  "gallery": gallery[].asset->url,
  technologies,
  liveUrl,
  githubUrl,
  metrics,
  highlights,
  order
}`;

export const projectSlugsQuery = `*[_type == "project"]{ "slug": slug.current }`;
