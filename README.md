# mern-85

A MERN stack project that encompasses all projects under MERN-85 course.

## Structure

- `backend-server` - Express and MongoDB backend (TS Based/Modular Monolith)
- `server` - additional server-side code (JS Based/Monolith)
- `my-app` - React frontend (Vite)

## Setup

Clone the repo:

```bash
git clone https://github.com/5upro/mern-85.git
cd mern-85
```

Install dependencies in each folder:

```bash
cd backend-server && pnpm install
cd ../my-app && pnpm install
```

## Running

Start the backend:

```bash
cd backend-server
pnpm run dev
```

Start the frontend:

```bash
cd my-app
pnpm run dev
```

## Environment Variables

Create a `.env` file in `backend-server` with your MongoDB connection string and any required secrets. Refer `.env.example` for the environment variable names.
