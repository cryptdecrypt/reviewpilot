# ReviewPilot

Open-source review management for small businesses — collect, monitor, and reply to your Google reviews from one dashboard.

- 🌐 Cloud hosted: from $9/month — no contracts
- 🐳 Self-host free: `docker compose up` in 15 minutes
- 📄 License: AGPLv3 (core) + Commercial (`ee/`)

## Quick Start (self-host)

```bash
git clone https://github.com/cryptdecrypt/reviewpilot.git
cd reviewpilot
cp docker/.env.example docker/.env    # fill in secrets & SMTP config
docker compose -f docker/docker-compose.yml up -d
# open http://localhost:3000
```

## Status
🚧 MVP in active development — see [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md).

## Pricing (cloud)
| Tier | Price | Includes |
|---|---|---|
| Starter | $9/mo | 1 location, review link/QR, reply templates, email digest |
| Growth | $19/mo | + website widget, trends dashboard |
| Pro | $29/mo | + AI-drafted replies, 3 locations |
| Agency | $99/mo | white-label, 25 client locations (`ee/`) |
