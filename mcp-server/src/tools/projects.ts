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

// ─── create_project ───────────────────────────────────────────────────────────
export async function createProject(args: {
  name: string;
  client_name: string;
  description?: string;
  deadline?: string;
  milestones?: Array<{ title: string; description?: string; due_date?: string }>;
  user_email: string;
}): Promise<string> {
  console.log('[create_project]', args);

  try {
    const userId = await getUserId(args.user_email);

    // Insert project
    const { data: project, error: projectError } = await supabase
      .from('projects')
      .insert({
        user_id: userId,
        name: args.name,
        client_name: args.client_name,
        description: args.description ?? '',
        deadline: args.deadline ?? null,
      })
      .select()
      .single();

    if (projectError || !project) {
      throw new Error(`Failed to create project: ${projectError?.message}`);
    }

    let createdMilestones: Array<Record<string, unknown>> = [];

    // Insert milestones if provided
    if (args.milestones && args.milestones.length > 0) {
      const milestoneRows = args.milestones.map((m, idx) => ({
        project_id: project.id,
        title: m.title,
        description: m.description ?? '',
        due_date: m.due_date ?? null,
        sort_order: idx,
      }));

      const { data: milestonesData, error: milestoneError } = await supabase
        .from('milestones')
        .insert(milestoneRows)
        .select();

      if (milestoneError) {
        throw new Error(`Project created but milestones failed: ${milestoneError.message}`);
      }
      createdMilestones = milestonesData ?? [];
    }

    return JSON.stringify({
      success: true,
      message: `Project "${project.name}" created successfully for client "${project.client_name}".`,
      project: {
        id: project.id,
        name: project.name,
        client_name: project.client_name,
        description: project.description,
        status: project.status,
        deadline: project.deadline,
        public_id: project.public_id,
        created_at: project.created_at,
      },
      milestones: createdMilestones,
    }, null, 2);
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : String(err);
    return JSON.stringify({ success: false, error: msg }, null, 2);
  }
}

// ─── list_projects ────────────────────────────────────────────────────────────
export async function listProjects(args: { user_email: string }): Promise<string> {
  console.log('[list_projects]', args);

  try {
    const userId = await getUserId(args.user_email);

    const { data: projects, error } = await supabase
      .from('projects')
      .select(`
        id,
        name,
        client_name,
        description,
        status,
        deadline,
        public_id,
        created_at,
        updated_at,
        tasks (id, status)
      `)
      .eq('user_id', userId)
      .order('created_at', { ascending: false });

    if (error) {
      throw new Error(`Failed to list projects: ${error.message}`);
    }

    const result = (projects ?? []).map((p) => {
      const tasks = (p.tasks as Array<{ id: string; status: string }>) ?? [];
      const totalTasks = tasks.length;
      const doneTasks = tasks.filter((t) => t.status === 'done').length;
      const completionPct = totalTasks > 0 ? Math.round((doneTasks / totalTasks) * 100) : 0;

      return {
        id: p.id,
        name: p.name,
        client_name: p.client_name,
        status: p.status,
        deadline: p.deadline,
        public_id: p.public_id,
        total_tasks: totalTasks,
        done_tasks: doneTasks,
        completion_percentage: completionPct,
        created_at: p.created_at,
        updated_at: p.updated_at,
      };
    });

    return JSON.stringify({
      success: true,
      count: result.length,
      projects: result,
    }, null, 2);
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : String(err);
    return JSON.stringify({ success: false, error: msg }, null, 2);
  }
}

// ─── get_project ──────────────────────────────────────────────────────────────
export async function getProject(args: {
  project_id: string;
  user_email: string;
}): Promise<string> {
  console.log('[get_project]', args);

  try {
    const userId = await getUserId(args.user_email);

    const { data: project, error } = await supabase
      .from('projects')
      .select(`
        *,
        milestones (
          id,
          title,
          description,
          status,
          due_date,
          sort_order,
          created_at
        ),
        tasks (
          id,
          title,
          description,
          status,
          priority,
          due_date,
          assigned_to,
          milestone_id,
          created_at,
          updated_at
        )
      `)
      .eq('id', args.project_id)
      .eq('user_id', userId)
      .single();

    if (error || !project) {
      throw new Error(`Project not found or access denied: ${error?.message ?? 'no data'}`);
    }

    const tasks = (project.tasks as Array<{ id: string; status: string }>) ?? [];
    const totalTasks = tasks.length;
    const doneTasks = tasks.filter((t) => t.status === 'done').length;
    const completionPct = totalTasks > 0 ? Math.round((doneTasks / totalTasks) * 100) : 0;

    return JSON.stringify({
      success: true,
      project: {
        ...project,
        total_tasks: totalTasks,
        done_tasks: doneTasks,
        completion_percentage: completionPct,
      },
    }, null, 2);
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : String(err);
    return JSON.stringify({ success: false, error: msg }, null, 2);
  }
}

// ─── update_project ───────────────────────────────────────────────────────────
export async function updateProject(args: {
  project_id: string;
  user_email: string;
  name?: string;
  description?: string;
  deadline?: string;
  status?: 'planning' | 'in_progress' | 'completed' | 'on_hold';
  client_name?: string;
}): Promise<string> {
  console.log('[update_project]', args);

  try {
    const userId = await getUserId(args.user_email);

    // Verify ownership
    const { data: existing, error: fetchError } = await supabase
      .from('projects')
      .select('id, name')
      .eq('id', args.project_id)
      .eq('user_id', userId)
      .single();

    if (fetchError || !existing) {
      throw new Error('Project not found or access denied');
    }

    // Build update payload (only provided fields)
    const updates: Record<string, unknown> = { updated_at: new Date().toISOString() };
    if (args.name !== undefined) updates.name = args.name;
    if (args.description !== undefined) updates.description = args.description;
    if (args.deadline !== undefined) updates.deadline = args.deadline;
    if (args.status !== undefined) updates.status = args.status;
    if (args.client_name !== undefined) updates.client_name = args.client_name;

    const { data: updated, error: updateError } = await supabase
      .from('projects')
      .update(updates)
      .eq('id', args.project_id)
      .select()
      .single();

    if (updateError || !updated) {
      throw new Error(`Failed to update project: ${updateError?.message}`);
    }

    return JSON.stringify({
      success: true,
      message: `Project "${updated.name}" updated successfully.`,
      project: updated,
    }, null, 2);
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : String(err);
    return JSON.stringify({ success: false, error: msg }, null, 2);
  }
}
