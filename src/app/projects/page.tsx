import { dbConnect } from "@/lib/mongoose";
import { Project } from "@/models/Project";

export const dynamic = "force-dynamic";

export default async function ProjectsPage() {
  await dbConnect();

  const projects = await Project.find()
    .sort({ featured: -1, order: 1, updatedAt: -1 })
    .lean();

  return (
    <div className="space-y-8">
      <header className="grid gap-4 border-b border-[var(--line)] pb-8 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <p className="eyebrow">Selected work</p>
          <h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">
            Projects
          </h1>
        </div>
        <p className="max-w-2xl text-base leading-7 text-[var(--muted)] lg:pt-9">
          Case studies and builds pulled directly from MongoDB, ordered by what
          should be seen first.
        </p>
      </header>

      {projects.length === 0 ? (
        <div className="panel rounded-3xl p-6 text-sm text-[var(--muted)]">
          No projects yet. Run the seed script to populate your database.
        </div>
      ) : (
        <div className="grid gap-5 md:grid-cols-2">
          {projects.map((p, index) => (
            <article
              key={String(p._id)}
              className={`panel group rounded-3xl p-6 hover:-translate-y-1 ${
                p.featured ? "md:col-span-2" : ""
              }`}
            >
              <div className="flex h-full flex-col justify-between gap-8">
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <span className="font-mono text-xs text-[var(--muted)]">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    {p.featured && (
                      <span className="rounded-full bg-[var(--accent)] px-3 py-1 text-xs font-semibold text-white">
                        Featured
                      </span>
                    )}
                  </div>
                  <h2 className="mt-6 text-2xl font-semibold tracking-tight">
                    {p.title}
                  </h2>
                  <p className="mt-3 max-w-2xl text-sm leading-6 text-[var(--muted)]">
                    {p.description}
                  </p>
                </div>

                <div>
                  {p.techStack?.length ? (
                    <div className="flex flex-wrap gap-2">
                      {p.techStack.map((t) => (
                        <span
                          key={t}
                          className="rounded-full bg-[var(--panel-soft)] px-3 py-1 text-xs font-medium text-[var(--muted)]"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  ) : null}

                  {(p.repoUrl || p.liveUrl) && (
                    <div className="mt-5 flex flex-wrap gap-3 text-sm font-semibold">
                      {p.liveUrl && (
                        <a
                          className="rounded-full border border-[var(--line)] px-4 py-2 hover:border-[var(--accent)] hover:text-[var(--accent-strong)]"
                          href={p.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                        >
                          Live site
                        </a>
                      )}
                      {p.repoUrl && (
                        <a
                          className="rounded-full border border-[var(--line)] px-4 py-2 hover:border-[var(--accent)] hover:text-[var(--accent-strong)]"
                          href={p.repoUrl}
                          target="_blank"
                          rel="noreferrer"
                        >
                          Repository
                        </a>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
