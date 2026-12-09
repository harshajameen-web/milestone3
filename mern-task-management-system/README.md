# Task Management System (Full Stack)

Node.js + Express + MongoDB REST API (`backend/`) with a React (Vite) frontend (`frontend/`).

```
task-management-system/
├── backend/    Express API, Mongoose model, validation, error handling, Postman collection
└── frontend/   React UI: list, search, filters, sort, pagination, create/edit/delete
```

## Run locally

**1. Backend**
```bash
cd backend
npm install
cp .env.example .env      # set MONGO_URI (MongoDB Atlas)
npm run dev               # http://localhost:5000
```

**2. Frontend** (new terminal)
```bash
cd frontend
npm install
npm run dev               # http://localhost:5173
```
In development Vite proxies `/api` to `http://localhost:5000`, so no extra config is needed.

## Deploy
- **Backend (Render):** root directory `backend`, build `npm install`, start `npm start`. Env vars: `MONGODB_URI`, `CLIENT_URL` (your frontend URL).
- **Frontend (Netlify/Vercel/Render static):** root directory `frontend`, build `npm run build`, publish `dist`. Env var: `VITE_API_URL` = your backend URL (no trailing slash).

See `backend/README.md` for API endpoints and the AI usage note.
