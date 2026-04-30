import { NextResponse } from "next/server";

import { dbConnect } from "@/lib/mongoose";
import { Profile } from "@/models/Profile";

export const dynamic = "force-dynamic";

export async function GET() {
  await dbConnect();

  const profile = await Profile.findOne().sort({ updatedAt: -1 }).lean();

  return NextResponse.json({ profile });
}
