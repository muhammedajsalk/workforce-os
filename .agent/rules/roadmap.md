# WorkforceOS Development Roadmap & Phase Tasks

Use this roadmap to track which phase a task belongs to and keep work aligned with **MVP → V2 → V3**.

## MVP (Phases 1–8)
- **Phase 1 – Product Planning & UI/UX:** Requirements, MVP scope, user flows, database ERD, web & mobile wireframes, Swagger API contracts.
- **Phase 2 – Project Setup:** Monorepo (`pnpm` + Turborepo), Next.js (`apps/web`), Expo (`apps/mobile`), NestJS (`apps/api`), PostgreSQL + Prisma, Docker dev environment.
- **Phase 3 – Authentication:** Registration, login, logout, password reset, refresh token rotation, session management, RBAC (Super Admin, Owner, HR Admin, Branch Manager, Employee).
- **Phase 4 – Organization & Branch Management:** Organization creation/settings/membership, strict tenant isolation, branch CRUD & branch-level settings.
- **Phase 5 – Employee Management:** Employee CRUD, departments, designations, invitations, listing, search & filters.
- **Phase 6 – QR Attendance Engine:** QR point creation, short-lived signed QR token generation & rotation, mobile QR scanner, server-side check-in/check-out validation, duplicate/replay prevention.
- **Phase 7 – Attendance Dashboard:** Daily attendance, attendance history, status calculation (Present, Late, Absent, etc.), working-hour calculation, admin & employee views.
- **Phase 8 – Basic Reports:** Daily, monthly, and employee attendance reports, CSV export.

## V2 – Workforce Management (Phases 9–11)
- **Phase 9 – Notifications:** Email, push, and in-app notifications; background jobs (Redis + BullMQ).
- **Phase 10 – Shift & Leave Management:** Shift creation & assignment, leave types, leave requests, approval/rejection workflows, leave balances.
- **Phase 11 – Advanced SaaS:** Subscription plans, Razorpay billing integration, usage limits, API keys, webhooks, multi-branch analytics.

## V3 – AI-Powered SaaS & Production Scale (Phases 12–14)
- **Phase 12 – AI Intelligence:** Python FastAPI AI service, attendance assistant, natural-language reports, policy RAG (pgvector), anomaly detection.
- **Phase 13 – Testing & Security:** Unit, integration, E2E (Playwright/Maestro), tenant-isolation security tests, performance testing.
- **Phase 14 – Production Deployment:** AWS (ECS, RDS, S3, CloudFront, Secrets Manager), Docker, GitHub Actions CI/CD, Terraform, OpenTelemetry + Sentry monitoring, backups.
