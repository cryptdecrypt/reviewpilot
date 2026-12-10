# ReviewPilot — ARCHITECTURE.md

Open-source review management SaaS untuk UMKM internasional.
Lisensi: AGPLv3 (`app/`, `lib/`, `prisma/`) + Commercial (`ee/`).

## 1. Value Proposition & Retention Loop
- **Masalah:** UMKM membayar $75–599/bln untuk tool review management dengan kontrak tahunan, atau mengelola manual tanpa notifikasi & template.
- **Loop retensi mingguan:** review baru masuk → notifikasi digest → buka inbox → balas pakai template → lihat dashboard reply-rate. Ulangi tiap minggu.
- **Monetisasi:** langganan cloud $9/$19/$29 (+ Agency $99 `ee/`). Trial 14 hari, tanpa kontrak.

## 2. Tech Stack
| Layer | Pilihan | Alasan |
|---|---|---|
| Frontend | Next.js 15 (App Router, React) | SSR + API routes satu codebase, PWA-ready |
| Styling | Tailwind CSS v4 + shadcn/ui | Cepat, Material-clean, dark mode mudah |
| DB | PostgreSQL 16 | Relational multi-tenant, mature |
| ORM | Prisma | Migrasi & type-safety |
| Auth | Magic-link email (Auth.js / nodemailer) | Tanpa password, UMKM-friendly |
| Billing | Lemon Squeezy / Paddle (merchant-of-record) → Stripe jika tersedia | Paling mudah dari Indonesia |
| Deploy | Docker Compose di Oracle VPS (ARM) | Sudah dimiliki user |
| Android companion (v1.1) | Kotlin/Compose atau Flutter | FCI push |

## 3. Struktur Direktori
```
app/            → halaman Next.js (dashboard, inbox, settings, landing)
  (dashboard)/  → route group auth-protected
  (marketing)/  → landing page publik
lib/            → logika inti (templates, scoring, digest, auth helpers)
prisma/         → schema.prisma + migrations
ee/             → fitur enterprise (white-label, AI replies) — COMMERCIAL LICENSE
docker/         → Dockerfile + docker-compose.yml (self-host 15 menit)
docs/           → instalasi, kebijakan privasi, changelog
```

## 4. Model Data (ringkas)
- `Tenant` (business) → `Location[]` → `Review[]` (manual paste v1; GBP sync nanti)
- `Review`: source, rating 1–5, body, status (unreplied/replied), reply_text
- `ReplyTemplate`: sentimen, industri, body
- `User` ↔ Tenant via membership (owner/staff)
- `Subscription`: plan, status, provider IDs

## 5. MVP Scope v1.0 (tanpa API eksternal review)
1. Auth magic-link + onboarding bisnis
2. Review Link + QR generator (printable PDF)
3. Inbox review manual (paste → klasifikasi → status)
4. 10+ template balasan per sentimen/industri, copy 1-klik
5. Dashboard dasar (avg rating, count, reply rate, tren 30 hari)
6. Email digest harian (cron)
7. Billing 3 tier + trial
8. Docker Compose self-host

## 6. Keputusan Arsitektur Penting
- **Tanpa GBP API di v1.0:** module boundary `lib/reviewSources/` siap ditambah adapter GBP nanti.
- **Multi-tenant sejak hari-1:** `tenantId` di semua tabel — murah sekarang, menyelamatkan nanti.
- **`ee/` terpisah fisik** sejak commit pertama agar lisensi bersih (pola Papermark).
