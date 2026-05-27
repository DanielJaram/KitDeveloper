# Data Model: Academic Task Management

## Entity: Task

Represents an academic responsibility tracked by a student.

### Fields

| Field | Type | Required | Rules |
|-------|------|----------|-------|
| id | string | Yes | Generated identifier; immutable after creation |
| title | string | Yes | Non-empty; trimmed; displayed in task list |
| description | string | No | Optional detail text; trimmed when provided |
| subject | string | Yes | Non-empty; trimmed; used for subject filtering |
| due_date | date | Yes | Valid calendar date; past dates are allowed with visible task state |
| priority | string | Yes | One of `high`, `medium`, `low` |
| status | string | Yes | One of `pending`, `completed` |
| created_at | datetime | Yes | Set when task is created |
| updated_at | datetime | Yes | Set when task is created or changed |

### Validation Rules

- Title, subject, due date, priority, and status are required.
- Description may be empty but must be stored as a string.
- Priority values are limited to `high`, `medium`, and `low`.
- Status values are limited to `pending` and `completed`.
- The generated identifier cannot be changed by update requests.
- Long text values must be accepted without breaking the UI; exact storage
  limits can be set conservatively during implementation.

### State Transitions

```text
pending -> completed
completed -> pending
```

Students may correct task status in either direction.

## Entity: Dashboard Summary

Calculated from the current task collection.

### Fields

| Field | Type | Source |
|-------|------|--------|
| total_tasks | integer | Count of all tasks |
| pending_tasks | integer | Count of tasks where status is `pending` |
| completed_tasks | integer | Count of tasks where status is `completed` |
| high_priority_tasks | integer | Count of tasks where priority is `high` |

### Validation Rules

- Counts must never be negative.
- Counts must reflect the same persisted task source used by the task list.
- Deleted tasks must not be included.

## Entity: Filter Criteria

Represents the student's current filter selection.

### Fields

| Field | Type | Required | Rules |
|-------|------|----------|-------|
| status | string | No | Must match a valid status when present |
| priority | string | No | Must match a valid priority when present |
| subject | string | No | Must match or search by task subject when present |

### Validation Rules

- First release supports one filter category at a time.
- Empty filters return all tasks.
- Filters with no matches return an empty task list and do not change stored
  task data.
