import type { Skill } from "@/sanity/queries";

export const skills: Skill[] = [
  { _id: "1", name: "React / Next.js", category: "frontend", level: 5, order: 1 },
  { _id: "2", name: "TypeScript", category: "frontend", level: 5, order: 2 },
  { _id: "3", name: "Tailwind CSS", category: "frontend", level: 5, order: 3 },
  { _id: "4", name: "Framer Motion", category: "frontend", level: 4, order: 4 },
  { _id: "5", name: "Node.js", category: "backend", level: 4, order: 5 },
  { _id: "6", name: "PostgreSQL", category: "backend", level: 4, order: 6 },
  { _id: "7", name: "REST & GraphQL APIs", category: "backend", level: 4, order: 7 },
  { _id: "8", name: "Sanity CMS", category: "tools", level: 5, order: 8 },
  { _id: "9", name: "Vercel / CI-CD", category: "tools", level: 4, order: 9 },
  { _id: "10", name: "Figma", category: "design", level: 4, order: 10 },
  { _id: "11", name: "UI/UX Design", category: "design", level: 4, order: 11 },
];

export const skillCategoryLabels: Record<Skill["category"], string> = {
  frontend: "Frontend",
  backend: "Backend",
  tools: "Tools & DevOps",
  design: "Design",
};
