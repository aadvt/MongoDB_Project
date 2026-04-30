import { dbConnect } from "@/lib/mongoose";
import { Skill } from "@/models/Skill";

export const dynamic = "force-dynamic";

export default async function SkillsPage() {
  await dbConnect();

  const skills = await Skill.find().sort({ order: 1, name: 1 }).lean();

  const grouped = new Map<string, typeof skills>();
  for (const skill of skills) {
    const key = skill.category?.trim() || "Other";
    grouped.set(key, [...(grouped.get(key) ?? []), skill]);
  }

  const categories = [...grouped.keys()].sort((a, b) => a.localeCompare(b));

  return (
    <div className="space-y-8">
      <header className="grid gap-4 border-b border-[var(--line)] pb-8 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <p className="eyebrow">Toolbox</p>
          <h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">
            Skills
          </h1>
        </div>
        <p className="max-w-2xl text-base leading-7 text-[var(--muted)] lg:pt-9">
          The stack is grouped from MongoDB categories, so the presentation can
          evolve without hardcoding the content.
        </p>
      </header>

      {skills.length === 0 ? (
        <div className="panel rounded-3xl p-6 text-sm text-[var(--muted)]">
          No skills yet. Run the seed script to populate your database.
        </div>
      ) : (
        <div className="grid gap-5 md:grid-cols-2">
          {categories.map((category) => (
            <section key={category} className="panel rounded-3xl p-6">
              <div className="flex items-center justify-between gap-4">
                <h2 className="text-xl font-semibold tracking-tight">
                  {category}
                </h2>
                <span className="rounded-full bg-[var(--panel-soft)] px-3 py-1 text-xs font-semibold text-[var(--accent-strong)]">
                  {grouped.get(category)!.length}
                </span>
              </div>
              <div className="mt-5 flex flex-wrap gap-2">
                {grouped.get(category)!.map((s) => (
                  <span
                    key={String(s._id)}
                    className="rounded-full border border-[var(--line)] bg-white/70 px-3 py-2 text-sm font-medium text-[var(--muted)]"
                    title={s.level || undefined}
                  >
                    {s.name}
                    {s.level ? ` / ${s.level}` : ""}
                  </span>
                ))}
              </div>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}
