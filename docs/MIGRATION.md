# MIGRATION.md — Server Portability Strategy

Principle: **GitHub repo + Docker Compose = 100% portable.** Any new VPS only
needs Docker; there is no state outside the repo + one Docker volume.

## Stateful data (the only thing that must move during a migration)
| Data | Location | Backup |
|---|---|---|
| PostgreSQL database | Docker volume `docker_pgdata` | Daily `pg_dump` → offsite (R2/S3) |
| `.env` | `docker/.env` on the server | NOT in git; keep a secure copy (password manager / encrypted) |

## Migrating to a new VPS (15-minute checklist)
```bash
# OLD VPS: dump the database one last time
docker compose -f docker/docker-compose.yml exec -T db \
  pg_dump -U reviewpilot reviewpilot > backup_$(date +%F).sql

# NEW VPS: install Docker
curl -fsSL https://get.docker.com | sh
usermod -aG docker ubuntu

# pull the repo, restore env, restore data
git clone https://github.com/cryptdecrypt/reviewpilot.git && cd reviewpilot
cp docker/.env.example docker/.env   # fill in values from your password manager
docker compose -f docker/docker-compose.yml up -d
cat backup_YYYY-MM-DD.sql | docker compose -f docker/docker-compose.yml exec -T db \
  psql -U reviewpilot reviewpilot

# DNS: point the domain's A record to the new VPS IP. Done (SSL is automatic via Caddy).
```

## Rules that keep us portable
1. Never install any service on the VPS outside Docker (no runtime packages via apt).
2. All configuration via `.env` — no hardcoded IPs/hosts in code.
3. All dependencies are declared in `docker-compose.yml` + `Dockerfile`.
4. Automated offsite DB backups (cron + rclone) — migrate without fear of data loss.
