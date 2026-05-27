from collections.abc import AsyncIterator

from motor.motor_asyncio import AsyncIOMotorClient, AsyncIOMotorCollection

from src.core.config import settings

client = AsyncIOMotorClient(settings.mongodb_uri)
database = client[settings.mongodb_db]


async def get_task_collection() -> AsyncIterator[AsyncIOMotorCollection]:
    yield database[settings.mongodb_tasks_collection]


async def close_mongodb_connection() -> None:
    client.close()
