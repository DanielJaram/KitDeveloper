export type TaskPriority = "high" | "medium" | "low";
export type TaskStatus = "pending" | "completed";

export type TaskPayload = {
  title: string;
  description: string;
  subject: string;
  due_date: string;
  priority: TaskPriority;
  status: TaskStatus;
};

export type Task = TaskPayload & {
  id: string;
  created_at: string;
  updated_at: string;
};

export type TaskSummary = {
  total_tasks: number;
  pending_tasks: number;
  completed_tasks: number;
  high_priority_tasks: number;
};

export type TaskFilters = {
  status?: TaskStatus;
  priority?: TaskPriority;
  subject?: string;
};

const DEFAULT_API_BASE = "http://localhost:8000";
const API_BASE_KEY = "taskcampus.apiBase";

export function getApiBase(): string {
  return localStorage.getItem(API_BASE_KEY) || DEFAULT_API_BASE;
}

export function setApiBase(value: string): void {
  localStorage.setItem(API_BASE_KEY, value.replace(/\/+$/, ""));
}

export async function listTasks(filters: TaskFilters = {}): Promise<Task[]> {
  const params = new URLSearchParams();
  if (filters.status) params.set("status", filters.status);
  if (filters.priority) params.set("priority", filters.priority);
  if (filters.subject?.trim()) params.set("subject", filters.subject.trim());

  const suffix = params.toString() ? `?${params.toString()}` : "";
  return request<Task[]>(`/tasks${suffix}`);
}

export async function createTask(payload: TaskPayload): Promise<Task> {
  return request<Task>("/tasks", {
    method: "POST",
    body: JSON.stringify(payload)
  });
}

export async function updateTask(id: string, payload: TaskPayload): Promise<Task> {
  return request<Task>(`/tasks/${encodeURIComponent(id)}`, {
    method: "PUT",
    body: JSON.stringify(payload)
  });
}

export async function deleteTask(id: string): Promise<void> {
  await request<void>(`/tasks/${encodeURIComponent(id)}`, { method: "DELETE" });
}

export async function getSummary(): Promise<TaskSummary> {
  return request<TaskSummary>("/tasks/summary");
}

async function request<T>(path: string, init: RequestInit = {}): Promise<T> {
  const response = await fetch(`${getApiBase()}${path}`, {
    headers: {
      "Content-Type": "application/json",
      ...(init.headers || {})
    },
    ...init
  });

  if (response.status === 204) return undefined as T;

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    const detail = typeof data.detail === "string" ? data.detail : "Request failed";
    throw new Error(detail);
  }

  return data as T;
}
