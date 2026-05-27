from datetime import date, datetime
from enum import StrEnum

from pydantic import BaseModel, ConfigDict, Field, field_validator


class TaskPriority(StrEnum):
    high = "high"
    medium = "medium"
    low = "low"


class TaskStatus(StrEnum):
    pending = "pending"
    completed = "completed"


class TaskBase(BaseModel):
    title: str = Field(..., min_length=1)
    description: str = ""
    subject: str = Field(..., min_length=1)
    due_date: date
    priority: TaskPriority
    status: TaskStatus

    @field_validator("title", "description", "subject")
    @classmethod
    def trim_text(cls, value: str) -> str:
        return value.strip()

    @field_validator("title", "subject")
    @classmethod
    def require_non_blank(cls, value: str) -> str:
        if not value:
            raise ValueError("Value must not be blank")
        return value


class TaskCreate(TaskBase):
    pass


class TaskUpdate(TaskBase):
    pass


class TaskRead(TaskBase):
    id: str
    created_at: datetime
    updated_at: datetime

    model_config = ConfigDict(from_attributes=True)


class TaskSummary(BaseModel):
    total_tasks: int = Field(..., ge=0)
    pending_tasks: int = Field(..., ge=0)
    completed_tasks: int = Field(..., ge=0)
    high_priority_tasks: int = Field(..., ge=0)
