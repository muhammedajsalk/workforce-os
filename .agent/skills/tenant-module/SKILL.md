---
name: tenant-module
description: Scaffold or implement a tenant-scoped NestJS backend module and Prisma model for WorkforceOS following multi-tenant isolation, RBAC, and Swagger conventions.
---

# Tenant-Scoped Module Workflow

Use this skill when adding a new business module to `apps/api/src/modules/`.

## 1. Prisma Schema (`packages/` or `apps/api/prisma/`)
- Add `organization_id` (and `branch_id` if branch-scoped) to the model.
- Add relations to `Organization` (and `Branch` if applicable).
- Add composite indexes starting with `organization_id` (e.g., `@@index([organization_id, created_at])`).
- Include `created_at`, `updated_at`, and soft-delete (`deleted_at`) if appropriate.

## 2. NestJS Module (`apps/api/src/modules/<feature>/`)
Create the standard structure:
- `<feature>.module.ts`
- `<feature>.controller.ts`
- `<feature>.service.ts`
- `dto/create-<feature>.dto.ts`
- `dto/update-<feature>.dto.ts`

## 3. Security & Tenant Isolation Checklist
- [ ] Controller routes are protected by authentication guard and RBAC role/permission decorators.
- [ ] `organization_id` is extracted from the authenticated request context, never from client input.
- [ ] All Prisma `findMany`, `findFirst`, `update`, and `delete` calls explicitly filter by `organization_id`.
- [ ] Swagger/OpenAPI decorators (`@ApiTags`, `@ApiOperation`, `@ApiResponse`) are added.
- [ ] Unit/integration tests include at least one cross-tenant access test verifying Organization A cannot read or mutate Organization B's records.
