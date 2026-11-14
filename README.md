# Profile App

A small web app where people create an account, sign in, and keep their own information (name, phone, city, about) up to date.

- **Framework:** Next.js (App Router, server actions)
- **Database:** Postgres — built for the free Neon tier, works with any Postgres
- **Auth:** email + password (bcrypt), sessions stored in the database in an httpOnly cookie

Tables (`users`, `sessions`) are created automatically on first request, so there is no migration step.

## Deploy on Vercel (free)

1. Go to <https://vercel.com/new>, import this GitHub repository, and click **Deploy**.
2. In the new project open **Storage → Create Database → Neon (Serverless Postgres)**, choose the **Free** plan, and connect it to the project. This sets `DATABASE_URL` for you.
3. Open **Deployments → ⋯ → Redeploy** so the app picks up the new variable.

## Run locally

```bash
cp .env.example .env.local   # then put your Postgres URL in it
npm install
npm run dev
```
