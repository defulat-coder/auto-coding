# Fullstack Bootstrap Design

**Date:** 2026-04-14

## Goal

Initialize a clean fullstack workspace with an independently managed frontend and backend:

- Frontend: `pnpm` + React 19 + TypeScript + Vite + Tailwind CSS 4 + React Query + Zustand
- Backend: `uv` + FastAPI + Async SQLAlchemy + aiomysql + Claude Agent SDK + Langfuse + asyncio + httpx + Loguru

The result should be a runnable foundation rather than a business-feature implementation.

## Scope

This work includes:

- Removing the existing incomplete `frontend` residue
- Creating a new `frontend/` application
- Creating a new `backend/` Python service
- Adding minimal project documentation and ignore rules at the repository root
- Wiring baseline application structure, configuration, and startup entrypoints

This work does not include:

- Product business logic
- Authentication and authorization
- Docker, CI, deployment manifests
- Database models beyond baseline session/engine plumbing
- Multi-environment config strategy beyond local development defaults

## Workspace Structure

The workspace will use a simple root layout:

```text
/Users/xbjt/auto-coding
├── frontend/
├── backend/
├── .gitignore
└── README.md
```

Frontend and backend remain operationally independent:

- `frontend/` is managed only by `pnpm`
- `backend/` is managed only by `uv`

This keeps Node and Python tooling isolated and avoids unnecessary root-level coupling.

## Frontend Design

The frontend will be created as a Vite React TypeScript app, then extended with:

- Tailwind CSS 4 setup through the current Vite integration path
- `@tanstack/react-query`
- `zustand`

The frontend file structure will be intentionally small and explicit:

```text
frontend/
├── src/
│   ├── app/
│   ├── components/
│   ├── features/
│   ├── lib/
│   ├── store/
│   ├── App.tsx
│   └── main.tsx
```

Baseline frontend behavior:

- A central `QueryClientProvider` is configured at app bootstrap
- A minimal Zustand store demonstrates state wiring
- A small starter page verifies React, Tailwind, React Query, and Zustand integration

The frontend should start with a single command and render a non-empty working screen.

## Backend Design

The backend will be initialized as a `uv`-managed Python project using FastAPI.

Dependencies:

- `fastapi`
- `uvicorn`
- `sqlalchemy`
- `aiomysql`
- `httpx`
- `loguru`
- `langfuse`
- Claude Agent SDK package resolved to the current installable package name

The backend structure will be:

```text
backend/
├── app/
│   ├── api/
│   ├── core/
│   ├── db/
│   ├── schemas/
│   ├── services/
│   └── main.py
├── pyproject.toml
```

Baseline backend behavior:

- FastAPI app entrypoint with startup logging
- Health check route
- Central settings module
- Async SQLAlchemy engine and session factory
- Shared HTTP client helper placeholder for outbound integration code
- Logging bootstrap via Loguru

No business endpoints or persistence models are required at this stage.

## Dependency Resolution Notes

Two stack items can vary by ecosystem state:

- Tailwind CSS 4 setup details depend on the current Vite integration package
- Claude Agent SDK package naming can vary by release channel

Implementation should resolve these using the currently installable packages and keep the outcome faithful to the requested stack.

## Error Handling and Defaults

The initial scaffold should optimize for local developer usability:

- If database connection environment variables are absent, the backend should still be importable and start cleanly unless a DB connection is eagerly required
- Health endpoints should not depend on database connectivity
- Environment variables should have sensible local defaults where safe

This avoids a fragile bootstrap where the service cannot run at all before database setup.

## Testing and Verification

Initialization should include lightweight verification rather than a full test suite:

- Frontend build should succeed
- Backend imports and app startup should succeed
- Root README should document exact startup commands

Where practical, create at least one backend smoke test and rely on the frontend production build as the initial frontend verification.

## Implementation Strategy

1. Remove the current incomplete `frontend/` directory.
2. Create root metadata files (`.gitignore`, `README.md`).
3. Scaffold the frontend and install required frontend dependencies.
4. Replace default frontend source with the agreed baseline structure.
5. Scaffold the backend with `uv` and install required backend dependencies.
6. Add backend application modules and local development settings.
7. Run frontend and backend verification commands.

## Risks

- Claude Agent SDK package resolution may require checking the current package name at install time.
- Tailwind CSS 4 integration details may differ from older Vite/Tailwind setups.
- The current workspace is not a git repository, so design and plan files can be written locally but not committed unless the user later initializes git.
