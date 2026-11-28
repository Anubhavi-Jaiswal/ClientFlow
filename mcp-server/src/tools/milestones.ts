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

// ─── add_milestone ────────────────────────────────────────────────────────────
export async function addMilestone(args: {
  project_id: string;
  user_email: string;
  title: string;
  description?: string;
  due_date?: string;
  sort_order?: number;
}): Promise<string> {
  console.log('[add_milestone]', args);

  try {
    const userId = await getUserId(args.user_email);

    // Verify project ownership
    const { data: project, error: projectError } = await supabase
      .from('projects')
      .select('id, name')
      .eq('id', args.project_id)
      .eq('user_id', userId)
      .single();

    if (projectError || !project) {
      throw new Error('Project not found or access denied');
    }

    const { data: milestone, error } = await supabase
      .from('milestones')
      .insert({
        project_id: args.project_id,
        title: args.title,
        description: args.description ?? '',
        due_date: args.due_date ?? null,
        sort_order: args.sort_order ?? 0,
        status: 'pending',
      })
      .select()
      .single();

    if (error || !milestone) {
      throw new Error(`Failed to create milestone: ${error?.message}`);
    }

    return JSON.stringify({
      success: true,
      message: `Milestone "${milestone.title}" added to project "${project.name}".`,
      milestone,
    }, null, 2);
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : String(err);
    return JSON.stringify({ success: false, error: msg }, null, 2);
  }
}
