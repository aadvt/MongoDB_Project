import { NextResponse } from "next/server";

import { dbConnect } from "@/lib/mongoose";
import { Skill } from "@/models/Skill";

export const dynamic = "force-dynamic";

export async function GET() {
  await dbConnect();

  const skills = await Skill.find().sort({ order: 1, name: 1 }).lean();

  return NextResponse.json({ skills });
}
