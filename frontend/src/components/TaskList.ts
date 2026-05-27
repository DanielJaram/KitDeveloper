import type { Task } from "../services/tasksApi.js";

const priorityClass: Record<Task["priority"], string> = {
  high: "border-red-200 bg-red-50 text-red-800",
  medium: "border-amber-200 bg-amber-50 text-amber-800",
  low: "border-sky-200 bg-sky-50 text-sky-800"
};

const statusClass: Record<Task["status"], string> = {
  pending: "border-slate-300 bg-slate-100 text-slate-800",
  completed: "border-emerald-200 bg-emerald-50 text-emerald-800"
};

export function renderTaskList(tasks: Task[]): string {
  if (tasks.length === 0) {
    return `
      <section class="panel rounded p-8 text-center" aria-label="Task list">
        <h2 class="text-lg font-semibold">No tasks found</h2>
      </section>
    `;
  }

  return `
    <section class="panel overflow-hidden rounded" aria-label="Task list">
      <div class="overflow-x-auto">
        <table class="min-w-full border-collapse text-left text-sm">
          <thead class="bg-slate-100 text-xs uppercase text-slate-600">
            <tr>
              <th class="px-4 py-3">Task</th>
              <th class="px-4 py-3">Subject</th>
              <th class="px-4 py-3">Due</th>
              <th class="px-4 py-3">Priority</th>
              <th class="px-4 py-3">Status</th>
              <th class="px-4 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-200">
            ${tasks.map(renderTaskRow).join("")}
          </tbody>
        </table>
      </div>
    </section>
  `;
}

function renderTaskRow(task: Task): string {
  const nextStatus = task.status === "completed" ? "pending" : "completed";
  const statusLabel = task.status === "completed" ? "Reopen" : "Complete";
  return `
    <tr class="align-top">
      <td class="max-w-xs px-4 py-3">
        <p class="font-semibold text-slate-950">${escapeHtml(task.title)}</p>
        <p class="mt-1 line-clamp-2 text-slate-600">${escapeHtml(task.description)}</p>
      </td>
      <td class="px-4 py-3">${escapeHtml(task.subject)}</td>
      <td class="px-4 py-3 whitespace-nowrap">${formatDate(task.due_date)}</td>
      <td class="px-4 py-3">
        <span class="inline-flex rounded border px-2 py-1 text-xs font-semibold ${priorityClass[task.priority]}">${task.priority}</span>
      </td>
      <td class="px-4 py-3">
        <span class="inline-flex rounded border px-2 py-1 text-xs font-semibold ${statusClass[task.status]}">${task.status}</span>
      </td>
      <td class="px-4 py-3">
        <div class="flex flex-wrap justify-end gap-2">
          <button class="btn btn-secondary min-h-9 px-2 py-1" data-action="toggle" data-id="${task.id}" data-status="${nextStatus}" type="button">${statusLabel}</button>
          <button class="btn btn-secondary min-h-9 px-2 py-1" data-action="edit" data-id="${task.id}" type="button">Edit</button>
          <button class="btn btn-danger min-h-9 px-2 py-1" data-action="delete" data-id="${task.id}" type="button">Delete</button>
        </div>
      </td>
    </tr>
  `;
}

function formatDate(value: string): string {
  return new Intl.DateTimeFormat(undefined, { dateStyle: "medium" }).format(new Date(`${value}T00:00:00`));
}

function escapeHtml(value: string): string {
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
