import type { Project } from "@/sanity/queries";

export const projects: Project[] = [
  {
    _id: "1",
    slug: "studio-atlas",
    title: "Studio Atlas",
    summary:
      "Minimal portfolio for a branding agency with CMS-driven case studies and animated project pages.",
    description:
      "Studio Atlas needed a portfolio that felt premium without sacrificing performance. I built a Next.js site with Sanity CMS so their team could publish case studies, update team bios, and manage landing page copy independently. The design uses subtle scroll animations, modular page sections, and an image pipeline optimized for fast loads on mobile.",
    category: "Agency Portfolio",
    year: "2025",
    featured: true,
    gradient: "from-violet-600 via-indigo-500 to-blue-500",
    technologies: ["Next.js", "TypeScript", "Sanity CMS", "Framer Motion", "Vercel"],
    liveUrl: "https://example.com/studio-atlas",
    githubUrl: "https://github.com/example/studio-atlas",
    metrics: [
      { label: "Lighthouse", value: "98" },
      { label: "Load time", value: "1.1s" },
      { label: "CMS pages", value: "12" },
    ],
    highlights: [
      "Headless CMS with live preview",
      "Reusable project detail templates",
      "SEO metadata managed from admin panel",
    ],
    order: 1,
  },
  {
    _id: "2",
    slug: "lumen-photography",
    title: "Lumen Photography",
    summary:
      "Gallery-first portfolio with lazy-loaded grids, blog, and a contact funnel for booking inquiries.",
    description:
      "A freelance photographer needed a fast, image-heavy portfolio that still performed well on mobile networks. I implemented responsive masonry galleries, MDX blog posts, and a streamlined contact workflow. Content updates happen through the CMS without redeploying the entire site.",
    category: "Creative Portfolio",
    year: "2024",
    featured: true,
    gradient: "from-amber-500 via-orange-500 to-rose-500",
    technologies: ["React", "Tailwind CSS", "MDX", "Sanity CMS"],
    liveUrl: "https://example.com/lumen",
    githubUrl: "https://github.com/example/lumen",
    metrics: [
      { label: "Lighthouse", value: "95" },
      { label: "Gallery images", value: "180+" },
      { label: "Mobile traffic", value: "+45%" },
    ],
    highlights: [
      "Responsive masonry gallery",
      "Blog with MDX content blocks",
      "Lead capture and inquiry form",
    ],
    order: 2,
  },
  {
    _id: "3",
    slug: "northline-product",
    title: "Northline Product",
    summary:
      "SaaS marketing site with animated feature sections, pricing tables, and CMS-managed content.",
    description:
      "Built a conversion-focused marketing site for a B2B startup. Every landing section maps to a CMS schema, enabling the marketing team to launch pages, update copy, and run experiments without developer involvement. Deployed on Vercel with edge caching for global performance.",
    category: "Product Marketing",
    year: "2024",
    featured: true,
    gradient: "from-emerald-500 via-teal-500 to-cyan-500",
    technologies: ["Next.js", "Contentful", "Tailwind CSS", "Vercel"],
    liveUrl: "https://example.com/northline",
    githubUrl: "https://github.com/example/northline",
    metrics: [
      { label: "Lighthouse", value: "97" },
      { label: "Conversion lift", value: "+18%" },
      { label: "Deploy time", value: "< 2 min" },
    ],
    highlights: [
      "CMS-managed landing sections",
      "Structured SEO and Open Graph fields",
      "On-demand revalidation on content publish",
    ],
    order: 3,
  },
  {
    _id: "4",
    slug: "devfolio-dashboard",
    title: "Devfolio Dashboard",
    summary:
      "Personal developer portfolio with skills matrix, experience timeline, and project showcase.",
    description:
      "A template portfolio built specifically for developers seeking employment or freelance clients. Includes About, Skills, Projects, Experience, and Contact sections — all editable through Sanity Studio. Designed for clarity at a glance with strong typography and minimal visual noise.",
    category: "Developer Portfolio",
    year: "2025",
    featured: false,
    gradient: "from-fuchsia-500 via-purple-500 to-indigo-500",
    technologies: ["Next.js", "Sanity", "TypeScript", "Tailwind CSS"],
    liveUrl: "https://example.com/devfolio",
    githubUrl: "https://github.com/example/devfolio",
    metrics: [
      { label: "Sections", value: "5" },
      { label: "CMS types", value: "4" },
      { label: "Build time", value: "45s" },
    ],
    highlights: [
      "Full CMS admin at /studio",
      "Static generation with on-demand updates",
      "Mobile-first responsive layout",
    ],
    order: 4,
  },
];
