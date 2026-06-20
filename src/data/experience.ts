import type { Experience } from "@/sanity/queries";

export const experience: Experience[] = [
  {
    _id: "1",
    company: "Freelance · Self-employed",
    role: "Full-Stack Developer",
    startDate: "2022",
    endDate: "Present",
    description:
      "Building portfolio websites, SaaS landing pages, and CMS-driven platforms for clients across design, photography, and tech.",
    highlights: [
      "Delivered 20+ responsive portfolio and marketing sites",
      "Integrated Sanity, Contentful, and Strapi for non-technical content updates",
      "Maintained 95+ Lighthouse scores across client projects",
    ],
    order: 1,
  },
  {
    _id: "2",
    company: "Northline Labs",
    role: "Frontend Developer",
    startDate: "2020",
    endDate: "2022",
    description:
      "Led UI development for a B2B SaaS platform, collaborating with design and backend teams on feature delivery and performance.",
    highlights: [
      "Built reusable component library with React and TypeScript",
      "Reduced page load time by 40% through code splitting and image optimization",
      "Implemented analytics dashboards used by 2,000+ users",
    ],
    order: 2,
  },
  {
    _id: "3",
    company: "Studio Atlas Agency",
    role: "Web Developer",
    startDate: "2018",
    endDate: "2020",
    description:
      "Developed custom WordPress and static sites for creative agency clients, focusing on brand-aligned design and mobile responsiveness.",
    highlights: [
      "Shipped 15+ client websites from concept to launch",
      "Introduced modern build workflows that cut deployment time in half",
      "Partnered with designers to translate Figma mockups into production UI",
    ],
    order: 3,
  },
];
