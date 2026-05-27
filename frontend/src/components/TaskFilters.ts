import type { TaskFilters } from "../services/tasksApi.js";

export function renderTaskFilters(filters: TaskFilters): string {
  return `
    <section class="panel rounded p-4" aria-label="Task filters">
      <div class="grid gap-3 md:grid-cols-[1fr_1fr_1fr_auto] md:items-end">
        <label class="block">
          <span class="label">Status</span>
          <select id="filter-status" class="field mt-1">
            <option value="">All</option>
            <option value="pending" ${filters.status === "pending" ? "selected" : ""}>Pending</option>
            <option value="completed" ${filters.status === "completed" ? "selected" : ""}>Completed</option>
          </select>
        </label>
        <label class="block">
          <span class="label">Priority</span>
          <select id="filter-priority" class="field mt-1">
            <option value="">All</option>
            <option value="high" ${filters.priority === "high" ? "selected" : ""}>High</option>
            <option value="medium" ${filters.priority === "medium" ? "selected" : ""}>Medium</option>
            <option value="low" ${filters.priority === "low" ? "selected" : ""}>Low</option>
          </select>
        </label>
        <label class="block">
          <span class="label">Subject</span>
          <input id="filter-subject" class="field mt-1" type="search" value="${escapeHtml(filters.subject || "")}" />
        </label>
        <button id="clear-filters" class="btn btn-secondary" type="button">Clear</button>
      </div>
    </section>
  `;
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
