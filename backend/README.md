# Backend - NestJS Microservices

This directory contains the NestJS monorepo for the microservices.

## Services

- **API Gateway**: Entry point for the application. Handles HTTP requests and routes them to internal services.
- **Auth Service**: Handles Google OAuth 2.0 and JWT generation.
- **User Service**: Manages user profiles and persistence in PostgreSQL.

## Tech Stack

- **Framework**: NestJS
- **Transport**: Redis (Pub/Sub)
- **Database**: PostgreSQL with TypeORM
- **Validation**: Zod & `@t3-oss/env-core`
- **Auth**: Passport.js (Google & JWT)

## Local Development

```bash
# Inside /backend
pnpm install
```

Most commands are handled via the root `docker-compose.yml`.