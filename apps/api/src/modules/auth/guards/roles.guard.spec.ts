import { describe, expect, it, vi } from 'vitest';
import { ExecutionContext } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { RolesGuard } from './roles.guard.js';
import { Role } from '../../../generated/prisma/client.js';

function createMockContext(user?: { role: Role }): ExecutionContext {
  return {
    getHandler: () => ({}),
    getClass: () => ({}),
    switchToHttp: () => ({
      getRequest: () => ({ user }),
    }),
  } as unknown as ExecutionContext;
}

describe('RolesGuard', () => {
  it('allows access when no roles metadata is set', () => {
    const reflector = { getAllAndOverride: vi.fn().mockReturnValue(undefined) } as unknown as Reflector;
    const guard = new RolesGuard(reflector);

    expect(guard.canActivate(createMockContext({ role: Role.EMPLOYEE }))).toBe(true);
  });

  it('allows access when user has a required role', () => {
    const reflector = {
      getAllAndOverride: vi.fn().mockReturnValue([Role.OWNER, Role.HR_ADMIN]),
    } as unknown as Reflector;
    const guard = new RolesGuard(reflector);

    expect(guard.canActivate(createMockContext({ role: Role.HR_ADMIN }))).toBe(true);
  });

  it('denies access when user does not have a required role', () => {
    const reflector = {
      getAllAndOverride: vi.fn().mockReturnValue([Role.OWNER]),
    } as unknown as Reflector;
    const guard = new RolesGuard(reflector);

    expect(guard.canActivate(createMockContext({ role: Role.EMPLOYEE }))).toBe(false);
  });
});
