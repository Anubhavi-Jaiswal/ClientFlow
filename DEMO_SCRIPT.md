# ClientFlow — 5-Minute Demo Script 🎬

> **Total runtime: 5 minutes**
> Record your screen with the ClientFlow app open and follow this script.

---

## 0:00 – 0:45 | Introduction

**[Face cam + slide or desktop visible]**

> *"Hi, I'm Anubhavi Jaiswal, a Computer Science student at VIT. Today I'm going to show you ClientFlow — a SaaS project delivery platform I built for the MCP Developer Challenge.*
>
> *ClientFlow helps freelancers and agencies manage client projects from start to finish — projects, milestones, tasks, and a public client portal — all manageable through a web app or directly through Claude AI.*
>
> *Let me walk you through it."*

**[Tip]:** Keep energy high, speak clearly, smile.

---

## 0:45 – 1:15 | SafeSphere.AI Showcase

**[Switch to SafeSphere.AI — brief screenshot or live view if available]**

> *"Before ClientFlow, I built SafeSphere.AI — an AI-powered safety monitoring platform. That experience with building real-time AI integrations gave me the foundation to tackle something new: making project management AI-native from day one.*
>
> *ClientFlow takes that one step further by embedding MCP directly into the core product."*

**[Transition back to ClientFlow tab]**

---

## 1:15 – 2:15 | Product Explanation

**[Show the ClientFlow landing page / login screen]**

> *"ClientFlow is built on three pillars:*
>
> *First — the **web app**. A clean React interface where you can manage all your projects, track milestones, assign tasks, and share a live client portal with no account needed.*
>
> *Second — the **REST API backend** running on Express and TypeScript, with Supabase as the database. JWT auth, full CRUD, everything secured.*
>
> *And third — the **MCP server**. This is what makes ClientFlow unique. I've exposed every project management operation as an MCP tool, which means Claude can manage your entire ClientFlow workspace through natural language."*

**[Show architecture diagram from README or draw it on screen]**

---

## 2:15 – 4:15 | Live Demo Walkthrough

### 2:15 – 2:45 | Web App — Login and Dashboard

**[Open http://localhost:5173 or the live Vercel URL]**

> *"Let me log in with our demo account."*

- Type `demo@clientflow.app` and `demo123` → Click **Sign In**
- Dashboard loads showing 3 sample projects

> *"Here's the dashboard. I can see all my projects with their status and completion percentage."*

---

### 2:45 – 3:15 | Project Detail and Client Portal

**[Click on a project, e.g., "E-Commerce Redesign"]**

> *"Inside a project, I can see all milestones and tasks. Let me mark a task as done."*

- Click a task → change status to **Done**
- Completion percentage updates live

> *"And here's the client portal link — a shareable read-only page. No login required."*

- Click **Share / View Public Link** → public page opens in new tab

---

### 3:15 – 4:15 | MCP Demo — Claude AI

**[Open Claude Desktop or Claude.ai with ClientFlow MCP connected]**

> *"Now for the magic — let me create a full project through Claude."*

Paste this prompt:

```
Create a project called GreenLeaf Website Launch for client GreenLeaf. 
Add milestones for Design, Development, Testing, and Launch. 
Set the deadline to December 15, 2025. 
User email: demo@clientflow.app
```

> *"Watch Claude call multiple MCP tools in sequence."*

- Claude calls `create_project` → shows tool use
- Claude calls `create_milestone` × 4
- Claude returns a summary

> *"Now let me go back to the web app..."*

- Refresh the ClientFlow dashboard → GreenLeaf project appears with all milestones

> *"The project was created entirely through natural language. No forms, no clicks — just Claude."*

---

## 4:15 – 5:00 | Business Model & Closing

**[Return to face cam or slide]**

> *"ClientFlow is designed with a freemium model:*
>
> - **Free plan** — Up to 3 projects, full web app access, great for solo freelancers*
> - **Pro plan at ₹499 per month** — Unlimited projects, MCP / Claude AI integration, priority support, and team features*
>
> *The MCP server is the core Pro differentiator. It turns ClientFlow from a project tool into an AI-native workspace.*
>
> *Thanks for watching! The live app, MCP server, and all setup instructions are in the submission document. I'd love to hear your feedback."*

**[End screen with links to app, GitHub, and MCP setup guide]**

---

## Recording Tips

- Use [OBS Studio](https://obsproject.com/) or Loom for screen recording
- 1080p minimum, 30fps+
- Mute notifications before recording
- Do a dry run first — it'll feel more natural on the real take
- Upload to YouTube (unlisted) or Google Drive and paste the link in [SUBMISSION.md](./SUBMISSION.md)
