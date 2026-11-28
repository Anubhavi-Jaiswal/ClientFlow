const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001';

function getToken(): string | null {
  return localStorage.getItem('token');
}

function getHeaders(): HeadersInit {
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
  };
  const token = getToken();
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }
  return headers;
}

async function handleResponse<T>(res: Response): Promise<T> {
  if (!res.ok) {
    let errorMsg = `HTTP error ${res.status}`;
    try {
      const data = await res.json();
      errorMsg = data.error || data.message || errorMsg;
    } catch {
      // ignore parse errors
    }
    throw new Error(errorMsg);
  }
  return res.json() as Promise<T>;
}

async function get<T>(path: string): Promise<T> {
  const res = await fetch(`${API_URL}${path}`, {
    method: 'GET',
    headers: getHeaders(),
  });
  return handleResponse<T>(res);
}

async function post<T>(path: string, body: unknown): Promise<T> {
  const res = await fetch(`${API_URL}${path}`, {
    method: 'POST',
    headers: getHeaders(),
    body: JSON.stringify(body),
  });
  return handleResponse<T>(res);
}

async function put<T>(path: string, body: unknown): Promise<T> {
  const res = await fetch(`${API_URL}${path}`, {
    method: 'PUT',
    headers: getHeaders(),
    body: JSON.stringify(body),
  });
  return handleResponse<T>(res);
}

async function del<T>(path: string): Promise<T> {
  const res = await fetch(`${API_URL}${path}`, {
    method: 'DELETE',
    headers: getHeaders(),
  });
  return handleResponse<T>(res);
}

// Auth
export interface AuthResponse {
  token: string;
  user: {
    id: string;
    email: string;
    name: string;
  };
}

// API exports
export const auth = {
  login: (email: string, password: string) =>
    post<AuthResponse>('/api/auth/login', { email, password }),
  register: (email: string, password: string, name: string) =>
    post<AuthResponse>('/api/auth/register', { email, password, name }),
};

function normalizeProject<T extends Record<string, any>>(p: T): T {
  return {
    ...p,
    total_tasks: p.total_tasks ?? p.totalTasks ?? 0,
    done_tasks: p.done_tasks ?? p.doneTasks ?? 0,
    completion_percentage: p.completion_percentage ?? p.completionPercentage ?? 0,
  };
}

export const projects = {
  list: async () => {
    const res = await get<{ projects: Project[] }>('/api/projects');
    return (res.projects || []).map(normalizeProject);
  },
  create: async (data: Partial<Project>) => {
    const res = await post<{ project: Project }>('/api/projects', data);
    return normalizeProject(res.project);
  },
  get: async (id: string) => {
    const res = await get<{ project: ProjectDetail }>(`/api/projects/${id}`);
    return normalizeProject(res.project);
  },
  update: async (id: string, data: Partial<Project>) => {
    const res = await put<{ project: Project }>(`/api/projects/${id}`, data);
    return normalizeProject(res.project);
  },
  delete: (id: string) => del<{ success: boolean }>(`/api/projects/${id}`),
};

export const milestones = {
  create: async (data: Partial<Milestone>) => {
    const res = await post<{ milestone: Milestone }>('/api/milestones', data);
    return res.milestone;
  },
  update: async (id: string, data: Partial<Milestone>) => {
    const res = await put<{ milestone: Milestone }>(`/api/milestones/${id}`, data);
    return res.milestone;
  },
  delete: (id: string) => del<{ success: boolean }>(`/api/milestones/${id}`),
};

export const tasks = {
  create: async (data: Partial<Task>) => {
    const res = await post<{ task: Task }>('/api/tasks', data);
    return res.task;
  },
  update: async (id: string, data: Partial<Task>) => {
    const res = await put<{ task: Task }>(`/api/tasks/${id}`, data);
    return res.task;
  },
  delete: (id: string) => del<{ success: boolean }>(`/api/tasks/${id}`),
};

export const publicApi = {
  getProject: async (publicId: string) => {
    const res = await get<{ project: PublicProject }>(`/api/public/${publicId}`);
    return normalizeProject(res.project);
  },
};

// Types (also exported from here for convenience)
export interface Project {
  id: string;
  user_id: string;
  name: string;
  client_name: string;
  description: string;
  deadline: string | null;
  status: 'planning' | 'in_progress' | 'completed' | 'on_hold';
  public_id: string;
  created_at: string;
  updated_at: string;
  total_tasks?: number;
  done_tasks?: number;
  completion_percentage?: number;
}

export interface Milestone {
  id: string;
  project_id: string;
  title: string;
  description: string;
  due_date: string | null;
  status: 'pending' | 'in_progress' | 'completed';
  sort_order: number;
  created_at: string;
  tasks?: Task[];
}

export interface Task {
  id: string;
  project_id: string;
  milestone_id: string | null;
  title: string;
  description: string;
  status: 'todo' | 'in_progress' | 'done';
  priority: 'low' | 'medium' | 'high';
  due_date: string | null;
  assigned_to: string | null;
  created_at: string;
  updated_at: string;
}

export interface ProjectDetail extends Project {
  milestones: Milestone[];
  tasks: Task[];
}

export interface PublicProject {
  id: string;
  name: string;
  client_name: string;
  description: string;
  deadline: string | null;
  status: string;
  milestones: (Milestone & { tasks: Task[] })[];
  total_tasks: number;
  done_tasks: number;
  completion_percentage: number;
}
