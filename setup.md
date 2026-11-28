# ClientFlow — Local Setup Guide

Step-by-step instructions to run ClientFlow on your local machine.

---

## Prerequisites

Before you begin, make sure you have:

| Requirement | Version | Link |
|---|---|---|
| **Node.js** | v18 or higher | [nodejs.org](https://nodejs.org/) |
| **npm** | v9+ (bundled with Node.js) | — |
| **Git** | Any recent version | [git-scm.com](https://git-scm.com/) |
| **Supabase account** | Free tier is fine | [supabase.com](https://supabase.com/) |

Verify your installations:

```bash
node --version    # should print v18.x.x or higher
npm --version     # should print 9.x.x or higher
git --version
```

---

## Step 1 — Clone and Install Dependencies

```bash
# Clone the repository
git clone <your-repo-url>
cd ClientFlow

# Install dependencies for each service
cd backend && npm install && cd ..
cd mcp-server && npm install && cd ..
cd frontend && npm install && cd ..
```

This installs all packages for the backend API, MCP server, and React frontend.

---

## Step 2 — Create a Supabase Project

1. Go to [supabase.com](https://supabase.com/) and sign in (or create a free account)
2. Click **New Project**
3. Fill in:
   - **Name**: `clientflow` (or anything you like)
   - **Database password**: save this somewhere safe
   - **Region**: pick the closest to you
4. Click **Create new project** and wait ~2 minutes

---

## Step 3 — Run `schema.sql` in Supabase SQL Editor

1. In your Supabase dashboard, go to **SQL Editor** (left sidebar)
2. Click **New query**
3. Open `database/schema.sql` from this project
4. Copy all contents and paste into the SQL editor
5. Click **Run** (or press Ctrl+Enter)

You should see: `Success. No rows returned`

This creates the `users`, `projects`, `milestones`, and `tasks` tables.

---

## Step 4 — Run `seed.sql` in Supabase SQL Editor

1. In SQL Editor, open a **New query**
2. Open `database/seed.sql` from this project
3. Copy all contents and paste into the SQL editor
4. Click **Run**

This inserts:
- Demo user: `demo@clientflow.app` / `demo123`
- 3 sample projects with milestones and tasks

---

## Step 5 — Create `.env` Files

### Backend (`backend/.env`)

Copy the example file:
```bash
cp backend/.env.example backend/.env
```

Then edit `backend/.env`:

```env
PORT=3001
SUPABASE_URL=https://your-project-id.supabase.co
SUPABASE_SERVICE_KEY=your-service-role-key-here
JWT_SECRET=any-long-random-string-you-choose
FRONTEND_URL=http://localhost:5173
```

**Where to find the values:**
- In Supabase → **Project Settings → API**
- `SUPABASE_URL` = "Project URL"
- `SUPABASE_SERVICE_KEY` = "service_role" key (⚠️ not the anon key!)

### MCP Server (`mcp-server/.env`)

```bash
cp mcp-server/.env.example mcp-server/.env
```

Edit `mcp-server/.env`:

```env
PORT=3002
SUPABASE_URL=https://your-project-id.supabase.co
SUPABASE_SERVICE_KEY=your-service-role-key-here
```

*(Same Supabase credentials as the backend)*

### Frontend (`frontend/.env`)

```bash
# Create the file manually (no .env.example for frontend)
echo VITE_API_URL=http://localhost:3001/api > frontend/.env
```

---

## Step 6 — Start All Services

### Option A: One script (Windows)

```powershell
.\start-dev.ps1
```

This opens 3 separate PowerShell windows for each service.

### Option B: Manually in separate terminals

**Terminal 1 — Backend:**
```bash
cd backend
npm run dev
```

**Terminal 2 — MCP Server:**
```bash
cd mcp-server
npm run dev
```

**Terminal 3 — Frontend:**
```bash
cd frontend
npm run dev
```

---

## Step 7 — Test the Application

Open your browser and go to:

| Service | URL |
|---|---|
| **Frontend** | http://localhost:5173 |
| **Backend health check** | http://localhost:3001/health |
| **MCP Server** | http://localhost:3002/mcp |

Log in with:
- **Email**: `demo@clientflow.app`
- **Password**: `demo123`

You should see the dashboard with 3 sample projects.

---

## Common Issues

**`Error: Cannot find module`** — Run `npm install` in the failing service's directory.

**`Invalid JWT`** — Make sure `JWT_SECRET` is set in `backend/.env`.

**`connection refused` on Supabase** — Double-check `SUPABASE_URL` and `SUPABASE_SERVICE_KEY` are correct and from the right project.

**Port already in use** — Another process is on that port. Find and kill it, or change the `PORT` env var.

---

For deployment instructions, see the [README.md](./README.md#deployment).
