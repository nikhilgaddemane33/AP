# CarePulse Hospital — Appointment Management System

A clean, modern hospital appointment web application with separate **Patient** and **Admin** logins, role-based authorization, specialist directory, and appointment management.

## Stack

React + Vite frontend, Express API (`/api`), MongoDB database.

## Environment variables

`MONGODB_URI`, `JWT_SECRET`, `ADMIN_USERNAME`, `ADMIN_PASSWORD` (see `.env.example`).

Demo patient: `tan@carepulse.com` / `patient123`

## Run locally

```bash
npm install
cp .env.example .env   # then fill it in
npm run server         # terminal 1
npm run dev            # terminal 2
```

## Deploy

Import the repo into Vercel, add the four environment variables, and deploy.
