import { Router, Request, Response, NextFunction } from 'express';
import { z } from 'zod';
import { supabase } from '../db';
import { authMiddleware } from '../middleware/auth';
import { Task } from '../types';

const router = Router();
router.use(authMiddleware);

const createTaskSchema = z.object({
  project_id: z.string().uuid('Invalid project ID'),
  milestone_id: z.string().uuid('Invalid milestone ID').nullable().optional(),
  title: z.string().min(1, 'Title is required').max(200, 'Title too long'),
  description: z.string().max(2000, 'Description too long').optional().default(''),
  status: z.enum(['todo', 'in_progress', 'done']).optional().default('todo'),
  priority: z.enum(['low', 'medium', 'high']).optional().default('medium'),
  due_date: z.string().nullable().optional(),
  assigned_to: z.string().max(100).nullable().optional(),
});

const updateTaskSchema = z.object({
  title: z.string().min(1).max(200).optional(),
  description: z.string().max(2000).optional(),
  status: z.enum(['todo', 'in_progress', 'done']).optional(),
  priority: z.enum(['low', 'medium', 'high']).optional(),
  due_date: z.string().nullable().optional(),
  assigned_to: z.string().max(100).nullable().optional(),
  milestone_id: z.string().uuid().nullable().optional(),
});

async function verifyTaskOwnership(
  taskId: string,
  userId: string
): Promise<Task | null> {
  const { data: task } = await supabase
    .from('tasks')
    .select('*, projects!inner(user_id)')
    .eq('id', taskId)
    .single();

  if (!task) return null;

  const project = (task as Task & { projects: { user_id: string } }).projects;
  if (project.user_id !== userId) return null;

  return task as Task;
}

// POST /api/tasks
router.post('/', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const parsed = createTaskSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ success: false, error: parsed.error.errors[0].message });
      return;
    }

    const userId = req.user!.userId;
    const { project_id, milestone_id, title, description, status, priority, due_date, assigned_to } = parsed.data;

    // Verify project ownership
    const { data: project } = await supabase
      .from('projects')
      .select('id')
      .eq('id', project_id)
      .eq('user_id', userId)
      .single();

    if (!project) {
      res.status(404).json({ success: false, error: 'Project not found or access denied' });
      return;
    }

    // If milestone_id is provided, verify it belongs to this project
    if (milestone_id) {
      const { data: milestone } = await supabase
        .from('milestones')
        .select('id')
        .eq('id', milestone_id)
        .eq('project_id', project_id)
        .single();

      if (!milestone) {
        res.status(400).json({ success: false, error: 'Milestone not found in this project' });
        return;
      }
    }

    const { data: task, error } = await supabase
      .from('tasks')
      .insert({
        project_id,
        milestone_id: milestone_id ?? null,
        title,
        description,
        status,
        priority,
        due_date: due_date ?? null,
        assigned_to: assigned_to ?? null,
      })
      .select()
      .single();

    if (error || !task) {
      throw new Error(error?.message ?? 'Failed to create task');
    }

    res.status(201).json({ success: true, task });
  } catch (err) {
    next(err);
  }
});

// PUT /api/tasks/:id
router.put('/:id', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;
    const userId = req.user!.userId;

    const parsed = updateTaskSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ success: false, error: parsed.error.errors[0].message });
      return;
    }

    const task = await verifyTaskOwnership(id, userId);
    if (!task) {
      res.status(404).json({ success: false, error: 'Task not found or access denied' });
      return;
    }

    const updateData: Partial<Task> & { updated_at: string } = {
      ...parsed.data,
      updated_at: new Date().toISOString(),
    };

    const { data: updated, error } = await supabase
      .from('tasks')
      .update(updateData)
      .eq('id', id)
      .select()
      .single();

    if (error || !updated) {
      throw new Error(error?.message ?? 'Failed to update task');
    }

    res.json({ success: true, task: updated });
  } catch (err) {
    next(err);
  }
});

// DELETE /api/tasks/:id
router.delete('/:id', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;
    const userId = req.user!.userId;

    const task = await verifyTaskOwnership(id, userId);
    if (!task) {
      res.status(404).json({ success: false, error: 'Task not found or access denied' });
      return;
    }

    const { error } = await supabase.from('tasks').delete().eq('id', id);

    if (error) {
      throw new Error(error.message);
    }

    res.json({ success: true, message: 'Task deleted successfully' });
  } catch (err) {
    next(err);
  }
});

export default router;
