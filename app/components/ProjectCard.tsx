type Project = {
  title: string;
  description: string;
  tech: string[];
  link?: string;
};

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="border border-zinc-200 dark:border-zinc-800 rounded-xl p-6 bg-white/60 dark:bg-zinc-900/40">
      <h3 className="text-lg font-semibold">{project.title}</h3>
      <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-300">{project.description}</p>

      <div className="mt-4 flex flex-wrap gap-2">
        {project.tech.map((t) => (
          <span key={t} className="text-xs px-2 py-1 bg-zinc-100 dark:bg-zinc-800 rounded">
            {t}
          </span>
        ))}
      </div>

      {project.link && (
        <a
          href={project.link}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block mt-4 text-sm text-indigo-600 dark:text-indigo-400 hover:underline"
        >
          View project →
        </a>
      )}
    </article>
  );
}
