# Quickstart: Academic Task Management

## Prerequisites

- Python 3.11+
- Node.js 20+
- MongoDB running locally or a MongoDB connection string

## Backend Setup

```powershell
cd backend
python -m venv .venv
.venv\Scripts\Activate.ps1
pip install -r requirements.txt
$env:MONGODB_URI = "mongodb://localhost:27017"
$env:MONGODB_DB = "taskcampus"
uvicorn src.main:app --reload
```

Expected backend URL: `http://localhost:8000`

## Frontend Setup

```powershell
cd frontend
npm install
npm run dev
```

Expected frontend URL: printed by the frontend development server.

## Verification Scenarios

1. Create a task with title, description, subject, due date, priority, and status.
2. Confirm the task appears in the full task list.
3. Filter tasks by status, priority, and subject.
4. Edit the task details.
5. Mark the task as completed.
6. Confirm dashboard totals update for total, pending, completed, and high-priority tasks.
7. Delete the task and confirm it disappears from the list and summary counts.

## API Smoke Checks

```powershell
Invoke-RestMethod -Method Get -Uri http://localhost:8000/tasks
Invoke-RestMethod -Method Get -Uri http://localhost:8000/tasks/summary
```
