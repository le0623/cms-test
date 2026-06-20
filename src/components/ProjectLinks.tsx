type ProjectLinksProps = {
  liveUrl?: string;
  githubUrl?: string;
};

export function ProjectLinks({ liveUrl, githubUrl }: ProjectLinksProps) {
  if (!liveUrl && !githubUrl) {
    return null;
  }

  return (
    <div className="flex flex-wrap gap-3">
      {liveUrl ? (
        <a
          href={liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full bg-accent px-5 py-2.5 text-sm font-medium text-white transition hover:bg-accent-hover"
        >
          View live demo
        </a>
      ) : null}
      {githubUrl ? (
        <a
          href={githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full border border-white/10 px-5 py-2.5 text-sm font-medium text-foreground transition hover:border-accent/40"
        >
          View on GitHub
        </a>
      ) : null}
    </div>
  );
}
