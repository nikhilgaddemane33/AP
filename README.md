# CarePulse Hospital — Appointment Management System

A clean, modern hospital appointment web application with separate **Patient** and **Admin** logins, role-based authorization, specialist directory, and appointment management.

## Credentials

- **Admin Login:**
  - **Username:** `admin12`
  - **Password:** `admin@123`
- **Demo Patient Login:**
  - **Email:** `tan@carepulse.com`
  - **Password:** `patient123`
  - *(Or register a new patient account via `/register`)*

## Run Locally

```bash
npm install
npm run dev
```

Open `http://localhost:5173`.

## Easy Deployment

This app builds to static files (`dist/`) with SPA routing configs included (`vercel.json` and `public/_redirects`):

- **Vercel:** Push to GitHub and import into Vercel (or run `npx vercel --prod`).
- **Netlify:** Run `npm run build` and drag-and-drop the `dist/` folder into Netlify Drop, or connect your Git repo (build command: `npm run build`, publish directory: `dist`).
- **Cloudflare Pages:** Build command `npm run build`, output directory `dist`.
