from datetime import UTC, datetime
import re
from typing import Any

from bson import ObjectId
from fastapi import HTTPException, status
from motor.motor_asyncio import AsyncIOMotorCollection

from src.models.task import TaskCreate, TaskPriority, TaskRead, TaskStatus, TaskSummary, TaskUpdate


class TaskService:
    def __init__(self, collection: AsyncIOMotorCollection) -> None:
        self.collection = collection

    async def list_tasks(
        self,
        status: TaskStatus | None = None,
        priority: TaskPriority | None = None,
        subject: str | None = None,
    ) -> list[TaskRead]:
        query: dict[str, Any] = {}
        if status is not None:
            query["status"] = status.value
        if priority is not None:
            query["priority"] = priority.value
        if subject:
            query["subject"] = {"$regex": f"^{re.escape(subject.strip())}$", "$options": "i"}

        cursor = self.collection.find(query).sort("due_date", 1)
        return [self._document_to_task(document) async for document in cursor]

    async def create_task(self, payload: TaskCreate) -> TaskRead:
        now = datetime.now(UTC)
        document = payload.model_dump(mode="json")
        document["created_at"] = now
        document["updated_at"] = now

        result = await self.collection.insert_one(document)
        created = await self.collection.find_one({"_id": result.inserted_id})
        if created is None:
            raise HTTPException(
                status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
                detail="Task was created but could not be retrieved",
            )
        return self._document_to_task(created)

    async def get_task(self, task_id: str) -> TaskRead:
        document = await self.collection.find_one({"_id": self._object_id(task_id)})
        if document is None:
            raise self._not_found()
        return self._document_to_task(document)

    async def update_task(self, task_id: str, payload: TaskUpdate) -> TaskRead:
        object_id = self._object_id(task_id)
        updates = payload.model_dump(mode="json")
        updates["updated_at"] = datetime.now(UTC)

        result = await self.collection.update_one({"_id": object_id}, {"$set": updates})
        if result.matched_count == 0:
            raise self._not_found()

        updated = await self.collection.find_one({"_id": object_id})
        if updated is None:
            raise self._not_found()
        return self._document_to_task(updated)

    async def delete_task(self, task_id: str) -> None:
        result = await self.collection.delete_one({"_id": self._object_id(task_id)})
        if result.deleted_count == 0:
            raise self._not_found()

    async def get_summary(self) -> TaskSummary:
        total_tasks = await self.collection.count_documents({})
        pending_tasks = await self.collection.count_documents({"status": TaskStatus.pending.value})
        completed_tasks = await self.collection.count_documents({"status": TaskStatus.completed.value})
        high_priority_tasks = await self.collection.count_documents({"priority": TaskPriority.high.value})

        return TaskSummary(
            total_tasks=total_tasks,
            pending_tasks=pending_tasks,
            completed_tasks=completed_tasks,
            high_priority_tasks=high_priority_tasks,
        )

    def _document_to_task(self, document: dict[str, Any]) -> TaskRead:
        return TaskRead(
            id=str(document["_id"]),
            title=document["title"],
            description=document.get("description", ""),
            subject=document["subject"],
            due_date=document["due_date"],
            priority=document["priority"],
            status=document["status"],
            created_at=document["created_at"],
            updated_at=document["updated_at"],
        )

    def _object_id(self, task_id: str) -> ObjectId:
        if not ObjectId.is_valid(task_id):
            raise self._not_found()
        return ObjectId(task_id)

    def _not_found(self) -> HTTPException:
        return HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Task was not found")
