# mern-85

A MERN stack project that encompasses all projects under MERN-85 course.

## Structure

- `backend-server` - Express and MongoDB backend
- `server` - additional server-side code
- `my-app` - React frontend

## Setup

Clone the repo:

```bash
git clone https://github.com/5upro/mern-85.git
cd mern-85
```

Install dependencies in each folder:

```bash
cd backend-server && npm install
cd ../my-app && npm install
```

## Running

Start the backend:

```bash
cd backend-server
npm start
```

Start the frontend:

```bash
cd my-app
npm start
```

## Environment Variables

Create a `.env` file in `backend-server` with your MongoDB connection string and any required secrets. Refer `.env.example` for the environment variable names.
