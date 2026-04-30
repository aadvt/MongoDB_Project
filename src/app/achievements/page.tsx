import { dbConnect } from "@/lib/mongoose";
import { Achievement } from "@/models/Achievement";

export const dynamic = "force-dynamic";

export default async function AchievementsPage() {
  await dbConnect();

  const achievements = await Achievement.find()
    .sort({ order: 1, updatedAt: -1 })
    .lean();

  return (
    <div className="space-y-8">
      <header className="grid gap-4 border-b border-[var(--line)] pb-8 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <p className="eyebrow">Signals</p>
          <h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">
            Achievements
          </h1>
        </div>
        <p className="max-w-2xl text-base leading-7 text-[var(--muted)] lg:pt-9">
          Certifications, wins, and milestones kept in MongoDB and rendered as a
          clean timeline.
        </p>
      </header>

      {achievements.length === 0 ? (
        <div className="panel rounded-3xl p-6 text-sm text-[var(--muted)]">
          No achievements yet. Run the seed script to populate your database.
        </div>
      ) : (
        <div className="relative space-y-5 before:absolute before:left-5 before:top-2 before:h-[calc(100%-1rem)] before:w-px before:bg-[var(--line)]">
          {achievements.map((achievement) => (
            <article
              key={String(achievement._id)}
              className="panel relative ml-11 rounded-3xl p-6"
            >
              <span className="absolute -left-[2.25rem] top-7 size-4 rounded-full border-4 border-[var(--background)] bg-[var(--accent)]" />
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <h2 className="text-xl font-semibold tracking-tight">
                  {achievement.title}
                </h2>
                {achievement.date ? (
                  <span className="w-fit rounded-full bg-[#fff0eb] px-3 py-1 text-xs font-semibold text-[var(--accent-warm)]">
                    {achievement.date}
                  </span>
                ) : null}
              </div>

              {achievement.description ? (
                <p className="mt-3 text-sm leading-6 text-[var(--muted)]">
                  {achievement.description}
                </p>
              ) : null}

              {achievement.link ? (
                <div className="mt-5">
                  <a
                    className="rounded-full border border-[var(--line)] px-4 py-2 text-sm font-semibold hover:border-[var(--accent)] hover:text-[var(--accent-strong)]"
                    href={achievement.link}
                    target="_blank"
                    rel="noreferrer"
                  >
                    View proof
                  </a>
                </div>
              ) : null}
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
