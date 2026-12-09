# Task Management System (REST API)

A backend REST API to create, view, update, delete, search, filter and sort tasks, built with **Node.js, Express.js and MongoDB (Mongoose)**.

**Live API:** `https://your-app.onrender.com` _(replace after deployment)_
**GitHub:** `https://github.com/<your-username>/task-management-system`

## Features
- CRUD operations for tasks
- Input validation + central error handling with proper HTTP status codes
- Filter by status / priority / category
- Search by title, sort by creation date or due date
- Task summary (total, pending, in-progress, completed)
- **Bonus:** pagination, task categories, overdue tasks

## Tech Stack
Node.js, Express.js, MongoDB Atlas, Mongoose, dotenv, Nodemon, Postman, Git/GitHub

## Folder Structure
```
task-management-system/
├── config/db.js
├── models/taskModel.js
├── controllers/taskController.js
├── routes/taskRoutes.js
├── middleware/
│   ├── errorMiddleware.js
│   └── validateMiddleware.js
├── postman/Task-Management-API.postman_collection.json
├── server.js
├── .env.example
└── package.json
```

## Setup
```bash
git clone https://github.com/<your-username>/task-management-system.git
cd task-management-system
npm install
cp .env.example .env     # then fill in your values
npm run dev              # development (nodemon)
npm start                # production
```

## Environment Variables
| Variable | Description |
|---|---|
| `PORT` | Server port (default 5000) |
| `MONGODB_URI` | MongoDB connection string (local or Atlas) |
| `CLIENT_URL` | Frontend URL allowed by CORS (default `*`) |

## API Endpoints
| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/` | Check server status |
| POST | `/api/tasks` | Create a task |
| GET | `/api/tasks` | Get all tasks |
| GET | `/api/tasks/:id` | Get a task |
| PATCH | `/api/tasks/:id` | Update a task |
| DELETE | `/api/tasks/:id` | Delete a task |
| GET | `/api/tasks/stats` | Task summary |

### Query parameters for `GET /api/tasks`
| Param | Example | Notes |
|---|---|---|
| `status` | `?status=Pending` | Pending, In Progress, Completed |
| `priority` | `?priority=High` | Low, Medium, High |
| `category` | `?category=Study` | Personal, Work, Study, Other |
| `search` | `?search=assignment` | Case-insensitive title search |
| `sort` | `?sort=latest` | latest, oldest, dueDate, -dueDate |
| `overdue` | `?overdue=true` | Past due and not completed |
| `page`, `limit` | `?page=2&limit=5` | Pagination (limit max 100) |

### Sample request body
```json
{
  "title": "Complete Node.js Assignment",
  "description": "Build a REST API using Express",
  "priority": "High",
  "status": "Pending",
  "dueDate": "2026-12-10"
}
```

### Status codes
`200` OK · `201` Created · `400` Bad request / validation error / invalid ID · `404` Not found · `500` Server error

## Testing
Import `postman/Task-Management-API.postman_collection.json` into Postman. Set the `baseUrl` variable (local or live URL) and `taskId` after creating a task.

## Deployment
1. Create a free cluster on MongoDB Atlas and allow network access (0.0.0.0/0 for Render).
2. Push the repo to GitHub.
3. On Render: New → Web Service → connect repo. Build: `npm install`, Start: `npm start`.
4. Add `MONGODB_URI` in Render's Environment settings.

## AI Usage Note
AI (Claude) was used to help generate the project scaffold, validation logic and README. I reviewed and understood all code and can explain it.
