# ReviewPilot — ARCHITECTURE.md

Open-source review management SaaS for international SMBs.
License: AGPLv3 (`app/`, `lib/`, `prisma/`) + Commercial (`ee/`).

## 1. Value Proposition & Retention Loop
- **Problem:** SMBs pay $75–599/mo for review management tools with annual contracts, or manage reviews manually with no notifications or templates.
- **Weekly retention loop:** new review arrives → digest notification → open inbox → reply using a template → check reply-rate dashboard. Repeats weekly.
- **Monetization:** cloud subscription $9/$19/$29 (+ Agency $99 `ee/`). 14-day trial, no contract.

## 2. Tech Stack
| Layer | Choice | Why |
|---|---|---|
| Frontend | Next.js 15 (App Router, React) | SSR + API routes in one codebase, PWA-ready |
| Styling | Tailwind CSS v4 + shadcn/ui | Fast, clean, easy dark mode |
| DB | PostgreSQL 16 | Relational multi-tenant, mature |
| ORM | Prisma | Migrations & type safety |
| Auth | Magic-link email (nodemailer) | No password, SMB-friendly |
| Billing | Lemon Squeezy / Paddle (merchant-of-record) → Stripe if available | Easiest to adopt from Indonesia |
| Deploy | Docker Compose on a VPS | Owned by the founder |
| Android companion (v1.1) | Kotlin/Compose or Flutter | FCM push |

## 3. Directory Structure
```
app/            → Next.js pages (dashboard, inbox, settings, landing)
  (dashboard)/  → auth-protected route group
  (marketing)/  → public landing page
lib/            → core logic (templates, scoring, digest, auth helpers)
prisma/         → schema.prisma + migrations
ee/             → enterprise features (white-label, AI replies) — COMMERCIAL LICENSE
docker/         → Dockerfile + docker-compose.yml (15-minute self-host)
docs/           → installation, privacy policy, changelog
```

## 4. Data Model (summary)
- `Tenant` (business) → `Location[]` → `Review[]` (manual paste in v1; GBP sync later)
- `Review`: source, rating 1–5, body, status (unreplied/replied), reply_text
- `ReplyTemplate`: sentiment, industry, body
- `User` ↔ Tenant via membership (owner/staff)
- `Subscription`: plan, status, provider IDs

## 5. MVP Scope v1.0 (no external review APIs)
1. Magic-link auth + business onboarding
2. Review Link & QR generator (printable PDF)
3. Manual review inbox (paste → classify → status)
4. 10+ reply templates per sentiment/industry, 1-click copy
5. Basic dashboard (average rating, count, reply rate, 30-day trend)
6. Daily email digest (cron)
7. Billing: 3 tiers + trial
8. Docker Compose self-host

## 6. Key Architectural Decisions
- **No GBP API in v1.0:** the `lib/reviewSources/` module boundary is ready for a GBP adapter later.
- **Multi-tenant from day 1:** `tenantId` on every table — cheap now, saves us later.
- **`ee/` physically separated** from the first commit to keep licensing clean (Papermark pattern).
