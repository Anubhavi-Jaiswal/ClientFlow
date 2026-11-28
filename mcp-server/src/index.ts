import express, { Request, Response } from 'express';
import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { StreamableHTTPServerTransport } from '@modelcontextprotocol/sdk/server/streamableHttp.js';
import { z } from 'zod';
import dotenv from 'dotenv';
dotenv.config();

import { createProject, listProjects, getProject, updateProject } from './tools/projects.js';
import { addTask, updateTask, deleteTask } from './tools/tasks.js';
import { addMilestone } from './tools/milestones.js';

const PORT = parseInt(process.env.PORT ?? '3002', 10);

// ─── MCP Server factory ────────────────────────────────────────────────────────
function createMcpServer(): McpServer {
  const server = new McpServer({
    name: 'clientflow-mcp',
    version: '1.0.0',
  });

  // ── Tool: create_project ────────────────────────────────────────────────────
  server.tool(
    'create_project',
    'Create a new project for a user, optionally with initial milestones.',
    {
      name: z.string().min(1).describe('Project name'),
      client_name: z.string().min(1).describe('Client name'),
      description: z.string().optional().default('').describe('Project description'),
      deadline: z.string().optional().describe('Deadline in YYYY-MM-DD format'),
      milestones: z
        .array(
          z.object({
            title: z.string().min(1),
            description: z.string().optional(),
            due_date: z.string().optional(),
          })
        )
        .optional()
        .describe('Initial milestones to create with the project'),
      user_email: z.string().email().describe('Email of the user who owns this project'),
    },
    async (args) => {
      const result = await createProject(args);
      return { content: [{ type: 'text', text: result }] };
    }
  );

  // ── Tool: list_projects ─────────────────────────────────────────────────────
  server.tool(
    'list_projects',
    'List all projects for a user, including task count and completion percentage.',
    {
      user_email: z.string().email().describe('Email of the user'),
    },
    async (args) => {
      const result = await listProjects(args);
      return { content: [{ type: 'text', text: result }] };
    }
  );

  // ── Tool: get_project ───────────────────────────────────────────────────────
  server.tool(
    'get_project',
    'Get full details of a specific project including all milestones and tasks.',
    {
      project_id: z.string().uuid().describe('Project UUID'),
      user_email: z.string().email().describe('Email of the user (for ownership verification)'),
    },
    async (args) => {
      const result = await getProject(args);
      return { content: [{ type: 'text', text: result }] };
    }
  );

  // ── Tool: update_project ────────────────────────────────────────────────────
  server.tool(
    'update_project',
    'Update fields of an existing project. Only provided fields are updated.',
    {
      project_id: z.string().uuid().describe('Project UUID'),
      user_email: z.string().email().describe('Email of the user (for ownership verification)'),
      name: z.string().min(1).optional().describe('New project name'),
      description: z.string().optional().describe('New description'),
      deadline: z.string().optional().describe('New deadline (YYYY-MM-DD)'),
      status: z
        .enum(['planning', 'in_progress', 'completed', 'on_hold'])
        .optional()
        .describe('New project status'),
      client_name: z.string().min(1).optional().describe('New client name'),
    },
    async (args) => {
      const result = await updateProject(args);
      return { content: [{ type: 'text', text: result }] };
    }
  );

  // ── Tool: add_task ──────────────────────────────────────────────────────────
  server.tool(
    'add_task',
    'Add a task to a project, optionally under a milestone.',
    {
      project_id: z.string().uuid().describe('Project UUID'),
      user_email: z.string().email().describe('Email of the user (for ownership verification)'),
      title: z.string().min(1).describe('Task title'),
      description: z.string().optional().default('').describe('Task description'),
      priority: z
        .enum(['low', 'medium', 'high'])
        .optional()
        .default('medium')
        .describe('Task priority'),
      due_date: z.string().optional().describe('Due date (YYYY-MM-DD)'),
      milestone_id: z.string().uuid().optional().describe('Optional milestone UUID to attach to'),
      assigned_to: z.string().optional().describe('Person assigned to the task'),
    },
    async (args) => {
      const result = await addTask(args);
      return { content: [{ type: 'text', text: result }] };
    }
  );

  // ── Tool: update_task ───────────────────────────────────────────────────────
  server.tool(
    'update_task',
    'Update fields of an existing task. Only provided fields are updated.',
    {
      task_id: z.string().uuid().describe('Task UUID'),
      user_email: z.string().email().describe('Email of the user (for ownership verification)'),
      title: z.string().min(1).optional().describe('New title'),
      description: z.string().optional().describe('New description'),
      status: z
        .enum(['todo', 'in_progress', 'done'])
        .optional()
        .describe('New status'),
      priority: z
        .enum(['low', 'medium', 'high'])
        .optional()
        .describe('New priority'),
      due_date: z.string().optional().describe('New due date (YYYY-MM-DD)'),
    },
    async (args) => {
      const result = await updateTask(args);
      return { content: [{ type: 'text', text: result }] };
    }
  );

  // ── Tool: delete_task ───────────────────────────────────────────────────────
  server.tool(
    'delete_task',
    'Delete a task from a project after verifying ownership.',
    {
      task_id: z.string().uuid().describe('Task UUID to delete'),
      user_email: z.string().email().describe('Email of the user (for ownership verification)'),
      project_id: z.string().uuid().describe('Project UUID the task belongs to'),
    },
    async (args) => {
      const result = await deleteTask(args);
      return { content: [{ type: 'text', text: result }] };
    }
  );

  // ── Tool: add_milestone ─────────────────────────────────────────────────────
  server.tool(
    'add_milestone',
    'Add a milestone to an existing project.',
    {
      project_id: z.string().uuid().describe('Project UUID'),
      user_email: z.string().email().describe('Email of the user (for ownership verification)'),
      title: z.string().min(1).describe('Milestone title'),
      description: z.string().optional().default('').describe('Milestone description'),
      due_date: z.string().optional().describe('Due date (YYYY-MM-DD)'),
      sort_order: z.number().int().optional().default(0).describe('Display order (0-based)'),
    },
    async (args) => {
      const result = await addMilestone(args);
      return { content: [{ type: 'text', text: result }] };
    }
  );

  return server;
}

// ─── Express app ──────────────────────────────────────────────────────────────
const app = express();
app.use(express.json());

// CORS
app.use((req, res, next) => {
  const allowedOrigins = [
    process.env.FRONTEND_URL ?? '',
    'http://localhost:5173',
    'http://localhost:3000',
  ].filter(Boolean);

  const origin = req.headers.origin;
  if (origin && (allowedOrigins.includes(origin) || allowedOrigins.includes('*'))) {
    res.setHeader('Access-Control-Allow-Origin', origin);
  } else {
    // Allow any origin in development; restrict in production via FRONTEND_URL
    res.setHeader('Access-Control-Allow-Origin', process.env.NODE_ENV === 'production' ? '' : '*');
  }

  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, DELETE, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization, mcp-session-id');
  res.setHeader('Access-Control-Expose-Headers', 'mcp-session-id');

  if (req.method === 'OPTIONS') {
    res.sendStatus(204);
    return;
  }
  next();
});

// ─── Health check ─────────────────────────────────────────────────────────────
app.get('/health', (_req: Request, res: Response) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString(), service: 'clientflow-mcp' });
});

// ─── Info page ────────────────────────────────────────────────────────────────
app.get('/', (_req: Request, res: Response) => {
  res.json({
    service: 'ClientFlow MCP Server',
    version: '1.0.0',
    transport: 'Streamable HTTP',
    endpoint: '/mcp',
    tools: [
      { name: 'create_project', description: 'Create a new project with optional milestones' },
      { name: 'list_projects', description: 'List all projects for a user' },
      { name: 'get_project', description: 'Get full project details including milestones and tasks' },
      { name: 'update_project', description: 'Update project fields' },
      { name: 'add_task', description: 'Add a task to a project' },
      { name: 'update_task', description: 'Update task fields or status' },
      { name: 'delete_task', description: 'Delete a task' },
      { name: 'add_milestone', description: 'Add a milestone to an existing project' },
    ],
  });
});

// ─── MCP POST /mcp ─────────────────────────────────────────────────────────────
app.post('/mcp', async (req: Request, res: Response) => {
  console.log('[MCP] Incoming request:', req.method, req.path);

  try {
    const transport = new StreamableHTTPServerTransport({
      sessionIdGenerator: undefined, // stateless — new transport per request
    });

    const server = createMcpServer();
    await server.connect(transport);
    await transport.handleRequest(req, res, req.body);
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : String(err);
    console.error('[MCP] Error handling request:', msg);
    if (!res.headersSent) {
      res.status(500).json({ error: 'Internal server error', details: msg });
    }
  }
});

// ─── MCP GET /mcp (SSE / session resume) ──────────────────────────────────────
app.get('/mcp', async (req: Request, res: Response) => {
  console.log('[MCP] GET /mcp - SSE or session request');

  try {
    const transport = new StreamableHTTPServerTransport({
      sessionIdGenerator: undefined,
    });

    const server = createMcpServer();
    await server.connect(transport);
    await transport.handleRequest(req, res);
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : String(err);
    console.error('[MCP] GET error:', msg);
    if (!res.headersSent) {
      res.status(500).json({ error: 'Internal server error', details: msg });
    }
  }
});

// ─── MCP DELETE /mcp (session termination) ────────────────────────────────────
app.delete('/mcp', async (req: Request, res: Response) => {
  console.log('[MCP] DELETE /mcp - session termination');

  try {
    const transport = new StreamableHTTPServerTransport({
      sessionIdGenerator: undefined,
    });

    const server = createMcpServer();
    await server.connect(transport);
    await transport.handleRequest(req, res);
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : String(err);
    console.error('[MCP] DELETE error:', msg);
    if (!res.headersSent) {
      res.status(500).json({ error: 'Internal server error', details: msg });
    }
  }
});

// ─── Start server ─────────────────────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`✅ ClientFlow MCP server running on port ${PORT}`);
  console.log(`   POST http://localhost:${PORT}/mcp  — MCP endpoint`);
  console.log(`   GET  http://localhost:${PORT}/health — Health check`);
  console.log(`   GET  http://localhost:${PORT}/       — Tool list`);
});
