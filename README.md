# auto-coding

Frontend and backend are managed independently in this workspace.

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
