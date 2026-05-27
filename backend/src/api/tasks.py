from typing import Annotated

from fastapi import APIRouter, Depends, Query, Response, status

from src.db.mongodb import get_task_collection
from src.models.task import TaskCreate, TaskPriority, TaskRead, TaskStatus, TaskSummary, TaskUpdate
from src.services.task_service import TaskService

router = APIRouter(prefix="/tasks", tags=["tasks"])


def get_task_service(collection=Depends(get_task_collection)) -> TaskService:
    return TaskService(collection)


@router.get("/summary", response_model=TaskSummary)
async def get_task_summary(service: Annotated[TaskService, Depends(get_task_service)]) -> TaskSummary:
    return await service.get_summary()


@router.get("", response_model=list[TaskRead])
async def list_tasks(
    service: Annotated[TaskService, Depends(get_task_service)],
    status_filter: Annotated[TaskStatus | None, Query(alias="status")] = None,
    priority: TaskPriority | None = None,
    subject: str | None = None,
) -> list[TaskRead]:
    return await service.list_tasks(status=status_filter, priority=priority, subject=subject)


@router.post("", response_model=TaskRead, status_code=status.HTTP_201_CREATED)
async def create_task(
    payload: TaskCreate,
    service: Annotated[TaskService, Depends(get_task_service)],
) -> TaskRead:
    return await service.create_task(payload)


@router.get("/{task_id}", response_model=TaskRead)
async def get_task(
    task_id: str,
    service: Annotated[TaskService, Depends(get_task_service)],
) -> TaskRead:
    return await service.get_task(task_id)


@router.put("/{task_id}", response_model=TaskRead)
async def update_task(
    task_id: str,
    payload: TaskUpdate,
    service: Annotated[TaskService, Depends(get_task_service)],
) -> TaskRead:
    return await service.update_task(task_id, payload)


@router.delete("/{task_id}", status_code=status.HTTP_204_NO_CONTENT)
async def delete_task(
    task_id: str,
    service: Annotated[TaskService, Depends(get_task_service)],
) -> Response:
    await service.delete_task(task_id)
    return Response(status_code=status.HTTP_204_NO_CONTENT)
