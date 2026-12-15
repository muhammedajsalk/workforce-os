# Contributing to WorkforceOS

Thank you for your interest in contributing to **WorkforceOS**!

WorkforceOS is an AI-powered, multi-tenant workforce management SaaS platform. We welcome contributions, suggestions, bug reports, and improvements that help make the project better.

This document explains how to contribute to the project.

---

## Code of Conduct

All contributors are expected to:

- Be respectful and professional.
- Communicate clearly.
- Welcome feedback and suggestions.
- Respect other contributors.
- Focus on improving the project.

---

## Getting Started

Before contributing, make sure you have installed:

- Git
- Node.js (LTS)
- pnpm
- Docker
- PostgreSQL
- Redis

### 1. Fork the Repository

Fork the WorkforceOS repository to your GitHub account.

### 2. Clone Your Fork

```bash
git clone https://github.com/YOUR_USERNAME/workforce-os.git

cd workforce-os
```

### 3. Add the Original Repository

```bash
git remote add upstream https://github.com/muhammedajsalk/workforce-os.git
```

### 4. Install Dependencies

```bash
pnpm install
```

### 5. Create an Environment File

```bash
cp .env.example .env
```

Configure the required environment variables before running the application.

---

## Branching Strategy

Use clear and descriptive branch names.

| Branch | Purpose |
|---|---|
| `main` | Stable code |
| `develop` | Development integration |
| `feature/*` | New features |
| `fix/*` | Bug fixes |
| `docs/*` | Documentation updates |
| `refactor/*` | Code improvements |
| `test/*` | Test-related changes |

### Example

```bash
git checkout -b feature/employee-management
```

---

## Development Guidelines

Please follow these guidelines when writing code:

- Use TypeScript for JavaScript/TypeScript applications.
- Follow the existing project architecture.
- Write reusable and maintainable code.
- Use meaningful variable and function names.
- Validate incoming API requests.
- Handle errors properly.
- Avoid unnecessary dependencies.
- Keep business logic separate from controllers.
- Add tests for important functionality.
- Update documentation when necessary.

### Backend Guidelines

- Follow modular architecture.
- Validate all incoming requests.
- Apply authentication and authorization.
- Enforce organization-level data isolation.
- Use proper HTTP status codes.
- Document APIs using Swagger/OpenAPI.

### Frontend Guidelines

- Build reusable components.
- Follow consistent UI patterns.
- Use proper loading and error states.
- Validate forms.
- Keep components maintainable.

### Database Guidelines

- Use Prisma migrations.
- Define proper relationships and constraints.
- Add indexes where necessary.
- Protect organization-specific data.
- Avoid destructive schema changes without proper consideration.

---

## Commit Message Convention

Use clear and meaningful commit messages.

We recommend Conventional Commits.

### Format

```text
type: short description
```

### Common Types

| Type | Purpose |
|---|---|
| `feat` | New feature |
| `fix` | Bug fix |
| `docs` | Documentation |
| `style` | Formatting changes |
| `refactor` | Code restructuring |
| `test` | Adding or updating tests |
| `chore` | Maintenance tasks |
| `perf` | Performance improvements |
| `ci` | CI/CD changes |

### Examples

```bash
git commit -m "feat: add employee registration"

git commit -m "fix: prevent duplicate attendance"

git commit -m "docs: update project architecture"

git commit -m "test: add attendance API tests"
```

---

## Pull Request Process

Follow these steps before submitting a pull request:

### 1. Create a Feature Branch

```bash
git checkout -b feature/your-feature-name
```

### 2. Make Your Changes

Implement the feature or fix the issue.

### 3. Test Your Changes

Run the relevant tests and checks.

```bash
pnpm lint
pnpm typecheck
pnpm test
```

These commands will be available as the corresponding packages are implemented.

### 4. Commit Your Changes

```bash
git add .

git commit -m "feat: describe your changes"
```

### 5. Push Your Branch

```bash
git push origin feature/your-feature-name
```

### 6. Open a Pull Request

Submit a pull request to the original WorkforceOS repository.

Please include:

- A clear title.
- Description of the changes.
- Related issue number, if applicable.
- Screenshots for UI changes.
- Testing details.

---

## Reporting Bugs

If you discover a bug, please open a GitHub Issue.

Include:

- A clear bug description.
- Steps to reproduce the issue.
- Expected behavior.
- Actual behavior.
- Screenshots or error logs, if available.
- Environment details.

Please do not include passwords, API keys, tokens, or personal data in bug reports.

---

## Suggesting Features

Feature suggestions are welcome!

When submitting a feature request, explain:

- What problem does the feature solve?
- Why is it useful?
- How should it work?
- Are there any possible improvements or alternatives?

---

## Security Issues

If you discover a security vulnerability, please do not publish sensitive details in a public GitHub issue.

Follow the instructions in [SECURITY.md](SECURITY.md) to report security issues responsibly.

---

## Project Documentation

Documentation is maintained in the `docs/` directory.

Documentation contributions are welcome, including:

- Product requirements.
- System architecture.
- Database design.
- API documentation.
- Security guidelines.
- Deployment instructions.
- Testing strategy.

---

## Thank You!

Every contribution matters.

Thank you for helping improve **WorkforceOS**!

**WorkforceOS — Simplifying Workforce Management with Technology.**
