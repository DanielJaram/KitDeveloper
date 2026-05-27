from dataclasses import dataclass
import os


@dataclass(frozen=True)
class Settings:
    app_name: str = "TaskCampus API"
    mongodb_uri: str = os.getenv("MONGODB_URI", "mongodb://localhost:27017")
    mongodb_db: str = os.getenv("MONGODB_DB", "taskcampus")
    mongodb_tasks_collection: str = os.getenv("MONGODB_TASKS_COLLECTION", "tasks")


settings = Settings()
