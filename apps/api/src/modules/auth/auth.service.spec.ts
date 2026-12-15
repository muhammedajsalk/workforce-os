import { describe, expect, it, vi, beforeEach } from 'vitest';
import { ConflictException, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcryptjs';
import { AuthService } from './auth.service.js';
import { Role, UserStatus } from '../../generated/prisma/client.js';

describe('AuthService', () => {
  let authService: AuthService;
  let prismaMock: {
    user: { findUnique: ReturnType<typeof vi.fn>; update: ReturnType<typeof vi.fn> };
    organization: { create: ReturnType<typeof vi.fn> };
    refreshToken: {
      create: ReturnType<typeof vi.fn>;
      findUnique: ReturnType<typeof vi.fn>;
      update: ReturnType<typeof vi.fn>;
      updateMany: ReturnType<typeof vi.fn>;
    };
    $transaction: ReturnType<typeof vi.fn>;
  };
  let jwtServiceMock: { signAsync: ReturnType<typeof vi.fn> };

  beforeEach(() => {
    prismaMock = {
      user: {
        findUnique: vi.fn(),
        update: vi.fn(),
      },
      organization: {
        create: vi.fn(),
      },
      refreshToken: {
        create: vi.fn().mockResolvedValue({}),
        findUnique: vi.fn(),
        update: vi.fn(),
        updateMany: vi.fn().mockResolvedValue({ count: 1 }),
      },
      $transaction: vi.fn(),
    };

    jwtServiceMock = {
      signAsync: vi.fn().mockResolvedValue('mock-access-token'),
    };

    authService = new AuthService(
      prismaMock as unknown as ConstructorParameters<typeof AuthService>[0],
      jwtServiceMock as unknown as JwtService,
    );
  });

  it('throws ConflictException when registering an existing email', async () => {
    prismaMock.user.findUnique.mockResolvedValue({ id: 'user-1' });

    await expect(
      authService.register({
        organizationName: 'Acme Corp',
        email: 'owner@acme.com',
        password: 'password123',
        firstName: 'Ajsal',
      }),
    ).rejects.toThrow(ConflictException);
  });

  it('registers a new organization and OWNER user and returns tokens', async () => {
    prismaMock.user.findUnique.mockResolvedValue(null);
    prismaMock.$transaction.mockImplementation(async (cb: (tx: unknown) => Promise<unknown>) =>
      cb({
        organization: {
          create: vi.fn().mockResolvedValue({
            id: 'org-1',
            name: 'Acme Corp',
            slug: 'acme-corp-123456',
          }),
        },
        user: {
          create: vi.fn().mockResolvedValue({
            id: 'user-1',
            email: 'owner@acme.com',
            firstName: 'Ajsal',
            lastName: null,
            role: Role.OWNER,
            status: UserStatus.ACTIVE,
            organizationId: 'org-1',
          }),
        },
      }),
    );

    const result = await authService.register({
      organizationName: 'Acme Corp',
      email: 'owner@acme.com',
      password: 'password123',
      firstName: 'Ajsal',
    });

    expect(result.accessToken).toBe('mock-access-token');
    expect(result.refreshToken).toBeTruthy();
    expect(result.user.role).toBe(Role.OWNER);
    expect(result.organization.id).toBe('org-1');
  });

  it('throws UnauthorizedException on invalid login password', async () => {
    const passwordHash = await bcrypt.hash('correct-password', 10);
    prismaMock.user.findUnique.mockResolvedValue({
      id: 'user-1',
      email: 'owner@acme.com',
      passwordHash,
      status: UserStatus.ACTIVE,
      role: Role.OWNER,
      organizationId: 'org-1',
    });

    await expect(
      authService.login({
        email: 'owner@acme.com',
        password: 'wrong-password',
      }),
    ).rejects.toThrow(UnauthorizedException);
  });

  it('revokes all user sessions when refresh token reuse is detected', async () => {
    prismaMock.refreshToken.findUnique.mockResolvedValue({
      id: 'rt-1',
      userId: 'user-1',
      expiresAt: new Date(Date.now() + 60_000),
      revokedAt: new Date(),
      user: {
        id: 'user-1',
        email: 'owner@acme.com',
        role: Role.OWNER,
        status: UserStatus.ACTIVE,
        organizationId: 'org-1',
      },
    });

    await expect(authService.refresh({ refreshToken: 'reused-token' })).rejects.toThrow(
      UnauthorizedException,
    );
    expect(prismaMock.refreshToken.updateMany).toHaveBeenCalledWith({
      where: { userId: 'user-1', revokedAt: null },
      data: { revokedAt: expect.any(Date) },
    });
  });
});
