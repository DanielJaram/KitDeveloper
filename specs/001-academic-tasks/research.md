# Research: Academic Task Management

## Decision: Use FastAPI with Pydantic validation for the backend contract

**Rationale**: FastAPI matches the constitution, provides clear JSON REST
endpoint definitions, and integrates naturally with request/response validation
for task data.

**Alternatives considered**:

- Flask: simpler baseline but would require more manual validation and contract
  conventions.
- Django: more framework surface than needed for a small task-management API.

## Decision: Use MongoDB with an application-level task schema

**Rationale**: MongoDB matches the constitution and supports a straightforward
task collection. Required fields and allowed values will be enforced in backend
models and services so persisted task data remains consistent.

**Alternatives considered**:

- Relational database: unnecessary for this first release because task data has
  simple document-shaped attributes.
- Browser-only storage: would not satisfy the backend and persistence goals.

## Decision: Represent task status and priority as constrained string values

**Rationale**: The spec requires filtering by status and priority. Constrained
values keep filtering predictable and support accurate dashboard counts.

**Alternatives considered**:

- Free-text status and priority: flexible but would cause inconsistent filters
  and summary results.
- Numeric priority only: compact but less clear for students and UI labels.

## Decision: Apply one filter category at a time in the first release

**Rationale**: The spec assumption limits first-release filtering to one
category at a time. This keeps the UI simple while still satisfying status,
priority, and subject filtering.

**Alternatives considered**:

- Combined filters: useful later, but adds UI state and acceptance complexity
  beyond the initial scope.

## Decision: Keep the frontend as a small TypeScript/Tailwind app

**Rationale**: The constitution requires HTML5, TypeScript, and Tailwind CSS.
The feature can be delivered with focused components for form, list, filters,
and summary without adding a large framework requirement.

**Alternatives considered**:

- Full SPA framework: useful for larger applications, but unnecessary for the
  current workflow size.
- Plain JavaScript: would not satisfy the TypeScript requirement.
