import Link from "next/link";

import { dbConnect } from "@/lib/mongoose";
import { Achievement } from "@/models/Achievement";
import { Profile } from "@/models/Profile";
import { Project } from "@/models/Project";
import { Skill } from "@/models/Skill";

export const dynamic = "force-dynamic";

export default async function Home() {
  await dbConnect();

  const [profile, featuredProjects, skills, achievements, projectCount] =
    await Promise.all([
      Profile.findOne().sort({ updatedAt: -1 }).lean(),
      Project.find().sort({ featured: -1, order: 1, updatedAt: -1 }).limit(3).lean(),
      Skill.find().sort({ order: 1, name: 1 }).limit(12).lean(),
      Achievement.find().sort({ order: 1, updatedAt: -1 }).limit(2).lean(),
      Project.countDocuments(),
    ]);

  const name = profile?.name || "Portfolio";
  const initials = name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="space-y-16">
      <section className="grid items-center gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-7">
          <div className="inline-flex items-center gap-3 rounded-full border border-[var(--line)] bg-white/70 px-4 py-2 text-sm text-[var(--muted)] shadow-sm">
            <span className="size-2 rounded-full bg-[var(--accent)]" />
            MongoDB-backed portfolio
          </div>

          <div className="space-y-5">
            <p className="eyebrow">{profile?.location || "Full-stack + ML"}</p>
            <h1 className="text-balance max-w-4xl text-5xl font-semibold leading-[0.98] tracking-tight sm:text-6xl lg:text-7xl">
              {profile ? profile.name : "Seed your profile and make it yours."}
            </h1>
            <p className="max-w-2xl text-lg leading-8 text-[var(--muted)] sm:text-xl">
              {profile
                ? profile.headline
                : "A clean frontend is ready for the data living in MongoDB."}
            </p>
            <p className="max-w-2xl text-base leading-7 text-[var(--muted)]">
              {profile?.bio ||
                "Run the seed script to populate your portfolio content, then the site will render it directly from your database."}
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link
              className="focus-ring rounded-full bg-[var(--foreground)] px-5 py-3 text-sm font-semibold text-white shadow-sm hover:-translate-y-0.5 hover:bg-[var(--accent-strong)]"
              href="/projects"
            >
              View projects
            </Link>
            <Link
              className="focus-ring rounded-full border border-[var(--line)] bg-white/70 px-5 py-3 text-sm font-semibold hover:-translate-y-0.5 hover:border-[var(--accent)]"
              href="/contact"
            >
              Start a conversation
            </Link>
          </div>

          {(profile?.social?.website ||
            profile?.social?.github ||
            profile?.social?.linkedin ||
            profile?.social?.twitter) && (
            <div className="flex flex-wrap gap-3 text-sm font-medium text-[var(--muted)]">
              {profile.social?.website && (
                <a className="hover:text-[var(--accent-strong)]" href={profile.social.website} target="_blank" rel="noreferrer">
                  Website
                </a>
              )}
              {profile.social?.github && (
                <a className="hover:text-[var(--accent-strong)]" href={profile.social.github} target="_blank" rel="noreferrer">
                  GitHub
                </a>
              )}
              {profile.social?.linkedin && (
                <a className="hover:text-[var(--accent-strong)]" href={profile.social.linkedin} target="_blank" rel="noreferrer">
                  LinkedIn
                </a>
              )}
              {profile.social?.twitter && (
                <a className="hover:text-[var(--accent-strong)]" href={profile.social.twitter} target="_blank" rel="noreferrer">
                  Twitter
                </a>
              )}
            </div>
          )}
        </div>

        <aside className="panel overflow-hidden rounded-[2rem]">
          <div className="border-b border-[var(--line)] bg-[var(--foreground)] px-5 py-4 text-white">
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs text-white/70">portfolio.db</span>
              <span className="rounded-full bg-white/12 px-3 py-1 text-xs">live</span>
            </div>
          </div>
          <div className="space-y-6 p-6">
            <div className="flex items-center gap-4">
              {profile?.avatarUrl ? (
                <div
                  aria-label={`${name} avatar`}
                  className="size-20 rounded-2xl bg-cover bg-center"
                  role="img"
                  style={{ backgroundImage: `url(${profile.avatarUrl})` }}
                />
              ) : (
                <div className="grid size-20 place-items-center rounded-2xl bg-[var(--accent)] text-2xl font-semibold text-white">
                  {initials}
                </div>
              )}
              <div>
                <p className="text-sm text-[var(--muted)]">Available for</p>
                <p className="text-xl font-semibold tracking-tight">
                  Product builds and ML systems
                </p>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div className="rounded-2xl bg-[var(--panel-soft)] p-4">
                <p className="text-2xl font-semibold">{projectCount}</p>
                <p className="mt-1 text-xs text-[var(--muted)]">Projects</p>
              </div>
              <div className="rounded-2xl bg-[#fff0eb] p-4">
                <p className="text-2xl font-semibold">{skills.length}</p>
                <p className="mt-1 text-xs text-[var(--muted)]">Skills</p>
              </div>
              <div className="rounded-2xl bg-[#eef2ff] p-4">
                <p className="text-2xl font-semibold">{achievements.length}</p>
                <p className="mt-1 text-xs text-[var(--muted)]">Wins</p>
              </div>
            </div>

            <div className="rounded-2xl border border-[var(--line)] bg-white p-4">
              <p className="eyebrow">Current stack</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {skills.length ? (
                  skills.slice(0, 8).map((skill) => (
                    <span
                      key={String(skill._id)}
                      className="rounded-full border border-[var(--line)] px-3 py-1 text-xs font-medium text-[var(--muted)]"
                    >
                      {skill.name}
                    </span>
                  ))
                ) : (
                  <span className="text-sm text-[var(--muted)]">
                    Skills appear here after seeding.
                  </span>
                )}
              </div>
            </div>
          </div>
        </aside>
      </section>

      <section className="grid gap-5 lg:grid-cols-3">
        {featuredProjects.length ? (
          featuredProjects.map((project, index) => (
            <article
              key={String(project._id)}
              className="panel group flex min-h-72 flex-col justify-between rounded-3xl p-6 hover:-translate-y-1"
            >
              <div>
                <div className="flex items-center justify-between gap-4">
                  <span className="font-mono text-xs text-[var(--muted)]">
                    0{index + 1}
                  </span>
                  {project.featured ? (
                    <span className="rounded-full bg-[var(--accent)] px-3 py-1 text-xs font-semibold text-white">
                      Featured
                    </span>
                  ) : null}
                </div>
                <h2 className="mt-8 text-2xl font-semibold tracking-tight">
                  {project.title}
                </h2>
                <p className="mt-3 text-sm leading-6 text-[var(--muted)]">
                  {project.description}
                </p>
              </div>

              <div className="mt-8 flex flex-wrap gap-2">
                {project.techStack?.slice(0, 4).map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full bg-[var(--panel-soft)] px-3 py-1 text-xs font-medium"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </article>
          ))
        ) : (
          <div className="panel rounded-3xl p-6 text-sm text-[var(--muted)] lg:col-span-3">
            Projects from MongoDB will appear here after you run the seed script.
          </div>
        )}
      </section>

      <section className="grid gap-5 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <p className="eyebrow">Why this works</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
            A better surface for the same backend.
          </h2>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-3xl border border-[var(--line)] bg-white/70 p-5">
            <p className="text-sm font-semibold">Dynamic content</p>
            <p className="mt-2 text-sm leading-6 text-[var(--muted)]">
              Profile, projects, skills, and achievements still come straight
              from MongoDB.
            </p>
          </div>
          <div className="rounded-3xl border border-[var(--line)] bg-white/70 p-5">
            <p className="text-sm font-semibold">Focused navigation</p>
            <p className="mt-2 text-sm leading-6 text-[var(--muted)]">
              The homepage now gives visitors a clear path into work, stack,
              wins, and contact.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
