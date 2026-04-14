from contextlib import asynccontextmanager

from fastapi import FastAPI
from loguru import logger

from app.api.routes import router
from app.core.config import get_settings
from app.core.logging import configure_logging


@asynccontextmanager
async def lifespan(_: FastAPI):
    settings = get_settings()
    configure_logging()
    logger.info("Starting {} in {}", settings.app_name, settings.app_env)
    yield
    logger.info("Stopping {}", settings.app_name)


app = FastAPI(title=get_settings().app_name, lifespan=lifespan)
app.include_router(router)
