# Project: ascii-garden

This project follows the formato-estudio workflow. Load the `formato-estudio` skill at the start of every session and follow it.

- Technology being learned: image processing and web APIs with Python, connected to a React app. There is no course syllabus; the plan of blocks lives in the project note of the learning database.
- Stack: see the Stack section below.
- Handed off to Claude (may write directly): styling, CSS, responsive layout, accessibility attributes, and tests.

## Stack

- Frontend: React, TypeScript and Vite, in `frontend/`.
- Styles: Tailwind CSS, with utility classes in the components.
- Frontend tests: Vitest with Testing Library and jsdom.
- Frontend lint and format: ESLint and Prettier.
- TypeScript stays on 6.0 until typescript-eslint supports version 7.
- Frontend packages: npm, on Node 26 (`.nvmrc`).
- Backend: Python 3.14 with FastAPI, served by uvicorn, in `backend/`.
- Images: Pillow reads and resizes them, NumPy does the calculations per pixel.
- Backend tests: pytest, with httpx2 for the FastAPI test client.
- Backend lint, format and types: Ruff and mypy in strict mode.
- Backend packages: uv.
- Database: none. Uploaded images are processed in memory and never stored.
- Hosting (block 8): Cloudflare Pages for the frontend and Render for the backend.

## Architecture

- Python converts an image into a grid of cells, each with a character and a color. React draws that grid and never converts images.
- The same converter has two uses: a script that converts the gallery once and saves the results for the frontend, and the API that converts uploads and changed settings.
- The gallery must open without waiting for the API, because the free backend host sleeps when idle.
- Gallery images are chosen by hand, only CC0 or public domain, and each one records its title, author, license and source.

## Code design

- Modular from the start: each module has one responsibility.
- Backend: keep conversion, file access and HTTP routes in separate modules. The converter knows nothing about FastAPI.
- Frontend: keep components, data access and canvas drawing separate.
- Clean code: descriptive names, small functions, named constants, no duplicated logic, no commented-out code.
- No abstractions without a current need.
- When teaching a sub-block, say in one line which module the code belongs to and why.
