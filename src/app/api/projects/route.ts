import { NextResponse } from "next/server";

import { dbConnect } from "@/lib/mongoose";
import { Project } from "@/models/Project";

export const dynamic = "force-dynamic";

export async function GET() {
  await dbConnect();

  const projects = await Project.find()
    .sort({ featured: -1, order: 1, updatedAt: -1 })
    .lean();

  return NextResponse.json({ projects });
}
