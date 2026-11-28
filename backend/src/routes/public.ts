import { Router, Request, Response, NextFunction } from 'express';
import { supabase } from '../db';
import { Milestone, Task } from '../types';

const router = Router();

// GET /api/public/:publicId
router.get('/:publicId', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { publicId } = req.params;

    // Find project by public_id (exclude user_id from response)
    const { data: project, error } = await supabase
      .from('projects')
      .select('id, name, client_name, description, deadline, status, public_id, created_at, updated_at')
      .eq('public_id', publicId)
      .single();

    if (error || !project) {
      res.status(404).json({ success: false, error: 'Project not found' });
      return;
    }

    // Fetch milestones
    const { data: milestones, error: milestonesError } = await supabase
      .from('milestones')
      .select('*')
      .eq('project_id', project.id)
      .order('sort_order', { ascending: true });

    if (milestonesError) {
      throw new Error(milestonesError.message);
    }

    // Fetch all tasks
    const { data: tasks, error: tasksError } = await supabase
      .from('tasks')
      .select('id, project_id, milestone_id, title, description, status, priority, due_date, assigned_to, created_at, updated_at')
      .eq('project_id', project.id)
      .order('created_at', { ascending: true });

    if (tasksError) {
      throw new Error(tasksError.message);
    }

    const allTasks = (tasks as Task[]) ?? [];
    const allMilestones = (milestones as Milestone[]) ?? [];

    // Group tasks by milestone
    const milestonesWithTasks = allMilestones.map((milestone) => ({
      ...milestone,
      tasks: allTasks.filter((t) => t.milestone_id === milestone.id),
    }));

    // Tasks not assigned to any milestone
    const unassignedTasks = allTasks.filter((t) => t.milestone_id === null);

    // Calculate overall completion
    const totalTasks = allTasks.length;
    const doneTasks = allTasks.filter((t) => t.status === 'done').length;
    const completionPercentage =
      totalTasks === 0 ? 0 : Math.round((doneTasks / totalTasks) * 100);

    res.json({
      success: true,
      project: {
        ...project,
        milestones: milestonesWithTasks,
        unassignedTasks,
        totalTasks,
        doneTasks,
        completionPercentage,
      },
    });
  } catch (err) {
    next(err);
  }
});

export default router;
