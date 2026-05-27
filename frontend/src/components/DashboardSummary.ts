import type { TaskSummary } from "../services/tasksApi.js";

const items: Array<[keyof TaskSummary, string]> = [
  ["total_tasks", "Total"],
  ["pending_tasks", "Pending"],
  ["completed_tasks", "Completed"],
  ["high_priority_tasks", "High priority"]
];

export function renderDashboardSummary(summary: TaskSummary): string {
  return `
    <section class="grid gap-3 sm:grid-cols-2 xl:grid-cols-4" aria-label="Dashboard summary">
      ${items
        .map(
          ([key, label]) => `
            <article class="panel rounded p-4">
              <p class="label">${label}</p>
              <p class="mt-2 text-3xl font-bold text-slate-950">${summary[key]}</p>
            </article>
          `
        )
        .join("")}
    </section>
  `;
}
