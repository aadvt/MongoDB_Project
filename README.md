# Full‑Stack Portfolio (Next.js + MongoDB)

A simple portfolio built with Next.js (App Router) using serverless API routes under `src/app/api/*` and MongoDB Atlas via Mongoose.

## Features

Pages:
- Home
- Projects
- Skills
- Achievements
- Contact

API routes:
- `GET /api/profile`
- `GET /api/projects`
- `GET /api/skills`
- `GET /api/achievements`
- `POST /api/contact`

MongoDB collections (Mongoose models):
- Profile
- Project
- Skill
- Achievement
- ContactMessage

## Run locally

1) Install dependencies

```bash
npm install
```

2) Create `.env.local`

Copy `.env.example` to `.env.local` and set your MongoDB Atlas connection string:

```bash
# Windows PowerShell
Copy-Item .env.example .env.local
```

Then edit `.env.local`:

```ini
MONGODB_URI=mongodb+srv://...
# optional
MONGODB_DB=portfolio
```

3) Seed the database

```bash
npm run seed
```

4) Start the dev server

```bash
npm run dev
```

Open http://localhost:3000

## Deploy to Vercel

1) Push this repo to GitHub.
2) In Vercel, import the repository.
3) In **Project → Settings → Environment Variables**, add:
- `MONGODB_URI`
- (optional) `MONGODB_DB`
4) Deploy.

After the first deploy, run the seed script locally against the same Atlas database (or seed a separate database for production).

## Notes

- The UI reads from MongoDB at runtime (no hardcoded portfolio data).
- Contact form submissions are stored in the `ContactMessage` collection.
