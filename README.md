# Portfolio Demo

A modern, responsive portfolio website demo aligned with typical client requirements:

- **About Me**, **Skills**, **Projects**, **Experience**, and **Contact** sections
- Project detail pages with descriptions, technologies, screenshots, and live/GitHub links
- **Sanity CMS** admin panel at `/studio` for content updates without code changes
- Next.js, TypeScript, Tailwind CSS, Framer Motion, Vercel-ready deployment

## Quick start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

The site runs with local demo content out of the box. Connect Sanity to manage content from the admin panel.

## Connect Sanity CMS

1. Create a free project at [sanity.io](https://www.sanity.io/)
2. Copy `.env.example` to `.env.local` and add your project ID:

```bash
cp .env.example .env.local
```

```env
NEXT_PUBLIC_SANITY_PROJECT_ID=your_project_id
NEXT_PUBLIC_SANITY_DATASET=production
NEXT_PUBLIC_SANITY_API_VERSION=2024-01-01
SANITY_REVALIDATE_SECRET=your_random_secret
```

3. Start the dev server and open **http://localhost:3000/studio**
4. Create content for:
   - **Site Settings** (singleton)
   - **Projects**
   - **Experience**
   - **Skills**

Content published in Sanity replaces the local fallback data automatically.

## On-demand revalidation

After connecting Sanity, add a webhook in Sanity → API → Webhooks:

- **URL:** `https://your-domain.com/api/revalidate?secret=YOUR_SECRET`
- **Trigger:** Create, update, delete

This refreshes the site when content changes without a full rebuild.

## Pages

| Route | Description |
|-------|-------------|
| `/` | Home with all key sections |
| `/about` | About Me |
| `/skills` | Skills by category |
| `/projects` | Project grid |
| `/projects/[slug]` | Project detail page |
| `/experience` | Work history timeline |
| `/contact` | Contact form |
| `/studio` | Sanity CMS admin panel |

## Deploy to Vercel

```bash
npx vercel
```

Add the Sanity environment variables in the Vercel dashboard.

## Tech stack

- Next.js (App Router)
- React + TypeScript
- Tailwind CSS
- Framer Motion
- Sanity CMS
- Vercel
