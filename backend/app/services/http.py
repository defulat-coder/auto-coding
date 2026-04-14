import httpx

from app.core.config import get_settings


def get_async_http_client() -> httpx.AsyncClient:
    settings = get_settings()
    return httpx.AsyncClient(timeout=settings.http_timeout_seconds)
