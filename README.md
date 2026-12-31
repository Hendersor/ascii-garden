# ASCII Garden

A web app that turns flowers and paintings into colored ASCII art.

> Status: the page draws a sample flower in color. Converting real images, the gallery and uploads are planned next.

## How it is organized

- `frontend/`: the web page, built with React and TypeScript.
- `backend/`: the API that will turn images into a grid of characters and colors, built with Python.

## Stack

| Part | Tools |
| --- | --- |
| Frontend | React, TypeScript, Vite, Tailwind CSS, Vitest, ESLint, Prettier |
| Backend | Python 3.14, FastAPI, Pillow, NumPy, uv, pytest, Ruff, mypy |

## Requirements

- Node 26 (see `.nvmrc`)
- [uv](https://docs.astral.sh/uv/), which installs Python 3.14 if it is missing

## Set up a new clone

Activate the hook that checks commit messages:

```
git config core.hooksPath .githooks
```

## Run it

Use one terminal for each part.

Frontend, at http://localhost:5173:

```
cd frontend
npm ci
npm run dev
```

Backend, at http://localhost:8000 (interactive docs at `/docs`):

```
cd backend
uv sync
uv run uvicorn ascii_garden.main:app --reload
```

## Check it

| Check | `frontend/` | `backend/` |
| --- | --- | --- |
| Lint | `npm run lint` | `uv run ruff check .` |
| Format | `npm run format:check` | `uv run ruff format --check .` |
| Types | included in the build | `uv run mypy` |
| Tests | `npm test` | `uv run pytest` |
| Build | `npm run build` | not needed |

To fix the format instead of checking it, use `npm run format` and `uv run ruff format .`.
