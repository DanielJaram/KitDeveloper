import type { Task, TaskPayload } from "../services/tasksApi.js";

export function renderTaskForm(task: Task | null): string {
  const values: TaskPayload = task
    ? toPayload(task)
    : {
        title: "",
        description: "",
        subject: "",
        due_date: new Date().toISOString().slice(0, 10),
        priority: "medium",
        status: "pending"
      };

  return `
    <section class="panel rounded p-4" aria-label="Task form">
      <div class="mb-4 flex items-center justify-between gap-3">
        <h2 class="text-lg font-semibold">${task ? "Edit task" : "New task"}</h2>
        ${task ? '<button id="cancel-edit" class="btn btn-secondary" type="button">Cancel</button>' : ""}
      </div>
      <form id="task-form" class="grid gap-3">
        <input type="hidden" id="task-id" value="${task?.id || ""}" />
        <label class="block">
          <span class="label">Title</span>
          <input id="task-title" class="field mt-1" type="text" required value="${escapeHtml(values.title)}" />
        </label>
        <label class="block">
          <span class="label">Description</span>
          <textarea id="task-description" class="field mt-1 min-h-24 resize-y">${escapeHtml(values.description)}</textarea>
        </label>
        <div class="grid gap-3 sm:grid-cols-2">
          <label class="block">
            <span class="label">Subject</span>
            <input id="task-subject" class="field mt-1" type="text" required value="${escapeHtml(values.subject)}" />
          </label>
          <label class="block">
            <span class="label">Due date</span>
            <input id="task-due-date" class="field mt-1" type="date" required value="${values.due_date}" />
          </label>
        </div>
        <div class="grid gap-3 sm:grid-cols-2">
          <label class="block">
            <span class="label">Priority</span>
            <select id="task-priority" class="field mt-1">
              <option value="high" ${values.priority === "high" ? "selected" : ""}>High</option>
              <option value="medium" ${values.priority === "medium" ? "selected" : ""}>Medium</option>
              <option value="low" ${values.priority === "low" ? "selected" : ""}>Low</option>
            </select>
          </label>
          <label class="block">
            <span class="label">Status</span>
            <select id="task-status" class="field mt-1">
              <option value="pending" ${values.status === "pending" ? "selected" : ""}>Pending</option>
              <option value="completed" ${values.status === "completed" ? "selected" : ""}>Completed</option>
            </select>
          </label>
        </div>
        <button class="btn btn-primary w-full" type="submit">${task ? "Save changes" : "Create task"}</button>
      </form>
    </section>
  `;
}

export function readTaskForm(): TaskPayload {
  return {
    title: inputValue("task-title"),
    description: inputValue("task-description"),
    subject: inputValue("task-subject"),
    due_date: inputValue("task-due-date"),
    priority: selectValue("task-priority") as TaskPayload["priority"],
    status: selectValue("task-status") as TaskPayload["status"]
  };
}

function toPayload(task: Task): TaskPayload {
  return {
    title: task.title,
    description: task.description,
    subject: task.subject,
    due_date: task.due_date,
    priority: task.priority,
    status: task.status
  };
}

function inputValue(id: string): string {
  const element = document.getElementById(id) as HTMLInputElement | HTMLTextAreaElement | null;
  return element?.value.trim() || "";
}

function selectValue(id: string): string {
  const element = document.getElementById(id) as HTMLSelectElement | null;
  return element?.value || "";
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
