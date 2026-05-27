<!--
Sync Impact Report
Version change: template -> 1.0.0
Modified principles:
- PRINCIPLE_1_NAME -> I. Student-Centered Simplicity
- PRINCIPLE_2_NAME -> II. Spec-Driven Delivery
- PRINCIPLE_3_NAME -> III. REST API Contract First
- PRINCIPLE_4_NAME -> IV. Modular TypeScript and Python Architecture
- PRINCIPLE_5_NAME -> V. Data Integrity and Task Accountability
Added sections:
- Technology Constraints
- Delivery Workflow and Quality Gates
Removed sections:
- None
Templates requiring updates:
- .specify/templates/plan-template.md: updated
- .specify/templates/spec-template.md: updated
- .specify/templates/tasks-template.md: updated
- .specify/templates/commands/*.md: pending; directory not present
Follow-up TODOs:
- None
-->
# TaskCampus Constitution

## Core Principles

### I. Student-Centered Simplicity
TaskCampus MUST keep the primary student workflows clear, direct, and fast:
create academic tasks, review them, update progress, filter by useful fields,
delete obsolete tasks, and understand workload from the dashboard summary. UI
choices MUST favor readable labels, predictable forms, and minimal navigation
over decorative complexity. Rationale: the application exists to reduce student
planning friction, not to add another system students must study.

### II. Spec-Driven Delivery
Every feature MUST begin with an explicit specification before implementation.
Plans and tasks MUST trace back to user scenarios, functional requirements,
REST contracts, data entities, and measurable success criteria. Changes that
alter behavior MUST update the relevant spec artifacts in the same work cycle.
Rationale: the project is an academic demonstration of Spec Driven Development,
so the specification is a required source of truth.

### III. REST API Contract First
Backend behavior MUST be exposed through JSON over HTTP using FastAPI REST
endpoints. Task management MUST include GET /tasks, GET /tasks/{id},
POST /tasks, PUT /tasks/{id}, DELETE /tasks/{id}, and GET /tasks/summary unless
a feature spec explicitly narrows scope. API contracts MUST define request and
response shapes, validation errors, and status codes before endpoint
implementation. Rationale: frontend/backend communication and API clarity are
core project outcomes.

### IV. Modular TypeScript and Python Architecture
Frontend code MUST use HTML5, TypeScript, and Tailwind CSS with clear separation
between UI behavior, API access, and reusable presentation concerns. Backend
code MUST use Python and FastAPI with separate modules for API routes, models,
services, database access, and configuration. Cross-layer shortcuts that couple
frontend UI details directly to database behavior are prohibited. Rationale:
modularity keeps the application maintainable and easy to evaluate.

### V. Data Integrity and Task Accountability
Academic tasks MUST preserve the required fields: title, description, subject,
due date, priority, and status. MongoDB persistence MUST validate required task
data at the application boundary and protect task identifiers from accidental
overwrite. Filtering MUST support status, priority, and subject. Dashboard
summary data MUST accurately report total tasks, pending tasks, completed
tasks, and high priority tasks from the same persisted task source. Rationale:
students rely on task data to make deadline and workload decisions.

## Technology Constraints

The project MUST use the following baseline architecture unless amended by this
constitution:

- Frontend: HTML5, TypeScript, and Tailwind CSS.
- Backend: Python with FastAPI.
- Database: MongoDB using a task collection or equivalent documented
  collection structure.
- Communication: JSON over HTTP REST API.
- Version control: Git and GitHub using branches, pull requests, and meaningful
  commits.

Installation and execution documentation MUST be maintained for the frontend,
backend, database configuration, and local development workflow.

## Delivery Workflow and Quality Gates

Plans MUST document the selected frontend/backend project structure, REST
contracts, MongoDB data model, and local run commands before implementation
tasks are generated. Tasks MUST be organized by independently testable user
stories and include contract or integration tests for API behavior that creates,
reads, updates, deletes, filters, or summarizes task data. Pull requests MUST
show constitution compliance, include relevant spec updates, and avoid merging
implementation that cannot be run from documented setup steps.

## Governance

This constitution supersedes conflicting project practices. Amendments MUST
include a documented reason, a semantic version change, and updates to affected
templates or runtime guidance. Compliance MUST be reviewed during planning,
task generation, and pull request review.

Versioning policy:

- MAJOR: backward-incompatible governance changes, removed principles, or
  redefined mandatory architecture.
- MINOR: new principles, new required sections, or materially expanded
  project rules.
- PATCH: clarifications, wording fixes, or non-semantic refinements.

**Version**: 1.0.0 | **Ratified**: 2026-05-27 | **Last Amended**: 2026-05-27
