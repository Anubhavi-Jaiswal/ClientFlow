import { Router, Request, Response, NextFunction } from 'express';
import { z } from 'zod';
import { supabase } from '../db';
import { authMiddleware } from '../middleware/auth';
import { Project, Milestone, Task } from '../types';

const router = Router();
router.use(authMiddleware);

const createProjectSchema = z.object({
  name: z.string().min(1, 'Project name is required').max(200, 'Name too long'),
  client_name: z.string().min(1, 'Client name is required').max(200, 'Client name too long'),
  description: z.string().max(2000, 'Description too long').optional().default(''),
  deadline: z.string().nullable().optional(),
  status: z.enum(['planning', 'in_progress', 'completed', 'on_hold']).optional().default('planning'),
});

const updateProjectSchema = z.object({
  name: z.string().min(1).max(200).optional(),
  client_name: z.string().min(1).max(200).optional(),
  description: z.string().max(2000).optional(),
  deadline: z.string().nullable().optional(),
  status: z.enum(['planning', 'in_progress', 'completed', 'on_hold']).optional(),
});

// GET /api/projects
router.get('/', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const userId = req.user!.userId;

    const { data: projects, error } = await supabase
      .from('projects')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false });

    if (error) {
      throw new Error(error.message);
    }

    // For each project, fetch task counts for completion percentage
    const projectsWithCompletion = await Promise.all(
      (projects as Project[]).map(async (project) => {
        const { data: tasks } = await supabase
          .from('tasks')
          .select('status')
          .eq('project_id', project.id);

        const totalTasks = tasks?.length ?? 0;
        const doneTasks = tasks?.filter((t) => t.status === 'done').length ?? 0;
        const completionPercentage =
          totalTasks === 0 ? 0 : Math.round((doneTasks / totalTasks) * 100);

        return { ...project, totalTasks, doneTasks, completionPercentage };
      })
    );

    res.json({ success: true, projects: projectsWithCompletion });
  } catch (err) {
    next(err);
  }
});

// POST /api/projects
router.post('/', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const parsed = createProjectSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ success: false, error: parsed.error.errors[0].message });
      return;
    }

    const userId = req.user!.userId;
    const { name, client_name, description, deadline, status } = parsed.data;

    const { data: project, error } = await supabase
      .from('projects')
      .insert({
        user_id: userId,
        name,
        client_name,
        description,
        deadline: deadline ?? null,
        status,
      })
      .select()
      .single();

    if (error || !project) {
      throw new Error(error?.message ?? 'Failed to create project');
    }

    res.status(201).json({ success: true, project });
  } catch (err) {
    next(err);
  }
});

// GET /api/projects/:id
router.get('/:id', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;
    const userId = req.user!.userId;

    const { data: project, error } = await supabase
      .from('projects')
      .select('*')
      .eq('id', id)
      .eq('user_id', userId)
      .single();

    if (error || !project) {
      res.status(404).json({ success: false, error: 'Project not found or access denied' });
      return;
    }

    // Fetch milestones sorted by sort_order
    const { data: milestones, error: milestonesError } = await supabase
      .from('milestones')
      .select('*')
      .eq('project_id', id)
      .order('sort_order', { ascending: true });

    if (milestonesError) {
      throw new Error(milestonesError.message);
    }

    // Fetch all tasks for this project
    const { data: tasks, error: tasksError } = await supabase
      .from('tasks')
      .select('*')
      .eq('project_id', id)
      .order('created_at', { ascending: true });

    if (tasksError) {
      throw new Error(tasksError.message);
    }

    const totalTasks = tasks?.length ?? 0;
    const doneTasks = tasks?.filter((t) => t.status === 'done').length ?? 0;
    const completionPercentage =
      totalTasks === 0 ? 0 : Math.round((doneTasks / totalTasks) * 100);

    res.json({
      success: true,
      project: {
        ...project,
        milestones: (milestones as Milestone[]) ?? [],
        tasks: (tasks as Task[]) ?? [],
        totalTasks,
        doneTasks,
        completionPercentage,
      },
    });
  } catch (err) {
    next(err);
  }
});

// PUT /api/projects/:id
router.put('/:id', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;
    const userId = req.user!.userId;

    const parsed = updateProjectSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ success: false, error: parsed.error.errors[0].message });
      return;
    }

    // Verify ownership
    const { data: existing } = await supabase
      .from('projects')
      .select('id')
      .eq('id', id)
      .eq('user_id', userId)
      .single();

    if (!existing) {
      res.status(404).json({ success: false, error: 'Project not found or access denied' });
      return;
    }

    const updateData: Partial<Project> & { updated_at: string } = {
      ...parsed.data,
      updated_at: new Date().toISOString(),
    };

    const { data: updated, error } = await supabase
      .from('projects')
      .update(updateData)
      .eq('id', id)
      .select()
      .single();

    if (error || !updated) {
      throw new Error(error?.message ?? 'Failed to update project');
    }

    res.json({ success: true, project: updated });
  } catch (err) {
    next(err);
  }
});

// DELETE /api/projects/:id
router.delete('/:id', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;
    const userId = req.user!.userId;

    // Verify ownership
    const { data: existing } = await supabase
      .from('projects')
      .select('id')
      .eq('id', id)
      .eq('user_id', userId)
      .single();

    if (!existing) {
      res.status(404).json({ success: false, error: 'Project not found or access denied' });
      return;
    }

    const { error } = await supabase.from('projects').delete().eq('id', id);

    if (error) {
      throw new Error(error.message);
    }

    res.json({ success: true, message: 'Project deleted successfully' });
  } catch (err) {
    next(err);
  }
});

export default router;
