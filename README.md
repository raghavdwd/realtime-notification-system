# Realtime Notification System

A full-stack realtime notification demo with:

- Express API
- BullMQ queue worker
- Socket.IO live updates
- React showcase UI

## Structure

- [backend](backend) — API, queue, worker, and Socket.IO server
- [frontend](frontend) — React app that displays live notifications

## Features

- Queue-based notification processing
- Live socket delivery to the browser
- Browser notifications and toast feedback
- Showcase-style UI for demos and social media screenshots

## Prerequisites

- Node.js 18+
- pnpm
- Redis
- MongoDB

## Backend setup

1. Copy the example env file:

   - [backend/.env.example](backend/.env.example)

2. Create [backend/.env](backend/.env) with your local values.
3. Install dependencies and run the backend from the backend folder:

   - `cd backend`
   - `pnpm install`
   - `pnpm dev`

## Frontend setup

1. Install dependencies and run the frontend from the frontend folder:

   - `cd frontend`
   - `pnpm install`
   - `pnpm dev`

## Notes

- Frontend runs on `http://localhost:5173`
- Backend runs on `http://localhost:3000`
- Socket origin is controlled by `CORS_ORIGIN` in [backend/.env.example](backend/.env.example)
