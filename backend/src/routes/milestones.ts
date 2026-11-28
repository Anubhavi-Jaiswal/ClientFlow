import { Router, Request, Response, NextFunction } from 'express';
import { z } from 'zod';
import { supabase } from '../db';
import { authMiddleware } from '../middleware/auth';
import { Milestone } from '../types';

const router = Router();
router.use(authMiddleware);

const createMilestoneSchema = z.object({
  project_id: z.string().uuid('Invalid project ID'),
  title: z.string().min(1, 'Title is required').max(200, 'Title too long'),
  description: z.string().max(2000, 'Description too long').optional().default(''),
  due_date: z.string().nullable().optional(),
  status: z.enum(['pending', 'in_progress', 'completed']).optional().default('pending'),
  sort_order: z.number().int().min(0).optional().default(0),
});

const updateMilestoneSchema = z.object({
  title: z.string().min(1).max(200).optional(),
  description: z.string().max(2000).optional(),
  due_date: z.string().nullable().optional(),
  status: z.enum(['pending', 'in_progress', 'completed']).optional(),
  sort_order: z.number().int().min(0).optional(),
});

async function verifyMilestoneOwnership(
  milestoneId: string,
  userId: string
): Promise<Milestone | null> {
  const { data: milestone } = await supabase
    .from('milestones')
    .select('*, projects!inner(user_id)')
    .eq('id', milestoneId)
    .single();

  if (!milestone) return null;

  const project = (milestone as Milestone & { projects: { user_id: string } }).projects;
  if (project.user_id !== userId) return null;

  return milestone as Milestone;
}

// POST /api/milestones
router.post('/', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const parsed = createMilestoneSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ success: false, error: parsed.error.errors[0].message });
      return;
    }

    const userId = req.user!.userId;
    const { project_id, title, description, due_date, status, sort_order } = parsed.data;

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

    const { data: milestone, error } = await supabase
      .from('milestones')
      .insert({ project_id, title, description, due_date: due_date ?? null, status, sort_order })
      .select()
      .single();

    if (error || !milestone) {
      throw new Error(error?.message ?? 'Failed to create milestone');
    }

    res.status(201).json({ success: true, milestone });
  } catch (err) {
    next(err);
  }
});

// PUT /api/milestones/:id
router.put('/:id', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;
    const userId = req.user!.userId;

    const parsed = updateMilestoneSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ success: false, error: parsed.error.errors[0].message });
      return;
    }

    const milestone = await verifyMilestoneOwnership(id, userId);
    if (!milestone) {
      res.status(404).json({ success: false, error: 'Milestone not found or access denied' });
      return;
    }

    const { data: updated, error } = await supabase
      .from('milestones')
      .update(parsed.data)
      .eq('id', id)
      .select()
      .single();

    if (error || !updated) {
      throw new Error(error?.message ?? 'Failed to update milestone');
    }

    res.json({ success: true, milestone: updated });
  } catch (err) {
    next(err);
  }
});

// DELETE /api/milestones/:id
router.delete('/:id', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;
    const userId = req.user!.userId;

    const milestone = await verifyMilestoneOwnership(id, userId);
    if (!milestone) {
      res.status(404).json({ success: false, error: 'Milestone not found or access denied' });
      return;
    }

    const { error } = await supabase.from('milestones').delete().eq('id', id);

    if (error) {
      throw new Error(error.message);
    }

    res.json({ success: true, message: 'Milestone deleted successfully' });
  } catch (err) {
    next(err);
  }
});

export default router;
