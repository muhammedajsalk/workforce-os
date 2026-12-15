# Security Policy

## WorkforceOS

Security is an important part of WorkforceOS.

WorkforceOS is an AI-powered, multi-tenant workforce management platform. We take application security, employee data protection, authentication, and tenant isolation seriously.

We appreciate responsible security research and encourage developers to report vulnerabilities.

---

## Supported Versions

WorkforceOS is currently under active development.

| Version | Supported |
|---|---|
| Development | Yes |
| Older versions | Not currently supported |

Security fixes will be prioritized for the actively maintained version.

---

## Reporting a Vulnerability

If you discover a security vulnerability in WorkforceOS, please report it responsibly.

### How to Report

1. Visit the repository owner's GitHub profile.
2. Check whether private vulnerability reporting is enabled for this repository.
3. If available, use GitHub's private vulnerability reporting feature.
4. If private reporting is unavailable, contact the maintainer through their GitHub profile.
5. Provide enough information to help reproduce and understand the issue.

**Please do not disclose security vulnerabilities publicly before they have been investigated and addressed.**

### Include the Following Information

- Vulnerability description.
- Steps to reproduce.
- Potential security impact.
- Affected application or module.
- Proof of concept, if available.
- Suggested remediation, if known.

Please do not include real employee information, passwords, API keys, access tokens, or other sensitive data in your report.

---

## Security Principles

WorkforceOS is designed around the following security principles.

### 1. Authentication & Authorization

- Secure user authentication.
- Password hashing using a modern password-hashing algorithm.
- Access token and refresh token management.
- Refresh token rotation and session revocation.
- Role-Based Access Control (RBAC).
- Server-side authorization checks.
- Protection against unauthorized access.

### 2. Multi-Tenant Data Isolation

WorkforceOS supports multiple organizations on a shared platform.

Security requirements include:

- Every organization-scoped resource must be associated with the correct organization.
- Verify organization membership on the server.
- Never trust organization IDs supplied by the client without authorization checks.
- Prevent cross-tenant data access.
- Apply tenant-scoped database queries.
- Consider PostgreSQL Row-Level Security (RLS) as an additional protection layer.
- Test tenant isolation across API endpoints.

### 3. QR Attendance Security

QR-based attendance requires additional security protections.

Planned security measures include:

- Short-lived signed QR tokens.
- Token expiration validation.
- Server-side QR verification.
- Replay attack prevention.
- Duplicate check-in and check-out prevention.
- Employee and branch authorization checks.
- API rate limiting.
- Attendance audit logs.

### 4. API Security

- Input validation and sanitization.
- Authentication and authorization middleware.
- Rate limiting.
- Secure HTTP headers.
- Proper error handling.
- Protection against common web application vulnerabilities.
- API request validation.
- Secure file upload handling.

### 5. Database Security

- Secure database connections.
- Proper access permissions.
- Parameterized database operations through the ORM.
- Foreign key constraints.
- Database backups.
- Sensitive data protection.
- Secure migration management.

### 6. Environment & Secret Management

Never commit sensitive credentials to GitHub.

Examples of sensitive information:

- Database passwords.
- JWT secrets.
- AWS access keys.
- API keys.
- SMTP credentials.
- Payment gateway secrets.
- Private certificates.

Use environment variables and secure secret management.

The `.env` file must be excluded from Git using `.gitignore`.

Use `.env.example` with placeholder values for required configuration.

### 7. AI Service Security

AI-powered features must follow strict access controls.

- AI services must not have unrestricted database access.
- Verify user permissions before executing backend operations.
- Restrict AI queries to the user's authorized organization.
- Do not expose sensitive employee information unnecessarily.
- Validate AI-generated tool calls and outputs.
- Never allow AI to bypass application authorization rules.

---

## Responsible Disclosure Guidelines

We request security researchers to:

- Avoid accessing or modifying other users' data.
- Avoid disrupting production services.
- Avoid destructive testing.
- Avoid social engineering and phishing.
- Avoid publishing sensitive information.
- Provide reasonable time for investigation and remediation.

Please perform security testing only on systems you own or have explicit permission to test.

---

## Security Checklist

The following checklist represents security areas to implement and verify during development.

- [ ] Secure authentication.
- [ ] Password hashing.
- [ ] Access and refresh token security.
- [ ] Role-based access control.
- [ ] Multi-tenant data isolation.
- [ ] QR token expiration.
- [ ] QR replay protection.
- [ ] API rate limiting.
- [ ] Input validation.
- [ ] Secure file uploads.
- [ ] Audit logging.
- [ ] Environment secret management.
- [ ] Database backup strategy.
- [ ] Dependency vulnerability scanning.
- [ ] Automated security testing.
- [ ] Production HTTPS configuration.

---

## Security Standards & References

Useful security resources:

- [OWASP Top 10](https://owasp.org/www-project-top-ten/)
- [OWASP API Security Top 10](https://owasp.org/www-project-api-security/)
- [OWASP Application Security Verification Standard](https://owasp.org/www-project-application-security-verification-standard/)
- [OWASP Cheat Sheet Series](https://cheatsheetseries.owasp.org/)
- [NIST Cybersecurity Framework](https://www.nist.gov/cyberframework)

---

## Security Updates

Security improvements and vulnerability fixes will be included in relevant project updates and release notes.

For security-related questions or responsible vulnerability reports, contact the repository maintainer through GitHub.

---

**WorkforceOS — Building secure and reliable workforce management software.**
