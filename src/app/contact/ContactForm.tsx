"use client";

import { useState, type FormEvent } from "react";

type Status =
  | { state: "idle" }
  | { state: "loading" }
  | { state: "success" }
  | { state: "error"; message: string };

const fieldClass =
  "w-full rounded-2xl border border-[var(--line)] bg-white/75 px-4 py-3 text-sm text-foreground placeholder:text-[var(--muted)]/65";

export default function ContactForm() {
  const [status, setStatus] = useState<Status>({ state: "idle" });

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus({ state: "loading" });

    const form = new FormData(e.currentTarget);
    const payload = {
      name: String(form.get("name") || ""),
      email: String(form.get("email") || ""),
      message: String(form.get("message") || ""),
    };

    const res = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    if (!res.ok) {
      const data = (await res.json().catch(() => null)) as
        | { error?: string }
        | null;
      setStatus({
        state: "error",
        message: data?.error || "Something went wrong",
      });
      return;
    }

    e.currentTarget.reset();
    setStatus({ state: "success" });
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5">
      <div>
        <label className="text-sm font-semibold" htmlFor="name">
          Name
        </label>
        <input
          id="name"
          name="name"
          required
          className={`mt-2 ${fieldClass}`}
          placeholder="Your name"
        />
      </div>

      <div>
        <label className="text-sm font-semibold" htmlFor="email">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          className={`mt-2 ${fieldClass}`}
          placeholder="you@example.com"
        />
      </div>

      <div>
        <label className="text-sm font-semibold" htmlFor="message">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={7}
          className={`mt-2 resize-none ${fieldClass}`}
          placeholder="What would you like to build together?"
        />
      </div>

      <button
        type="submit"
        disabled={status.state === "loading"}
        className="focus-ring w-full rounded-full bg-[var(--foreground)] px-5 py-3 text-sm font-semibold text-white shadow-sm hover:-translate-y-0.5 hover:bg-[var(--accent-strong)] disabled:translate-y-0 disabled:opacity-60"
      >
        {status.state === "loading" ? "Sending..." : "Send message"}
      </button>

      {status.state === "success" ? (
        <p className="rounded-2xl bg-[var(--panel-soft)] px-4 py-3 text-sm font-medium text-[var(--accent-strong)]">
          Message sent. Thank you!
        </p>
      ) : null}

      {status.state === "error" ? (
        <p className="rounded-2xl bg-[#fff0eb] px-4 py-3 text-sm font-medium text-[var(--accent-warm)]">
          {status.message}
        </p>
      ) : null}
    </form>
  );
}
