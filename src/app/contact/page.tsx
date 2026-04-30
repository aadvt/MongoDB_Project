import { dbConnect } from "@/lib/mongoose";
import { Profile } from "@/models/Profile";

import ContactForm from "./ContactForm";

export const dynamic = "force-dynamic";

export default async function ContactPage() {
  await dbConnect();
  const profile = await Profile.findOne().sort({ updatedAt: -1 }).lean();

  return (
    <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
      <section className="space-y-6">
        <div>
          <p className="eyebrow">Contact</p>
          <h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">
            Let&apos;s build something useful.
          </h1>
          <p className="mt-5 max-w-xl text-base leading-7 text-[var(--muted)]">
            Send a message and it will be stored in MongoDB through the existing
            API route.
          </p>
        </div>

        {profile?.email ? (
          <div className="panel rounded-3xl p-6">
            <p className="text-sm text-[var(--muted)]">Prefer email?</p>
            <a
              className="mt-2 block break-all text-lg font-semibold hover:text-[var(--accent-strong)]"
              href={`mailto:${profile.email}`}
            >
              {profile.email}
            </a>
          </div>
        ) : null}

        <div className="rounded-3xl border border-[var(--line)] bg-[var(--foreground)] p-6 text-white shadow-xl">
          <p className="font-mono text-xs text-white/60">POST /api/contact</p>
          <p className="mt-4 text-2xl font-semibold tracking-tight">
            Messages stay connected to the backend.
          </p>
          <p className="mt-3 text-sm leading-6 text-white/70">
            The frontend got a glow-up, but the MongoDB write path remains the
            same.
          </p>
        </div>
      </section>

      <section className="panel rounded-[2rem] p-6 sm:p-8">
        <ContactForm />
      </section>
    </div>
  );
}
