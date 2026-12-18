# ResolveIQ

**AI-Powered Customer Support and Intelligent Issue Management Platform**

ResolveIQ is a MERN-stack customer-support application for submitting, triaging, assigning and tracking support tickets. The repository includes a React/Vite interface, an Express REST API, MongoDB/Mongoose models, JWT authentication, role checks, rule-based ticket classification, workload-aware agent assignment, messaging, in-app notifications and database-backed admin reporting.

> **Submission status:** This is a runnable development baseline, not a fully production-certified implementation. Review the feature status in `docs/implementation-status.md`. File uploads, full real-time message delivery, complete audit coverage, and several requested hardening/testing items still require completion and verification before claiming every acceptance criterion is met.

## Technology
- Frontend: React 18, Vite, React Router, Axios, Tailwind CSS, Recharts, Lucide React
- Backend: Node.js (ES modules), Express, Socket.IO, JWT, bcryptjs, Helmet, express-rate-limit
- Database: MongoDB with Mongoose
- Tests: Node.js built-in test runner; Supertest dependency included for API tests

## Architecture

```text
Browser (React/Vite)
  └── Axios + Bearer JWT
       └── Express REST API (/api)
            ├── Authentication / role middleware
            ├── Ticket and conversation routes
            ├── Rule-based classification service
            ├── Workload-aware assignment service
            ├── Notifications and analytics
            └── Mongoose models ── MongoDB

Socket.IO server: JWT-authenticated connection handshake (room/message authorization needs further completion).
```

## Folder structure

```text
resolveiq/
├── client/                 # React + Vite application
│   └── src/{components,context,pages,services}
├── server/
│   ├── src/{config,models,middleware,services,routes}
│   ├── tests/
│   └── uploads/
├── docs/                   # Architecture, API and status documentation
├── .env.example
├── .gitignore
└── package.json
```

## Requirements
- Node.js 20 LTS or newer
- npm
- MongoDB Community Server running locally, or a MongoDB Atlas connection string
- VS Code (recommended)

## Setup on Windows (PowerShell)

1. Extract the project ZIP and open the `resolveiq` folder in VS Code.
2. In the project root, create the server environment file:

   ```powershell
   Copy-Item .env.example server/.env
   ```

3. Edit `server/.env`. Set `MONGODB_URI` to your local MongoDB URI or Atlas connection string. Replace `JWT_SECRET` with a long random secret. Never commit this file.
4. Install dependencies:

   ```powershell
   npm install
   npm run install:all
   ```

5. Start MongoDB, then start both applications from the root directory:

   ```powershell
   npm run dev
   ```

6. Open `http://localhost:5173`. The API health endpoint is `http://localhost:5000/api/health`.

Run backend unit tests:

```powershell
npm test
```

Build the frontend:

```powershell
npm run build --prefix client
```

## First account and roles
- Register through the UI to create a **customer** account.
- Agent and administrator accounts must be provisioned by an administrator. For initial local evaluation, create the first admin using a controlled database seed script or a one-time manual administrative process. Do not expose a public admin-registration route.
- Never use real customer data or weak credentials in a demo.

## Environment variables
| Variable | Purpose |
|---|---|
| `PORT` | Express server port (default 5000) |
| `NODE_ENV` | development / production |
| `MONGODB_URI` | MongoDB connection URI |
| `JWT_SECRET` | JWT signing secret |
| `JWT_EXPIRES_IN` | Token lifetime (default 1d) |
| `CLIENT_URL` | Allowed frontend origin |
| `UPLOAD_DIR` | Reserved upload directory setting |
| `MAX_FILE_SIZE_MB` | Reserved upload limit setting |

## Implemented workflow
1. Customer registers and signs in.
2. Customer creates a ticket with a title and description.
3. The classification service suggests category, priority, department and keywords.
4. The assignment service selects an active, available agent using department preference and open workload, or leaves the ticket unassigned.
5. Customer and authorized participants can exchange public replies.
6. Ticket status and notifications are updated through API routes.
7. Admin dashboard and analytics aggregate MongoDB records.

## API overview
See [`docs/api-documentation.md`](docs/api-documentation.md) for endpoints, role access and example requests.

## Security notes
Passwords are hashed with bcryptjs. JWT secrets are environment-configured. API routes use authentication and role middleware, Helmet, CORS and authentication rate limiting. Do not deploy until the remaining security review in `docs/implementation-status.md` is complete. In particular, add strict Socket.IO ticket membership authorization, robust request validation, status transition rules, upload scanning/storage, and broader authorization tests.

## Deployment outline
- Create a MongoDB Atlas database and a restricted database user.
- Deploy the server folder to Render or another Node.js host; set environment variables in the host dashboard.
- Deploy the client folder to Vercel; set `VITE_API_URL` to the deployed API base URL (including `/api`).
- Set the backend `CLIENT_URL` to the deployed frontend origin.
- Configure persistent object storage before enabling attachments. Do not assume the local uploads directory persists on ephemeral hosting.
- Verify health, authentication, customer/agent/admin workflows and logs after deployment. This repository is not deployed by this package.

## Screenshots
Add genuine screenshots of your locally running application to `docs/screenshots/` before final academic submission. Do not use fabricated screenshots or demo statistics.

## Known limitations and future work
See `docs/implementation-status.md`. Planned enhancements include secure attachment upload/download, complete Socket.IO event delivery and ticket-level authorization, status-transition policy, agent workload controls, full audit history, date-filtered analytics, richer admin management screens, optional LLM provider integration, and comprehensive integration/E2E testing.
