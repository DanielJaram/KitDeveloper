import { renderDashboardSummary } from "../components/DashboardSummary.js";
import { renderTaskFilters } from "../components/TaskFilters.js";
import { readTaskForm, renderTaskForm } from "../components/TaskForm.js";
import { renderTaskList } from "../components/TaskList.js";
import {
  createTask,
  deleteTask,
  getApiBase,
  getSummary,
  listTasks,
  setApiBase,
  updateTask,
  type Task,
  type TaskFilters,
  type TaskPayload,
  type TaskPriority,
  type TaskStatus,
  type TaskSummary
} from "../services/tasksApi.js";

type AppState = {
  tasks: Task[];
  summary: TaskSummary;
  filters: TaskFilters;
  editingTask: Task | null;
  message: string;
  error: string;
  loading: boolean;
};

const emptySummary: TaskSummary = {
  total_tasks: 0,
  pending_tasks: 0,
  completed_tasks: 0,
  high_priority_tasks: 0
};

export class TaskCampusApp {
  private state: AppState = {
    tasks: [],
    summary: emptySummary,
    filters: {},
    editingTask: null,
    message: "",
    error: "",
    loading: false
  };

  constructor(private readonly root: HTMLElement) {}

  async start(): Promise<void> {
    this.render();
    await this.refresh();
  }

  private async refresh(): Promise<void> {
    await this.withLoading(async () => {
      const [tasks, summary] = await Promise.all([listTasks(this.state.filters), getSummary()]);
      this.state.tasks = tasks;
      this.state.summary = summary;
    });
  }

  private render(): void {
    this.root.innerHTML = `
      <div class="mx-auto flex w-full max-w-7xl flex-col gap-5 px-4 py-5 sm:px-6 lg:px-8">
        <header class="flex flex-col gap-3 border-b border-slate-200 pb-4 md:flex-row md:items-end md:justify-between">
          <div>
            <h1 class="text-2xl font-bold tracking-normal sm:text-3xl">TaskCampus</h1>
            <p class="mt-1 text-sm text-slate-600">Academic tasks</p>
          </div>
          <label class="block w-full md:w-80">
            <span class="label">API URL</span>
            <input id="api-base" class="field mt-1" type="url" value="${getApiBase()}" />
          </label>
        </header>

        ${renderDashboardSummary(this.state.summary)}

        <div class="grid gap-5 lg:grid-cols-[minmax(300px,380px)_1fr] lg:items-start">
          <aside class="lg:sticky lg:top-5">${renderTaskForm(this.state.editingTask)}</aside>
          <section class="flex flex-col gap-4">
            ${this.renderAlert()}
            ${renderTaskFilters(this.state.filters)}
            ${this.state.loading ? '<div class="panel rounded p-4 text-sm text-slate-600">Loading...</div>' : ""}
            ${renderTaskList(this.state.tasks)}
          </section>
        </div>
      </div>
    `;

    this.bindEvents();
  }

  private bindEvents(): void {
    document.getElementById("task-form")?.addEventListener("submit", (event) => {
      event.preventDefault();
      void this.saveTask();
    });

    document.getElementById("cancel-edit")?.addEventListener("click", () => {
      this.state.editingTask = null;
      this.clearMessages();
      this.render();
    });

    document.getElementById("api-base")?.addEventListener("change", (event) => {
      const input = event.target as HTMLInputElement;
      setApiBase(input.value);
      void this.refresh();
    });

    document.getElementById("filter-status")?.addEventListener("change", (event) => {
      const status = this.readOptional(event, ["pending", "completed"]) as TaskStatus | undefined;
      this.state.filters = status ? { status } : {};
      void this.refresh();
    });

    document.getElementById("filter-priority")?.addEventListener("change", (event) => {
      const priority = this.readOptional(event, ["high", "medium", "low"]) as TaskPriority | undefined;
      this.state.filters = priority ? { priority } : {};
      void this.refresh();
    });

    document.getElementById("filter-subject")?.addEventListener("change", (event) => {
      const input = event.target as HTMLInputElement;
      this.state.filters = input.value.trim() ? { subject: input.value.trim() } : {};
      void this.refresh();
    });

    document.getElementById("clear-filters")?.addEventListener("click", () => {
      this.state.filters = {};
      void this.refresh();
    });

    this.root.querySelectorAll<HTMLButtonElement>("[data-action]").forEach((button) => {
      button.addEventListener("click", () => void this.handleTaskAction(button));
    });
  }

  private async saveTask(): Promise<void> {
    const payload = readTaskForm();
    if (!payload.title || !payload.subject || !payload.due_date) {
      this.state.error = "Title, subject, and due date are required.";
      this.state.message = "";
      this.render();
      return;
    }

    await this.withLoading(async () => {
      if (this.state.editingTask) {
        await updateTask(this.state.editingTask.id, payload);
        this.state.message = "Task updated.";
      } else {
        await createTask(payload);
        this.state.message = "Task created.";
      }
      this.state.editingTask = null;
      const [tasks, summary] = await Promise.all([listTasks(this.state.filters), getSummary()]);
      this.state.tasks = tasks;
      this.state.summary = summary;
    });
  }

  private async handleTaskAction(button: HTMLButtonElement): Promise<void> {
    const action = button.dataset.action;
    const id = button.dataset.id;
    const task = this.state.tasks.find((item) => item.id === id);
    if (!action || !id || !task) return;

    if (action === "edit") {
      this.state.editingTask = task;
      this.clearMessages();
      this.render();
      return;
    }

    if (action === "delete") {
      if (!confirm(`Delete "${task.title}"?`)) return;
      await this.withLoading(async () => {
        await deleteTask(id);
        this.state.message = "Task deleted.";
        const [tasks, summary] = await Promise.all([listTasks(this.state.filters), getSummary()]);
        this.state.tasks = tasks;
        this.state.summary = summary;
      });
      return;
    }

    if (action === "toggle") {
      const nextStatus = button.dataset.status as TaskStatus;
      const payload: TaskPayload = { ...task, status: nextStatus };
      await this.withLoading(async () => {
        await updateTask(id, payload);
        this.state.message = nextStatus === "completed" ? "Task completed." : "Task reopened.";
        const [tasks, summary] = await Promise.all([listTasks(this.state.filters), getSummary()]);
        this.state.tasks = tasks;
        this.state.summary = summary;
      });
    }
  }

  private async withLoading(work: () => Promise<void>): Promise<void> {
    this.state.loading = true;
    this.state.error = "";
    this.render();
    try {
      await work();
    } catch (error) {
      this.state.error = error instanceof Error ? error.message : "Something went wrong.";
      this.state.message = "";
    } finally {
      this.state.loading = false;
      this.render();
    }
  }

  private renderAlert(): string {
    if (this.state.error) {
      return `<div class="rounded border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-800">${this.escape(this.state.error)}</div>`;
    }
    if (this.state.message) {
      return `<div class="rounded border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-800">${this.escape(this.state.message)}</div>`;
    }
    return "";
  }

  private clearMessages(): void {
    this.state.error = "";
    this.state.message = "";
  }

  private readOptional(event: Event, allowed: string[]): string | undefined {
    const value = (event.target as HTMLSelectElement).value;
    return allowed.includes(value) ? value : undefined;
  }

  private escape(value: string): string {
    return value.replace(/[&<>"']/g, (char) => {
      const escapes: Record<string, string> = {
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
      };
      return escapes[char] || char;
    });
  }
}
