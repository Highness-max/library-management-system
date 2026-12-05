# 📚 PLP Library Management System

A production-grade, full-stack Library Management System built to support **UN SDG 4: Quality Education** by making educational resources easily accessible.

## 🚀 Live Deployment

- **Frontend (Vercel):** [Insert Vercel URL Here]
- **Backend API (Render):** [Insert Render URL Here]

## ✨ Features

- **Catalog Browsing:** Search, filter by genre, and sort books.
- **Authentication:** Secure JWT login/registration with Role-Based Access Control (Patron vs. Librarian).
- **Reading List:** Persistent local reading list with Context API.
- **Borrow Tracking:** Patrons can request books; Librarians can approve and track due dates.
- **Space Booking:** Conflict-checked study space reservations.
- **Admin Dashboard:** Full CRUD for books, managing borrow requests, and viewing bookings.
- **Advanced Feature (Book Reviews):** Users can leave star ratings and comments on books.

## 🛠️ Tech Stack

- **Frontend:** React (Vite), Tailwind CSS, React Router, Context API, Axios.
- **Backend:** NestJS, TypeScript, Passport (JWT), Jest, Supertest.
- **Database:** PostgreSQL (Neon), Prisma ORM.

## 💻 Local Setup

1. Clone the repo: `git clone https://github.com/Highness-max/library-management-system.git`
2. **Backend:** `cd api && npm install`, add `.env` (with `DATABASE_URL` and `JWT_SECRET`), run `npx prisma migrate dev`, `npx prisma db seed`, `npm run start:dev`.
3. **Frontend:** `cd client && npm install`, add `.env` (`VITE_API_URL=http://localhost:3000/api`), run `npm run dev`.

## 📸 Screenshots

_(Add screenshots of your Home page, Admin Dashboard, and Reviews section here)_
