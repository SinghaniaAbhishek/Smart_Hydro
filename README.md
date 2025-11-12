# Smart Hydro Nexus

Smart Hydro Nexus is an integrated IoT + web platform for monitoring, analyzing, and controlling irrigation and pump infrastructure. The project pairs a Node.js backend with a modern Vite + React + TypeScript frontend to provide real-time dashboards, analytics, and remote pump control tailored to smart agriculture and water management.

## Project objectives

- Provide actionable dashboard views for water usage, pump status, and environmental metrics.
- Enable remote control and automation of pumps and maintenance workflows.
- Reduce manpower and water waste by combining telemetry, analytics, and scheduled control.
- Offer a secure, extensible foundation for further sensors, ML analytics, and integration with SCADA/third-party systems.

## Key features

- Real-time dashboard overview and charts.
- Pump control UI (start/stop, scheduling, basic automation rules).
- Notifications and maintenance logs.
- Eco-impact and analytics sections to surface water savings and operational KPIs.
- Authentication and protected dashboard routes.

## High-level architecture

- Frontend: Vite + React + TypeScript. Single Page App with modular UI components and dashboard sections.
- Backend: Node.js Express (single-file entry `server.js`) exposing REST endpoints and interacting with data models in `models/` (for example `models/Dashboard.js`).
- Data: Simple on-disk or DB-backed models (expandable to MongoDB/Postgres). The project currently contains model scaffolding under `backend/models`.

## Tech stack

- Frontend: React, TypeScript, Vite, Tailwind CSS, various UI primitives (components in `src/components`)
- Backend: Node.js, Express (server runtime in `backend/server.js`), simple model layer in `backend/models`
- Tooling: npm / bun (project contains a `bun.lockb`), ESLint, postcss, Vite

## Repository layout

- `backend/` — Node backend
  - `package.json` — backend dependencies and scripts
  - `server.js` — server entry point
  - `models/` — data models (e.g. `Dashboard.js`)

- `frontend/` — Vite + React frontend (TypeScript)
  - `package.json` — frontend dependencies and scripts
  - `src/` — application source
    - `components/` — UI components and dashboard sections
    - `pages/` — routes/pages such as `Dashboard.tsx`, `LoginPage.tsx`, etc.
  - `public/` — static assets

## Quick start (development)

Prerequisites

- Node.js (16+ recommended)
- npm or pnpm installed globally
- Optional: Bun (if you prefer Bun for the frontend; `bun.lockb` is present)

Run backend

Open a PowerShell terminal and run:

```powershell
# install backend deps
cd backend
npm install
# start backend (if package.json provides scripts)
npm run dev  # or npm start
# if no script is available, run directly
node server.js
```

Run frontend

Open another PowerShell terminal and run:

```powershell
# npm-based
cd frontend
npm install
npm run dev

# or, if using Bun for the frontend (optional)
cd frontend
bun install
bun dev
```

Notes
- If `npm run dev` fails for either package, open the corresponding `package.json` and inspect the `scripts` section — use the appropriate script name (for example `start`, `dev`, `serve`).

## Environment variables

Create an `.env` file in the relevant folder when required (backend and/or frontend). Example variables for backend (place in `backend/.env`):

```
PORT=4000
NODE_ENV=development
# Add DB connection strings, API keys, auth secrets as needed
# DB_URL=mongodb://localhost:27017/smart-hydro
# JWT_SECRET=changeme
```

Do not commit secrets to source control. Add `.env` to `.gitignore` if not already present.

## API surface (summary)

The backend exposes REST endpoints from `server.js`. Example endpoints you may find or add:

- `GET /api/dashboard` — dashboard data and KPIs
- `POST /api/pump/:id/control` — send control commands to pump (start/stop)
- `GET /api/notifications` — notifications and alerts

Open `backend/server.js` to see the exact routes and payload formats used.

## Development notes and guidance

- Frontend is component-driven. Reuse UI primitives in `src/components/ui` for consistency.
- The `ProtectedRoute.tsx` in `src/components` shows how auth gating is handled; replicate that pattern when protecting new routes.
- Keep API contracts stable: update frontend client calls when you change backend request/response shapes.

Edge cases and testing

- Offline device telemetry: ensure backend handles missing telemetry gracefully and surfaces stale data indicators on the frontend.
- Large payloads: paginate or limit historical telemetry queries to avoid large responses.
- Authentication: ensure token expiry and refresh flows are handled by the frontend.

## Build & deployment

Build frontend for production:

```powershell
cd frontend
npm run build
# or using bun
bun build
```

Serve the built frontend with a static host (Netlify, Vercel, S3 + CloudFront) or integrate with your backend static serving.

Deploy backend

- Containerize (Docker) or deploy to a Node host (Heroku, DigitalOcean App Platform, AWS Elastic Beanstalk). Ensure env vars are configured securely.

## Contributing

- Fork the repository and create a feature branch.
- Follow the existing code style and TypeScript patterns in the frontend.
- Add tests for new backend endpoints where possible.
- Open a PR with a clear description of the change and test steps.

## TODO / Roadmap

- Add persistent database (MongoDB/Postgres) and migration scripts.
- Add authentication provider (OAuth2) and role-based access control.
- Add automated tests (unit + integration) and CI pipeline.
- Add real-time websocket updates for telemetry and pump control feedback.


## Contact

Project maintained by the Smart Hydro Nexus team.
For questions or contribution discussions, open an issue in this repository or contact the maintainers directly.

---
