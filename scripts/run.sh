#!/usr/bin/env sh
set -eu

if [ ! -f .env ]; then
  cp .env.example .env
fi

docker compose up -d db
docker compose run --rm api npm run migrate
docker compose run --rm api npm run seed
docker compose up api
