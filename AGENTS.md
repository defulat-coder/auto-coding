# AGENTS.md

## Project Overview

This workspace is a two-app fullstack project:

- `frontend/`: `pnpm` + React 19 + TypeScript + Vite + Tailwind CSS 4 + React Query + Zustand
- `backend/`: `uv` + FastAPI + Async SQLAlchemy + aiomysql + Claude Agent SDK + Langfuse + httpx + Loguru

Do not collapse the frontend and backend into a single toolchain. Keep Node and Python concerns isolated.

## Repository Layout

```text
/Users/xbjt/auto-coding
├── AGENTS.md
├── README.md
├── frontend/
│   └── src/
│       ├── app/
│       ├── components/
│       ├── features/
│       ├── lib/
│       └── store/
├── backend/
│   ├── app/
│   │   ├── api/
│   │   ├── core/
│   │   ├── db/
│   │   ├── schemas/
│   │   └── services/
│   └── tests/
└── docs/
```

## Core Rules

1. Frontend package management must use `pnpm`.
2. Backend environment and dependency management must use `uv`.
3. Keep health checks and app startup independent from live database connectivity.
4. Do not introduce Docker, CI, auth, or business-specific models unless explicitly requested.
5. Prefer small, focused modules over large mixed-responsibility files.

## Frontend Guidance

### Stack

- React 19
- TypeScript
- Vite
- Tailwind CSS 4 via `@tailwindcss/vite`
- `@tanstack/react-query`
- `zustand`

### Frontend Conventions

- Shared providers belong in `frontend/src/app/`.
- Shared utilities belong in `frontend/src/lib/`.
- Zustand stores belong in `frontend/src/store/`.
- Domain-specific UI and state should move into `frontend/src/features/`.
- Reusable presentational components should live in `frontend/src/components/`.
- Prefer functional components and TypeScript types over implicit `any`.
- Keep `App.tsx` thin once real features are added.
- For any work involving frontend UI, visual design, styling, layout, or component aesthetics, read and follow `/Users/xbjt/auto-coding/DESIGN.md` first.
- Treat `DESIGN.md` as the source of truth for frontend design decisions; do not duplicate or reinterpret its rules in `AGENTS.md`.

### Frontend Commands

```bash
cd /Users/xbjt/auto-coding/frontend
pnpm install
pnpm dev
pnpm build
pnpm lint
```

### Frontend Verification

Before claiming frontend work is complete, run:

```bash
cd /Users/xbjt/auto-coding/frontend
pnpm build
```

Run `pnpm lint` whenever the change touches non-trivial React or TypeScript code.

## Backend Guidance

### Stack

- FastAPI
- Async SQLAlchemy
- aiomysql
- Claude Agent SDK
- Langfuse
- asyncio
- httpx
- Loguru
- pytest

### Backend Conventions

- API routes belong in `backend/app/api/`.
- Settings and logging belong in `backend/app/core/`.
- Database engine and session helpers belong in `backend/app/db/`.
- Pydantic schemas belong in `backend/app/schemas/`.
- External integration clients and service helpers belong in `backend/app/services/`.
- Keep route handlers thin; push integration logic into services.
- Use async-first patterns for IO code.
- Avoid eager database access during module import or app startup unless explicitly required.
- Health endpoints must remain lightweight and return successfully without requiring MySQL to be up.

### Backend Commands

```bash
cd /Users/xbjt/auto-coding/backend
uv sync --group dev
uv run uvicorn app.main:app --reload
uv run pytest -q
```

If `uv run` is unstable in the local environment, use the existing virtualenv as a fallback:

```bash
cd /Users/xbjt/auto-coding/backend
.venv/bin/python -m pytest -q
.venv/bin/python -m uvicorn app.main:app --reload
```

### Backend Verification

Before claiming backend work is complete, run:

```bash
cd /Users/xbjt/auto-coding/backend
uv run pytest -q
uv run python -c "from app.main import app; print(app.title)"
```

If `uv run` is unavailable, run the same checks through `.venv/bin/python`.

## Testing Expectations

- Add or update tests for backend behavior changes.
- At minimum, preserve the health check smoke test in `backend/tests/test_health.py`.
- For pure frontend scaffolding or styling changes, `pnpm build` is the minimum verification bar.
- For backend bug fixes, prefer writing or updating a failing test first, then implement the fix.

## Non-Goals By Default

Unless the user explicitly asks for them, do not add:

- Dockerfiles or compose files
- CI workflows
- Authentication or user systems
- Alembic migrations
- ORM models for speculative business domains
- Shared frontend/backend codegen layers

## Editing Style

- Use ASCII unless the file already requires non-ASCII content.
- Keep comments short and only where they clarify non-obvious code.
- Preserve the current stack choices and folder boundaries.
- Update `README.md` when startup commands or required setup materially change.

## Handoff Notes

When finishing work, report:

1. What changed.
2. Which verification commands were run.
3. Any environment-specific caveats, especially around `uv` vs `.venv`.
