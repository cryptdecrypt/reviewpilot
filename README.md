# ReviewPilot

Open-source review management untuk UMKM — kumpulkan, pantau, dan balas review Google dari satu dashboard.

- 🌐 Cloud hosted: mulai $9/bln — tanpa kontrak
- 🐳 Self-host gratis: `docker compose up` dalam 15 menit
- 📄 Lisensi: AGPLv3 (core) + Commercial (`ee/`)

## Quick Start (self-host)

```bash
git clone https://github.com/<you>/reviewpilot.git
cd reviewpilot
cp docker/.env.example .env      # isi SECRET & konfigurasi SMTP
docker compose -f docker/docker-compose.yml up -d
# buka http://localhost:3000
```

## Status
🚧 MVP dalam pengembangan — lihat [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md).

## Pricing (cloud)
| Tier | Harga | Isi |
|---|---|---|
| Starter | $9/bln | 1 lokasi, link/QR, template, digest email |
| Growth | $19/bln | + widget website, dashboard tren |
| Pro | $29/bln | + AI draft balasan, 3 lokasi |
| Agency | $99/bln | white-label, 25 lokasi (`ee/`) |
