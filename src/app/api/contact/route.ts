import { NextResponse } from "next/server";

import { dbConnect } from "@/lib/mongoose";
import { ContactMessage } from "@/models/ContactMessage";

export const dynamic = "force-dynamic";

function isValidEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export async function POST(req: Request) {
  const body = (await req.json().catch(() => null)) as
    | {
        name?: unknown;
        email?: unknown;
        message?: unknown;
      }
    | null;

  const name = typeof body?.name === "string" ? body.name.trim() : "";
  const email = typeof body?.email === "string" ? body.email.trim() : "";
  const message = typeof body?.message === "string" ? body.message.trim() : "";

  if (!name || name.length > 100) {
    return NextResponse.json(
      { error: "Name is required" },
      { status: 400 },
    );
  }

  if (!email || email.length > 200 || !isValidEmail(email)) {
    return NextResponse.json(
      { error: "Valid email is required" },
      { status: 400 },
    );
  }

  if (!message || message.length > 2000) {
    return NextResponse.json(
      { error: "Message is required" },
      { status: 400 },
    );
  }

  await dbConnect();

  await ContactMessage.create({ name, email, message });

  return NextResponse.json({ ok: true });
}
