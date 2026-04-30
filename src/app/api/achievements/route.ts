import { NextResponse } from "next/server";

import { dbConnect } from "@/lib/mongoose";
import { Achievement } from "@/models/Achievement";

export const dynamic = "force-dynamic";

export async function GET() {
  await dbConnect();

  const achievements = await Achievement.find()
    .sort({ order: 1, updatedAt: -1 })
    .lean();

  return NextResponse.json({ achievements });
}
