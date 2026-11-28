import { supabase } from '../db.js';

// ─── Helper: resolve user_id from email ───────────────────────────────────────
async function getUserId(email: string): Promise<string> {
  const { data, error } = await supabase
    .from('users')
    .select('id')
    .eq('email', email)
    .single();

  if (error || !data) {
    throw new Error(`User not found for email: ${email}`);
  }
  return data.id;
}

// ─── Helper: verify project ownership ─────────────────────────────────────────
async function verifyProjectOwnership(projectId: string, userId: string): Promise<void> {
  const { data, error } = await supabase
    .from('projects')
    .select('id')
    .eq('id', projectId)
    .eq('user_id', userId)
    .single();

  if (error || !data) {
    throw new Error('Project not found or access denied');
  }
}

// ─── add_task ─────────────────────────────────────────────────────────────────
export async function addTask(args: {
  project_id: string;
  user_email: string;
  title: string;
  description?: string;
  priority?: 'low' | 'medium' | 'high';
  due_date?: string;
  milestone_id?: string;
  assigned_to?: string;
}): Promise<string> {
  console.log('[add_task]', args);

  try {
    const userId = await getUserId(args.user_email);
    await verifyProjectOwnership(args.project_id, userId);

    // If milestone_id provided, verify it belongs to this project
    if (args.milestone_id) {
      const { data: ms, error: msError } = await supabase
        .from('milestones')
        .select('id')
        .eq('id', args.milestone_id)
        .eq('project_id', args.project_id)
        .single();

      if (msError || !ms) {
        throw new Error(`Milestone ${args.milestone_id} not found in project ${args.project_id}`);
      }
    }

    const { data: task, error } = await supabase
      .from('tasks')
      .insert({
        project_id: args.project_id,
        milestone_id: args.milestone_id ?? null,
        title: args.title,
        description: args.description ?? '',
        priority: args.priority ?? 'medium',
        due_date: args.due_date ?? null,
        assigned_to: args.assigned_to ?? null,
        status: 'todo',
      })
      .select()
      .single();

    if (error || !task) {
      throw new Error(`Failed to create task: ${error?.message}`);
    }

    return JSON.stringify({
      success: true,
      message: `Task "${task.title}" created successfully.`,
      task,
    }, null, 2);
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : String(err);
    return JSON.stringify({ success: false, error: msg }, null, 2);
  }
}

// ─── update_task ──────────────────────────────────────────────────────────────
export async function updateTask(args: {
  task_id: string;
  user_email: string;
  title?: string;
  description?: string;
  status?: 'todo' | 'in_progress' | 'done';
  priority?: 'low' | 'medium' | 'high';
  due_date?: string;
}): Promise<string> {
  console.log('[update_task]', args);

  try {
    const userId = await getUserId(args.user_email);

    // Fetch task and verify ownership via project
    const { data: task, error: fetchError } = await supabase
      .from('tasks')
      .select('id, title, project_id')
      .eq('id', args.task_id)
      .single();

    if (fetchError || !task) {
      throw new Error(`Task not found: ${args.task_id}`);
    }

    await verifyProjectOwnership(task.project_id, userId);

    // Build update payload
    const updates: Record<string, unknown> = { updated_at: new Date().toISOString() };
    if (args.title !== undefined) updates.title = args.title;
    if (args.description !== undefined) updates.description = args.description;
    if (args.status !== undefined) updates.status = args.status;
    if (args.priority !== undefined) updates.priority = args.priority;
    if (args.due_date !== undefined) updates.due_date = args.due_date;

    const { data: updated, error: updateError } = await supabase
      .from('tasks')
      .update(updates)
      .eq('id', args.task_id)
      .select()
      .single();

    if (updateError || !updated) {
      throw new Error(`Failed to update task: ${updateError?.message}`);
    }

    return JSON.stringify({
      success: true,
      message: `Task "${updated.title}" updated successfully.`,
      task: updated,
    }, null, 2);
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : String(err);
    return JSON.stringify({ success: false, error: msg }, null, 2);
  }
}

// ─── delete_task ──────────────────────────────────────────────────────────────
export async function deleteTask(args: {
  task_id: string;
  user_email: string;
  project_id: string;
}): Promise<string> {
  console.log('[delete_task]', args);

  try {
    const userId = await getUserId(args.user_email);
    await verifyProjectOwnership(args.project_id, userId);

    // Verify task belongs to the specified project
    const { data: task, error: fetchError } = await supabase
      .from('tasks')
      .select('id, title')
      .eq('id', args.task_id)
      .eq('project_id', args.project_id)
      .single();

    if (fetchError || !task) {
      throw new Error(`Task ${args.task_id} not found in project ${args.project_id}`);
    }

    const taskTitle = task.title;

    const { error: deleteError } = await supabase
      .from('tasks')
      .delete()
      .eq('id', args.task_id);

    if (deleteError) {
      throw new Error(`Failed to delete task: ${deleteError.message}`);
    }

    return JSON.stringify({
      success: true,
      message: `Task "${taskTitle}" deleted successfully.`,
      deleted_task_id: args.task_id,
    }, null, 2);
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : String(err);
    return JSON.stringify({ success: false, error: msg }, null, 2);
  }
}
