# Deployment Guide

## Backend (Render)

- **Build Command:** `npm install && npx prisma generate && nest build`
- **Start Command:** `npx prisma migrate deploy && node dist/main.js`
- **Environment Variables:** `DATABASE_URL`, `JWT_SECRET`, `PORT=3000`.
- **CORS Fix:** Updated `main.ts` to allow the Vercel frontend URL.

## Frontend (Vercel)

- **Build Command:** `npm run build`
- **Output Directory:** `dist`
- **Environment Variables:** `VITE_API_URL` pointing to the live Render backend.
- **SPA Routing:** Added `vercel.json` to handle React Router deep links (rewrites to index.html).
