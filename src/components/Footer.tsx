import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-surface">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-10 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="font-medium text-foreground">Professional Portfolio Demo</p>
          <p className="mt-1 text-sm text-muted">
            Built with Next.js, Tailwind CSS, Framer Motion, and Sanity CMS.
          </p>
        </div>

        <div className="flex flex-wrap gap-4 text-sm text-muted">
          <Link href="/about" className="hover:text-foreground">
            About
          </Link>
          <Link href="/skills" className="hover:text-foreground">
            Skills
          </Link>
          <Link href="/projects" className="hover:text-foreground">
            Projects
          </Link>
          <Link href="/experience" className="hover:text-foreground">
            Experience
          </Link>
          <Link href="/contact" className="hover:text-foreground">
            Contact
          </Link>
          <Link href="/studio" className="hover:text-foreground">
            CMS Admin
          </Link>
        </div>
      </div>
    </footer>
  );
}
