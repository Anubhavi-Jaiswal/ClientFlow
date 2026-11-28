# ClientFlow 🚀

> **SaaS Project Delivery Platform** — Manage projects, track milestones, and share progress with clients. Powered by an MCP server for AI-native project management via Claude.

---

## Table of Contents

- [Overview](#overview)
- [Tech Stack](#tech-stack)
- [Architecture](#architecture)
- [Local Development Setup](#local-development-setup)
- [Environment Variables](#environment-variables)
- [Database Setup](#database-setup)
- [Deployment](#deployment)

---

## Overview

ClientFlow is a modern SaaS platform that lets freelancers and agencies:

- 📁 **Create and manage projects** with client-specific detail pages
- 🏁 **Track milestones and tasks** with priority and status management
- 🔗 **Share public client portals** — read-only project views with no login required
- 🤖 **Control everything via Claude AI** using the built-in MCP (Model Context Protocol) server

---

## Tech Stack

| Layer | Technology |
|---|---|
| **Frontend** | React 18, TypeScript, Vite, Tailwind CSS, React Router v6 |
| **Backend** | Node.js, Express, TypeScript, JWT auth, bcryptjs |
| **MCP Server** | Node.js, TypeScript, `@modelcontextprotocol/sdk` |
| **Database** | Supabase (PostgreSQL) |
| **Hosting** | Vercel (frontend), Render (backend + MCP) |

---

## Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                        CLIENT LAYER                         │
│                                                             │
│   ┌─────────────────┐          ┌─────────────────────┐     │
│   │  React Frontend  │          │   Claude AI / MCP   │     │
│   │  (Vercel)        │          │   Client            │     │
│   └────────┬────────┘          └──────────┬──────────┘     │
└────────────┼──────────────────────────────┼────────────────┘
             │ HTTPS REST                   │ Streamable HTTP
             │                              │
┌────────────┼──────────────────────────────┼────────────────┐
│            │       SERVER LAYER           │                 │
│   ┌────────▼────────┐          ┌──────────▼──────────┐     │
│   │  Express Backend│          │    MCP Server       │     │
│   │  (Render)       │          │    (Render)         │     │
│   │  Port 3001      │          │    Port 3002        │     │
│   └────────┬────────┘          └──────────┬──────────┘     │
└────────────┼──────────────────────────────┼────────────────┘
             │ Supabase JS SDK              │ Supabase JS SDK
             │                              │
┌────────────┼──────────────────────────────┼────────────────┐
│            │       DATA LAYER             │                 │
│   ┌────────▼──────────────────────────────▼──────────┐     │
│   │               Supabase (PostgreSQL)               │     │
│   │   users | projects | milestones | tasks           │     │
│   └───────────────────────────────────────────────────┘     │
└─────────────────────────────────────────────────────────────┘
```

---

## Local Development Setup

### Prerequisites

- **Node.js** v18 or higher — [Download](https://nodejs.org/)
- **npm** v9 or higher (included with Node.js)
- **Supabase account** — [Sign up free](https://supabase.com/)
- **Git**

### Quick Start (Windows)

```powershell
# 1. Clone the repository
git clone <your-repo-url>
cd ClientFlow

# 2. Install dependencies for all services
cd backend && npm install && cd ..
cd mcp-server && npm install && cd ..
cd frontend && npm install && cd ..

# 3. Set up environment files (see Environment Variables section)

# 4. Start all services at once
.\start-dev.ps1
```

After startup, open:
- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:3001
- **MCP Server**: http://localhost:3002/mcp

### Manual Start (per service)

```bash
# Terminal 1 — Backend
cd backend
npm run dev

# Terminal 2 — MCP Server
cd mcp-server
npm run dev

# Terminal 3 — Frontend
cd frontend
npm run dev
```

---

## Environment Variables

### Backend (`backend/.env`)

```env
PORT=3001
SUPABASE_URL=https://your-project-id.supabase.co
SUPABASE_SERVICE_KEY=your-supabase-service-role-key
JWT_SECRET=your-super-secret-jwt-key-change-this
FRONTEND_URL=http://localhost:5173
```

| Variable | Description |
|---|---|
| `PORT` | Port the Express server listens on (default: 3001) |
| `SUPABASE_URL` | Your Supabase project URL (from Project Settings → API) |
| `SUPABASE_SERVICE_KEY` | Supabase service role key — keep this secret! |
| `JWT_SECRET` | Random secret string for signing JWT tokens |
| `FRONTEND_URL` | Frontend URL for CORS whitelist |

### MCP Server (`mcp-server/.env`)

```env
PORT=3002
SUPABASE_URL=https://your-project-id.supabase.co
SUPABASE_SERVICE_KEY=your-supabase-service-role-key
```

### Frontend (`frontend/.env`)

```env
VITE_API_URL=http://localhost:3001/api
```

> [!TIP]
> Copy the `.env.example` files in each directory to `.env` and fill in your values.

---

## Database Setup

### 1. Create a Supabase Project

1. Go to [supabase.com](https://supabase.com/) and sign in
2. Click **New Project**
3. Choose your organization, set a project name (e.g., `clientflow`), and set a database password
4. Wait ~2 minutes for the project to initialize

### 2. Get Your Credentials

Go to **Project Settings → API**:
- Copy the **Project URL** → `SUPABASE_URL`
- Copy the **service_role** key (not anon!) → `SUPABASE_SERVICE_KEY`

### 3. Run the Schema

1. In your Supabase dashboard, go to **SQL Editor**
2. Click **New query**
3. Open `database/schema.sql` from this repo
4. Paste the contents and click **Run**

### 4. Seed Demo Data

1. In SQL Editor, open a new query
2. Open `database/seed.sql` from this repo
3. Paste the contents and click **Run**

This creates:
- Demo user: `demo@clientflow.app` / `demo123`
- 3 sample projects with milestones and tasks

---

## Deployment

### 1. Supabase (Database) — Already done in Database Setup

Your Supabase project IS the production database. No extra steps needed.

### 2. Backend → Render

1. Push your code to GitHub
2. Go to [render.com](https://render.com/) → **New → Web Service**
3. Connect your GitHub repo
4. Set **Root Directory**: `backend`
5. Set **Build Command**: `npm install && npm run build`
6. Set **Start Command**: `npm start`
7. Add **Environment Variables**:
   - `NODE_ENV` = `production`
   - `SUPABASE_URL` = your Supabase URL
   - `SUPABASE_SERVICE_KEY` = your service role key
   - `JWT_SECRET` = a random secret string
   - `FRONTEND_URL` = your Vercel frontend URL (add after Vercel deploy)
8. Click **Create Web Service**
9. Note your Render URL (e.g., `https://clientflow-backend.onrender.com`)

> [!NOTE]
> Render's free tier spins down after 15 minutes of inactivity. The first request after sleep may take ~30 seconds.

### 3. MCP Server → Render

1. Go to Render → **New → Web Service**
2. Connect the same GitHub repo
3. Set **Root Directory**: `mcp-server`
4. Set **Build Command**: `npm install && npm run build`
5. Set **Start Command**: `npm start`
6. Add **Environment Variables**:
   - `NODE_ENV` = `production`
   - `SUPABASE_URL` = your Supabase URL
   - `SUPABASE_SERVICE_KEY` = your service role key
7. Click **Create Web Service**
8. Note your MCP URL (e.g., `https://clientflow-mcp.onrender.com`)

### 4. Frontend → Vercel

1. Go to [vercel.com](https://vercel.com/) → **Add New → Project**
2. Import your GitHub repo
3. Set **Root Directory**: `frontend`
4. Add **Environment Variable**:
   - `VITE_API_URL` = `https://your-backend.onrender.com/api`
5. Click **Deploy**
6. Note your Vercel URL and go back to Render backend to set `FRONTEND_URL`

> [!IMPORTANT]
> After deploying the frontend, update the backend's `FRONTEND_URL` environment variable on Render with your actual Vercel URL, then trigger a redeploy for CORS to work correctly.

---

## MCP Server Setup

See [MCP_SETUP.md](./MCP_SETUP.md) for complete instructions on connecting ClientFlow to Claude Desktop or Claude.ai.

---

## Test Credentials

| Field | Value |
|---|---|
| Email | `demo@clientflow.app` |
| Password | `demo123` |

---

## License

MIT © Anubhavi Jaiswal
