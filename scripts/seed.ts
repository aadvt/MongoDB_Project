import fs from "node:fs";
import path from "node:path";

function loadEnvFromDotEnvLocal() {
  const envPath = path.join(process.cwd(), ".env.local");
  if (!fs.existsSync(envPath)) return;

  const raw = fs.readFileSync(envPath, "utf8");
  for (const line of raw.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;

    const eq = trimmed.indexOf("=");
    if (eq === -1) continue;

    const key = trimmed.slice(0, eq).trim();
    let value = trimmed.slice(eq + 1).trim();

    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }

    if (!(key in process.env)) {
      process.env[key] = value;
    }
  }
}

loadEnvFromDotEnvLocal();

import { dbConnect } from "../src/lib/mongoose";
import { Achievement } from "../src/models/Achievement";
import { ContactMessage } from "../src/models/ContactMessage";
import { Profile } from "../src/models/Profile";
import { Project } from "../src/models/Project";
import { Skill } from "../src/models/Skill";

async function main() {
  if (!process.env.MONGODB_URI) {
    throw new Error(
      "MONGODB_URI is not set. Put it in .env.local or set it in your shell before running the seed script.",
    );
  }

  await dbConnect();

  await Promise.all([
    Profile.deleteMany({}),
    Project.deleteMany({}),
    Skill.deleteMany({}),
    Achievement.deleteMany({}),
    ContactMessage.deleteMany({}),
  ]);

  await Profile.create({
    name: "Advaith Shajeendran",
    headline: "Full‑stack + ML developer",
    bio: "I build practical full‑stack apps and ML systems with clean UX and reliable APIs.",
    social: {
      github: "https://github.com/aadvt",
      linkedin: "https://linkedin.com/in/aadvt",
    },
  });

  await Project.insertMany([
    {
      title: "ML IPO Risk Profiling",
      description: "IPO risk profiling using explainable ML and a web dashboard.",
      techStack: ["XGBoost", "FastAPI", "React"],
      featured: true,
      order: 1,
    },
    {
      title: "AICTE Tracker",
      description: "A tracker application with a FastAPI backend and Next.js frontend.",
      techStack: ["FastAPI", "Next.js"],
      featured: true,
      order: 2,
    },
    {
      title: "Ashram Management System",
      description: "A management system built with Flask and containerized with Docker.",
      techStack: ["Flask", "Docker"],
      featured: false,
      order: 3,
    },
  ]);

  await Skill.insertMany([
    { name: "Python", category: "Languages", order: 1 },
    { name: "C++", category: "Languages", order: 2 },
    { name: "Java", category: "Languages", order: 3 },
    { name: "JavaScript", category: "Languages", order: 4 },
    { name: "TypeScript", category: "Languages", order: 5 },

    { name: "XGBoost", category: "ML", order: 1 },
    { name: "SHAP", category: "ML", order: 2 },
    { name: "scikit-learn", category: "ML", order: 3 },

    { name: "FastAPI", category: "Backend", order: 1 },
    { name: "Flask", category: "Backend", order: 2 },
    { name: "Node.js", category: "Backend", order: 3 },

    { name: "React", category: "Frontend", order: 1 },
    { name: "Next.js", category: "Frontend", order: 2 },

    { name: "MongoDB", category: "Databases", order: 1 },
    { name: "PostgreSQL", category: "Databases", order: 2 },
  ]);

  await Achievement.insertMany([
    {
      title: "Protothon 2026 Runner-Up",
      date: "2026",
      order: 1,
    },
    {
      title: "Skill Sangam 2025 Winner",
      date: "2025",
      order: 2,
    },
  ]);

  // ContactMessage intentionally starts empty.

  // eslint-disable-next-line no-console
  console.log("Seed complete ✅");
  process.exit(0);
}

main().catch((err) => {
  // eslint-disable-next-line no-console
  console.error(err);
  process.exit(1);
});
