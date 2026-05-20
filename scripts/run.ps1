$ErrorActionPreference = "Stop"

if (-not (Test-Path .env)) {
    Copy-Item .env.example .env
}

docker compose up -d db
docker compose run --rm api npm run migrate
docker compose run --rm api npm run seed
docker compose up api
