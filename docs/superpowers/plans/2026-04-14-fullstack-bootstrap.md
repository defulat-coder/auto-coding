# Fullstack Bootstrap Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a clean, runnable frontend/backend bootstrap in `/Users/xbjt/auto-coding` using the requested Node and Python stacks.

**Architecture:** Keep the workspace split into two independently managed applications. The frontend is a Vite React app with shared client providers and starter state. The backend is a FastAPI service with configuration, logging, async database plumbing, and a health endpoint that does not depend on database availability.

**Tech Stack:** pnpm, React 19, TypeScript, Vite, Tailwind CSS 4, React Query, Zustand, uv, FastAPI, SQLAlchemy asyncio, aiomysql, Claude Agent SDK, Langfuse, asyncio, httpx, Loguru, pytest

---

### Task 1: Reset Workspace And Root Metadata

**Files:**
- Create: `/Users/xbjt/auto-coding/.gitignore`
- Create: `/Users/xbjt/auto-coding/README.md`
- Delete/Recreate: `/Users/xbjt/auto-coding/frontend`
- Create: `/Users/xbjt/auto-coding/backend`

- [ ] **Step 1: Remove the incomplete frontend directory**

```bash
rm -rf /Users/xbjt/auto-coding/frontend
mkdir -p /Users/xbjt/auto-coding/backend
```

- [ ] **Step 2: Write root ignore rules**

```gitignore
# macOS
.DS_Store

# Node
node_modules
dist

# Python
.venv
__pycache__/
.pytest_cache/
*.pyc

# Env files
.env
.env.*
!.env.example
```

- [ ] **Step 3: Write root README with exact commands**

```md
# auto-coding

## Frontend

```bash
cd /Users/xbjt/auto-coding/frontend
pnpm install
pnpm dev
```

## Backend

```bash
cd /Users/xbjt/auto-coding/backend
uv sync
uv run uvicorn app.main:app --reload
```
```

### Task 2: Scaffold Frontend And Prove Core Wiring

**Files:**
- Create: `/Users/xbjt/auto-coding/frontend/*`
- Modify: `/Users/xbjt/auto-coding/frontend/src/main.tsx`
- Modify: `/Users/xbjt/auto-coding/frontend/src/App.tsx`
- Create: `/Users/xbjt/auto-coding/frontend/src/app/providers.tsx`
- Create: `/Users/xbjt/auto-coding/frontend/src/store/counter.ts`
- Create: `/Users/xbjt/auto-coding/frontend/src/lib/query-client.ts`
- Create: `/Users/xbjt/auto-coding/frontend/src/index.css`

- [ ] **Step 1: Generate the Vite React TypeScript app**

```bash
cd /Users/xbjt/auto-coding
pnpm create vite frontend --template react-ts
cd /Users/xbjt/auto-coding/frontend
pnpm add @tanstack/react-query zustand
pnpm add -D tailwindcss @tailwindcss/vite
```

- [ ] **Step 2: Add Tailwind Vite plugin and CSS import**

```ts
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
});
```

```css
@import "tailwindcss";
```

- [ ] **Step 3: Write a small provider wrapper and state store**

```tsx
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import type { PropsWithChildren } from "react";

const queryClient = new QueryClient();

export function AppProviders({ children }: PropsWithChildren) {
  return <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>;
}
```

```ts
import { create } from "zustand";

type CounterState = {
  count: number;
  increment: () => void;
};

export const useCounterStore = create<CounterState>((set) => ({
  count: 0,
  increment: () => set((state) => ({ count: state.count + 1 })),
}));
```

- [ ] **Step 4: Render a starter page that proves the stack is connected**

```tsx
export default function App() {
  return <main className="min-h-screen bg-neutral-950 text-white">...</main>;
}
```

- [ ] **Step 5: Verify the frontend build**

Run: `cd /Users/xbjt/auto-coding/frontend && pnpm build`

Expected: Vite production build exits with code `0`

### Task 3: Write Backend Smoke Test First

**Files:**
- Create: `/Users/xbjt/auto-coding/backend/tests/test_health.py`

- [ ] **Step 1: Create a failing smoke test for the health endpoint**

```python
from fastapi.testclient import TestClient

from app.main import app


def test_health_endpoint_returns_ok() -> None:
    client = TestClient(app)

    response = client.get("/api/health")

    assert response.status_code == 200
    assert response.json() == {"status": "ok"}
```

- [ ] **Step 2: Run the test and confirm it fails for the expected reason**

Run: `cd /Users/xbjt/auto-coding/backend && uv run pytest tests/test_health.py -q`

Expected: failure because `app.main` or `/api/health` does not exist yet

### Task 4: Scaffold Backend To Make The Smoke Test Pass

**Files:**
- Create: `/Users/xbjt/auto-coding/backend/pyproject.toml`
- Create: `/Users/xbjt/auto-coding/backend/app/__init__.py`
- Create: `/Users/xbjt/auto-coding/backend/app/main.py`
- Create: `/Users/xbjt/auto-coding/backend/app/api/__init__.py`
- Create: `/Users/xbjt/auto-coding/backend/app/api/routes.py`
- Create: `/Users/xbjt/auto-coding/backend/app/core/config.py`
- Create: `/Users/xbjt/auto-coding/backend/app/core/logging.py`
- Create: `/Users/xbjt/auto-coding/backend/app/db/session.py`
- Create: `/Users/xbjt/auto-coding/backend/app/services/http.py`

- [ ] **Step 1: Initialize the Python project and install dependencies**

```bash
cd /Users/xbjt/auto-coding/backend
uv init --package --python 3.14
uv add fastapi "uvicorn[standard]" "sqlalchemy[asyncio]" aiomysql httpx loguru langfuse claude-agent-sdk pydantic-settings
uv add --dev pytest pytest-asyncio
```

- [ ] **Step 2: Implement the health route and app factory**

```python
from fastapi import APIRouter

router = APIRouter(prefix="/api")


@router.get("/health")
async def health() -> dict[str, str]:
    return {"status": "ok"}
```

```python
from fastapi import FastAPI

from app.api.routes import router

app = FastAPI(title="auto-coding-backend")
app.include_router(router)
```

- [ ] **Step 3: Add settings, logging, DB session, and outbound HTTP helper**

```python
class Settings(BaseSettings):
    app_name: str = "auto-coding-backend"
    app_env: str = "development"
    database_url: str = "mysql+aiomysql://root:root@127.0.0.1:3306/app"
```

```python
engine = create_async_engine(settings.database_url, echo=False, future=True)
AsyncSessionLocal = async_sessionmaker(bind=engine, expire_on_commit=False)
```

- [ ] **Step 4: Re-run the smoke test**

Run: `cd /Users/xbjt/auto-coding/backend && uv run pytest tests/test_health.py -q`

Expected: `1 passed`

### Task 5: Verify End-To-End Bootstrap

**Files:**
- Verify only

- [ ] **Step 1: Verify backend import and app startup**

Run: `cd /Users/xbjt/auto-coding/backend && uv run python -c "from app.main import app; print(app.title)"`

Expected: `auto-coding-backend`

- [ ] **Step 2: Verify frontend build**

Run: `cd /Users/xbjt/auto-coding/frontend && pnpm build`

Expected: build exits with code `0`

- [ ] **Step 3: Verify backend tests**

Run: `cd /Users/xbjt/auto-coding/backend && uv run pytest -q`

Expected: all tests pass
