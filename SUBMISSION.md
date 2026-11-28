# ClientFlow — Submission Document

---

## Assignment Demo Video Link

> **[To be recorded and inserted]**
>
> *Record a 5-minute walkthrough using the script in [DEMO_SCRIPT.md](./DEMO_SCRIPT.md) and paste the link here before submission.*

---

## Live Application Link

> **[To be deployed to Vercel]**
>
> *Deploy the frontend to Vercel following the instructions in [README.md](./README.md#deployment) and paste your Vercel URL here.*

---

## Test Login Credentials

| Field | Value |
|---|---|
| **Email** | `demo@clientflow.app` |
| **Password** | `demo123` |

---

## MCP Server Link

```
https://clientflow-mcp.onrender.com/mcp
```

---

## MCP Setup Instructions

See [MCP_SETUP.md](./MCP_SETUP.md) for complete step-by-step instructions to connect ClientFlow to Claude Desktop or Claude.ai.

**Quick summary:**
1. Add the server URL to your Claude config (Desktop) or Settings → Integrations (Web)
2. Restart / approve the tools
3. Use your email as a parameter in prompts — no OAuth needed

---

## Demo Test Prompt

Copy-paste this prompt into Claude after connecting the MCP server:

```
Create a project called GreenLeaf Website Launch for client GreenLeaf. 
Add milestones for Design, Development, Testing, and Launch. 
Set the deadline to December 15, 2025. 
User email: demo@clientflow.app
```

**What it demonstrates:**
- Claude calls the `create_project` tool
- Then calls `create_milestone` four times (Design, Development, Testing, Launch)
- Sets the project deadline
- Returns a structured summary of everything created

---

## About ClientFlow

ClientFlow is a SaaS project delivery platform built for freelancers and small agencies to manage client projects end-to-end.

### Key Features

| Feature | Description |
|---|---|
| **Project Management** | Create and track projects with status, deadlines, and client info |
| **Milestone Tracking** | Break projects into milestones with due dates and progress tracking |
| **Task Management** | Add tasks under milestones with priorities, assignees, and statuses |
| **Public Client Portal** | Share a read-only project view with clients — no account required |
| **MCP / AI Integration** | Full project management via Claude AI using the MCP server |
| **JWT Authentication** | Secure user accounts with bcrypt password hashing |

### Tech Stack

- **Frontend**: React 18, TypeScript, Vite, Tailwind CSS
- **Backend**: Node.js, Express, TypeScript
- **MCP Server**: Node.js + `@modelcontextprotocol/sdk`
- **Database**: Supabase (PostgreSQL)
- **Deployment**: Vercel (frontend), Render (backend + MCP)

### Business Model

| Plan | Price | Features |
|---|---|---|
| **Free** | ₹0/month | Up to 3 projects, basic features |
| **Pro** | ₹499/month | Unlimited projects, MCP access, priority support |

---

*Submitted by: **Anubhavi Jaiswal** — CSE Student, VIT*
