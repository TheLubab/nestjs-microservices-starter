# NestJS Microservices Starter

A full-stack, distributed microservices Auth/Profile system implementing secure Google OAuth, JWT management as httpOnly cookie.

## Quick Start

Prerequisites: Docker & Docker Compose

The entire infrastructure is containerized using Docker.

```bash
# 1. Clone repo
git clone https://github.com/TheLubab/nestjs-microservices-starter.git
cd nestjs-microservices-starter

# 2. Copy .env.example to .env, and put your google secrets

# 3. Start everything
docker-compose up -d --build

# 4. Read logs of services
docker-compose logs api-gateway auth-service user-service -f
docker-compose logs frontend -f

# 5. Access the app
#
# Frontend: http://localhost:4000
# API Gateway: http://localhost:4001
```

note: if you're on MacOs, you may need to let docker use more memory


## Architecture

- Frontend: Next.js
- API Gateway: NestJS (Public) - The entry point
- Auth Service: NestJS Microservice (Private) - Handles OAuth & JWT
- User Service: NestJS Microservice (Private) - Handles User Data
- Broker: Redis
- Database: PostgreSQL

## Features Checklist

- [x] Google OAuth 2.0 login flow.
- [x] JWT using HttpOnly cookie
- [x] Secure Profile Management (View & Edit).
- [x] Distributed Microservices (Gateway, Auth, User).
- [x] PostgreSQL and TypeORM.
- [x] Dockerized development environment.
- [x] Next.js proxy for instant redirects.
- [x] Logout.

