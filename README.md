# Sonnet Messenger

Responsive Telegram-inspired messenger foundation. This repository is an original implementation; it does not use Telegram branding, private APIs, or proprietary source code.

## Requirements
- Docker Engine + Docker Compose plugin (recommended)
- Node.js 22+ and npm 10+ (local development)

## Quick start (Docker)
1. Copy `.env.example` to `.env`.
2. Replace `JWT_SECRET`, `OWNER_PHONE`, and MinIO credentials with private values.
3. Run `docker compose up --build`.
4. Open http://localhost:5173. API health: http://localhost:4000/health. MinIO console: http://localhost:9001.

The first owner is selected by `OWNER_PHONE`; owner provisioning and verified-phone onboarding are intentionally implemented in a later authentication milestone. Do not expose this development stack publicly.

## Local development
```bash
npm install
cp .env.example .env
npm run dev
```
The API runs on port 4000 and the Vite client on port 5173. PostgreSQL, Redis and MinIO must be available locally (or started with Docker Compose after temporarily disabling the `api` and `web` services).

## Workspace
- `apps/api`: Fastify API, health and dependency checks, Drizzle schema.
- `apps/web`: responsive React/Vite shell with chat-list and conversation layout.
- `packages/shared`: shared API response types.
- `docker-compose.yml`: PostgreSQL, Redis, MinIO, API and web.

## Current limitations
This is Stage 2 infrastructure and UI foundation, not a production messenger. Phone verification, persistent sessions, messages, media upload authorization, Bot API, Sonnet ledger, gifts and admin workflows are not yet implemented. OTP must be delivered by a provider before production use. Configure TLS, backups, monitoring, secrets management and security review before deployment.
