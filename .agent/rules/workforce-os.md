# WorkforceOS Project Rules

These rules apply to all work in the WorkforceOS repository.

## 1. Architecture & Scope Discipline
- **Modular Monolith:** Keep backend features cleanly separated inside `apps/api/src/modules/` (do not introduce microservices).
- **MVP-First:** Prioritize the core MVP loop (Auth → Organization → Branch → Employee → QR Attendance → Basic Reports) before adding V2/V3 features (Redis/BullMQ, FastAPI AI service, billing, advanced observability) unless explicitly requested.
- **No Unrequested Code Changes:** Only modify files relevant to the current task.

## 2. Multi-Tenant Isolation (Critical)
- Every organization-scoped database table MUST include `organization_id` with appropriate foreign keys and composite indexes.
- **Never trust client-submitted `organization_id`** from request bodies, query params, or headers. Always derive and verify organization membership from the authenticated user's session/token on the server.
- All organization-scoped queries (Prisma) MUST filter by the verified `organization_id`.
- Branch-level roles (`Branch Manager`) must also be scoped to their assigned branch(es).

## 3. QR Attendance & Auditability
- **Event-Sourced Attendance:** Never store attendance only as mutable daily totals. Always preserve immutable `attendance_events` so check-ins, check-outs, and HR corrections remain auditable.
- **QR Security:** QR tokens must be short-lived, signed, validated server-side, and protected against replay attacks and duplicate scans.
- **Server-Side Calculations:** Working hours, late arrivals, early departures, and attendance statuses must be calculated on the backend—never trusted from the client.

## 4. API & Validation Standards
- Base path: `/api/v1`
- Validate all incoming payloads with `Zod` or `class-validator` and document endpoints in Swagger/OpenAPI.
- Never leak sensitive details (stack traces, internal IDs, cross-tenant existence) in error responses.
