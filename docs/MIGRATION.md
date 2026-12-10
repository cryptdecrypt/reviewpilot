# MIGRATION.md — Strategi Portabilitas Server

Prinsip: **repo GitHub + Docker Compose = 100% portable.** VPS mana pun yang baru
cukup punya Docker; tidak ada state di luar repo + satu Docker volume.

## Yang stateful (satu-satunya data yang perlu dipindah saat migrasi)
| Data | Lokasi | Backup |
|---|---|---|
| Database PostgreSQL | Docker volume `docker_pgdata` | `pg_dump` harian otomatis → offsite (R2/S3) |
| `.env` | `docker/.env` di server | TIDAK di git; simpan salinan aman (password manager / enkrip) |

## Migrasi ke VPS baru (checklist 15 menit)
```bash
# VPS LAMA: dump DB terakhir
docker compose -f docker/docker-compose.yml exec -T db \
  pg_dump -U reviewpilot reviewpilot > backup_$(date +%F).sql

# VPS BARU: install docker
curl -fsSL https://get.docker.com | sh
usermod -aG docker ubuntu

# pull repo, restore env, restore data
git clone https://github.com/<you>/reviewpilot.git && cd reviewpilot
cp docker/.env.example docker/.env   # isi ulang nilai dari password manager
docker compose -f docker/docker-compose.yml up -d
cat backup_YYYY-MM-DD.sql | docker compose -f docker/docker-compose.yml exec -T db \
  psql -U reviewpilot reviewpilot

# DNS: arahkan A record domain ke IP VPS baru. Selesai (SSL otomatis via Caddy).
```

## Aturan yang menjaga portabilitas
1. Jangan instal service apapun di VPS di luar Docker (tanpa apt install runtime).
2. Semua konfigurasi via `.env` — tidak ada hardcode IP/host di kode.
3. Semua dependensi tercantum di `docker-compose.yml` + `Dockerfile`.
4. Backup DB offsite otomatis (cron + rclone) — migrasi tanpa takut kehilangan data.
